import java.io.*;
import java.lang.reflect.*;
import java.net.*;
import java.nio.charset.StandardCharsets;
import java.nio.file.*;
import java.util.*;

/**
 * Runs inside the browser JVM (CheerpJ). Usage: Runner <srcFile> <workDir> <outFile>
 * Compiles <srcFile> (which declares class Demo or any class with main) with the Eclipse compiler (ecj)
 * and runs it, writing everything the program prints, or the compiler errors, to <outFile>.
 * Line 1 of <outFile> is "OK", "COMPILE_ERROR" or "RUNTIME_ERROR"; the rest is the text.
 */
public class Runner {
    public static void main(String[] a) throws Exception {
        try { run(a); } catch (Throwable t) {
            StringWriter sw = new StringWriter(); t.printStackTrace(new PrintWriter(sw));
            try { write(Paths.get(a[2]), "INTERNAL_ERROR\n" + sw); } catch (Throwable ignore) { }
        }
    }

    static void run(String[] a) throws Exception {
        Path src = Paths.get(a[0]), work = Paths.get(a[1]), outFile = Paths.get(a[2]);
        Files.createDirectories(work);
        StringWriter diag = new StringWriter();
        boolean ok = compile(src, work, new PrintWriter(diag));
        if (!ok) { write(outFile, "COMPILE_ERROR\n" + diag); return; }
        String main = findMain(work);
        if (main == null) { write(outFile, "COMPILE_ERROR\nNo class with public static void main(String[]) was found."); return; }
        ByteArrayOutputStream buf = new ByteArrayOutputStream();
        PrintStream ps = new PrintStream(buf, true, "UTF-8");
        PrintStream oo = System.out, oe = System.err;
        String status = "OK"; String extra = "";
        System.setOut(ps); System.setErr(ps);
        try (URLClassLoader cl = new URLClassLoader(new URL[]{work.toUri().toURL()}, Runner.class.getClassLoader())) {
            Method m = Class.forName(main, true, cl).getMethod("main", String[].class);
            m.invoke(null, (Object) new String[0]);
        } catch (InvocationTargetException e) {
            status = "RUNTIME_ERROR"; StringWriter sw = new StringWriter(); e.getCause().printStackTrace(new PrintWriter(sw)); extra = sw.toString();
        } catch (Throwable e) {
            status = "RUNTIME_ERROR"; extra = String.valueOf(e);
        } finally { System.setOut(oo); System.setErr(oe); }
        ps.flush();
        write(outFile, status + "\n" + new String(buf.toByteArray(), StandardCharsets.UTF_8) + extra);
    }

    static boolean compile(Path src, Path work, PrintWriter diag) throws Exception {
        Class<?> bc = null;
        try { bc = Class.forName("org.eclipse.jdt.core.compiler.batch.BatchCompiler"); } catch (ClassNotFoundException e) { /* local testing without ecj */ }
        if (bc != null) { // Eclipse compiler: pure Java, works inside CheerpJ
            Class<?> prog = Class.forName("org.eclipse.jdt.core.compiler.CompilationProgress");
            Method cm = bc.getMethod("compile", String[].class, PrintWriter.class, PrintWriter.class, prog);
            String[] args = {"-17", "-nowarn", "-encoding", "UTF-8", "-cp", System.getProperty("java.class.path"), "-d", work.toString(), src.toString()};
            return (Boolean) cm.invoke(null, args, diag, diag, null);
        }
        javax.tools.JavaCompiler jc = javax.tools.ToolProvider.getSystemJavaCompiler();
        if (jc == null) { diag.println("No Java compiler is available."); return false; }
        return jc.run(null, null, new WriterOut(diag), "-encoding", "UTF-8", "-cp", System.getProperty("java.class.path"), "-d", work.toString(), src.toString()) == 0;
    }
    static class WriterOut extends OutputStream { final PrintWriter w; WriterOut(PrintWriter w) { this.w = w; } public void write(int b) { w.write(b); } }

    static String findMain(Path work) throws IOException {
        try (var s = Files.walk(work)) {
            for (Path p : (Iterable<Path>) s.filter(x -> x.toString().endsWith(".class"))::iterator) {
                String name = work.relativize(p).toString().replace('/', '.').replace('\\', '.'); name = name.substring(0, name.length() - 6);
                if (name.indexOf('$') >= 0) continue;
                try (URLClassLoader cl = new URLClassLoader(new URL[]{work.toUri().toURL()}, Runner.class.getClassLoader())) {
                    Method m = Class.forName(name, false, cl).getMethod("main", String[].class);
                    if (Modifier.isStatic(m.getModifiers())) return name;
                } catch (Throwable t) { }
            }
        }
        return null;
    }
    static void write(Path p, String s) throws IOException { Files.write(p, s.getBytes(StandardCharsets.UTF_8)); }
}
