/* builds the single-file Java task for an exercise; used in the page and by the packaging script */
function jLit(v, t) {
  if (t === 'int' || t === 'boolean') return String(v);
  if (t === 'String') return JSON.stringify(v);
  if (t === 'int[]') return 'new int[]{' + v.join(', ') + '}';
  if (t === 'int[][]') return v.length ? 'new int[][]{' + v.map(function (r) { return '{' + r.join(', ') + '}'; }).join(', ') + '}' : 'new int[0][]';
  throw new Error('unsupported type ' + t);
}
function javaStarter(ex) {
  var dflt = { 'int': '0', 'boolean': 'false' };
  return 'static ' + ex.ret + ' ' + ex.name + '(' + ex.params.map(function (p) { return p.t + ' ' + p.n; }).join(', ') + ') {\n    // TODO: write your solution here\n    throw new UnsupportedOperationException("TODO");\n}';
}
function javaTask(ex, code) {
  var tests = ex.tests.map(function (t) { return '            {new Object[]{' + t.a.map(function (x, i) { return jLit(x, ex.params[i].t); }).join(', ') + '}, ' + jLit(t.e, ex.ret) + '}'; }).join(',\n');
  var call = ex.name + '(' + ex.params.map(function (p, i) { return '(' + p.t + ') a[' + i + ']'; }).join(', ') + ')';
  var body = code.split('\n').map(function (l) { return l ? '    ' + l : l; }).join('\n');
  return [
    'import java.util.*;',
    '',
    '/**',
    ' * DSA II exercise: ' + ex.title,
    ' * Run with:  java Task.java      (JDK 11 or newer, no extra libraries needed)',
    ' * Edit only the code between the two marker comments.',
    ' */',
    'public class Task {',
    '    // ===== YOUR CODE STARTS HERE =====',
    body,
    '    // ===== YOUR CODE ENDS HERE =====',
    '',
    '    static Object run(Object[] a) { return ' + call + '; }',
    '',
    '    public static void main(String[] args) {',
    '        Object[][] tests = {',
    tests,
    '        };',
    '        int passed = 0;',
    '        for (int i = 0; i < tests.length; i++) {',
    '            Object[] input = (Object[]) tests[i][0];',
    '            Object expected = tests[i][1];',
    '            String problem = null;',
    '            try {',
    '                Object got = run(input);',
    '                if (Arrays.deepEquals(new Object[]{expected}, new Object[]{got})) passed++;',
    '                else problem = "expected " + show(expected) + " but got " + show(got);',
    '            } catch (UnsupportedOperationException e) {',
    '                System.out.println("Not implemented yet: replace the TODO in the method.");',
    '                return;',
    '            } catch (StackOverflowError e) {',
    '                problem = "StackOverflowError (recursion too deep or never stops)";',
    '            } catch (Throwable e) {',
    '                problem = "exception " + e;',
    '            }',
    '            if (problem != null) System.out.println("FAIL test " + (i + 1) + ": input " + show(input) + ": " + problem);',
    '        }',
    '        System.out.println(passed + " / " + tests.length + " tests passed" + (passed == tests.length ? "  -> all correct!" : ""));',
    '    }',
    '',
    '    static String show(Object o) {',
    '        String s = Arrays.deepToString(new Object[]{o});',
    '        return s.substring(1, s.length() - 1);',
    '    }',
    '}',
    ''
  ].join('\n');
}
if (typeof module !== 'undefined') module.exports = { javaTask: javaTask, javaStarter: javaStarter };
