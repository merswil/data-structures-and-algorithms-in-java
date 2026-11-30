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
    static final String BOOT = System.getProperty("dsa.boot", "/str/boot.jar"), TRA = System.getProperty("dsa.tra", "/str/tra2017.jar");
    public static void main(String[] a) throws Exception {
        try { run(a); } catch (Throwable t) {
            StringWriter sw = new StringWriter(); t.printStackTrace(new PrintWriter(sw));
            try { write(Paths.get(a[2]), "INTERNAL_ERROR\n" + sw); } catch (Throwable ignore) { }
        }
    }

    static void run(String[] a) throws Exception {
        Path in = Paths.get(a[0]), work = Paths.get(a[1]), outFile = Paths.get(a[2]);
        write(outFile, "INTERNAL_ERROR\nThe Java runner started but did not finish (it may have run out of memory or time).");
        Path srcDir = work.resolve("src"), out = work.resolve("out");
        Files.createDirectories(srcDir); Files.createDirectories(out);
        Path src = srcDir.resolve("Demo.java");
        Files.copy(in, src, StandardCopyOption.REPLACE_EXISTING);   // ecj needs the file to be called Demo.java
        StringWriter diag = new StringWriter();
        boolean ok = compile(src, out, new PrintWriter(diag));
        if (!ok) { write(outFile, "COMPILE_ERROR\n" + diag); return; }
        String main = findMain(out);
        if (main == null) { write(outFile, "COMPILE_ERROR\nNo class with public static void main(String[]) was found."); return; }
        ByteArrayOutputStream buf = new ByteArrayOutputStream();
        PrintStream ps = new PrintStream(buf, true, "UTF-8");
        PrintStream oo = System.out, oe = System.err;
        String status = "OK"; String extra = "";
        System.setOut(ps); System.setErr(ps);
        try (URLClassLoader cl = new URLClassLoader(new URL[]{out.toUri().toURL(), Paths.get(TRA).toUri().toURL()}, Runner.class.getClassLoader())) {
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
            // Java 8 mode with our own core-classes jar: the browser JVM has no usable module image for ecj to read
            String[] args = {"-1.8", "-proc:none", "-nowarn", "-encoding", "UTF-8", "-bootclasspath", BOOT, "-cp", TRA, "-d", work.toString(), src.toString()};
            return (Boolean) cm.invoke(null, args, diag, diag, null);
        }
        javax.tools.JavaCompiler jc = javax.tools.ToolProvider.getSystemJavaCompiler();
        if (jc == null) { diag.println("No Java compiler is available."); return false; }
        return jc.run(null, null, new WriterOut(diag), "-encoding", "UTF-8", "-cp", TRA, "-d", work.toString(), src.toString()) == 0;
    }
    static class WriterOut extends OutputStream { final PrintWriter w; WriterOut(PrintWriter w) { this.w = w; } public void write(int b) { w.write(b); } }

    static String findMain(Path work) throws IOException {
        try (var s = Files.walk(work)) {
            for (Path p : (Iterable<Path>) s.filter(x -> x.toString().endsWith(".class"))::iterator) {
                String name = work.relativize(p).toString().replace('/', '.').replace('\\', '.'); name = name.substring(0, name.length() - 6);
                if (name.indexOf('$') >= 0) continue;
                try (URLClassLoader cl = new URLClassLoader(new URL[]{work.toUri().toURL(), Paths.get(TRA).toUri().toURL()}, Runner.class.getClassLoader())) {
                    Method m = Class.forName(name, false, cl).getMethod("main", String[].class);
                    if (Modifier.isStatic(m.getModifiers())) return name;
                } catch (Throwable t) { }
            }
        }
        return null;
    }
    static void write(Path p, String s) throws IOException { Files.write(p, s.getBytes(StandardCharsets.UTF_8)); }
}
