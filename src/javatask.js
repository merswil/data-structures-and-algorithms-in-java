/* builds the single-file Java task for an exercise; used in the page and by the packaging script */
/* the learner works with lists, not arrays: every array type in a method signature becomes a List */
/* exercises whose lists of results are LinkedList / List, as in the lecture (the others keep arrays, like the lecture's DP tables and matrices) */
var LISTSIG = { bfs: 1, topo: 1, art: 1, dij: 1, close: 1, dfspre: 1, fin: 1, lvl: 1, bell: 1, kmps: 1, bridge: 1, apaths: 1 };
function jt(t, ex) {
  if (!ex || !LISTSIG[ex.id]) return t;
  return t === 'int[]' ? 'List<Integer>' : t === 'int[][]' ? 'List<List<Integer>>' : t === 'String[]' ? 'List<String>' : t;
}
function jLit(v, t) {
  if (v === null) return 'Integer.MAX_VALUE';
  if (t === 'int[] or String') t = typeof v === 'string' ? 'String' : 'List<Integer>';
  if (t === 'int' && typeof v === 'boolean') return v ? '1' : '0';
  if (t === 'String[]') return 'new String[]{' + v.map(function (x) { return JSON.stringify(x); }).join(', ') + '}';
  if (t === 'int' || t === 'boolean') return String(v);
  if (t === 'String') return JSON.stringify(v);
  if (t === 'int[]') return 'new int[]{' + v.map(function (x) { return jLit(x, 'int'); }).join(', ') + '}';
  if (t === 'int[][]') return v.length ? 'new int[][]{' + v.map(function (r) { return '{' + r.map(function (x) { return jLit(x, 'int'); }).join(', ') + '}'; }).join(', ') + '}' : 'new int[0][]';
  if (t === 'List<Integer>') return v.length ? 'Arrays.<Integer>asList(' + v.map(function (x) { return jLit(x, 'int'); }).join(', ') + ')' : 'new ArrayList<Integer>()';
  if (t === 'List<String>') return v.length ? 'Arrays.<String>asList(' + v.map(function (x) { return JSON.stringify(x); }).join(', ') + ')' : 'new ArrayList<String>()';
  if (t === 'List<List<Integer>>') return v.length ? 'Arrays.<List<Integer>>asList(' + v.map(function (r) { return jLit(r, 'List<Integer>'); }).join(', ') + ')' : 'new ArrayList<List<Integer>>()';
  throw new Error('unsupported type ' + t);
}
function jRet(ex) { return jt(ex.tra && ex.tra.ret ? ex.tra.ret : ex.ret === 'int[] or String' ? 'Object' : ex.ret, ex); }
/* graph exercises: the method receives a course-library graph (fi.uef.cs.tra) instead of arrays */
function traParams(ex) {
  var T = ex.tra, gt = T.g === 'D' ? 'DiGraph' : 'Graph', vs = T.vs || [], out = [{ t: gt, n: 'G', graph: true }];
  if (T.k === 'bip') out.push({ t: 'int', n: 'L' });
  if (T.k === 'perf') out.push({ t: 'int', n: 'n' });
  ex.params.forEach(function (p) {
    if (p.n === 'adj' || p.n === 'edges' || p.n === 'nRight' || (p.n === 'n' && T.k === 'edges')) return;
    out.push({ t: vs.indexOf(p.n) >= 0 ? 'Vertex' : p.t, n: p.n, orig: p.t });
  });
  return out;
}
function traArgs(ex, t) {
  var T = ex.tra, v = {}, P = traParams(ex), lit = [];
  ex.params.forEach(function (p, i) { v[p.n] = t.a[i]; });
  var d = T.g === 'D' ? 'di' : 'un', g;
  if (T.k === 'adj') g = d + '(' + jLit(v.adj, 'int[][]') + ')';
  else if (T.k === 'edges') g = d + 'E(' + (v.n !== undefined ? v.n : 1 + Math.max.apply(null, [].concat.apply([], v.edges.map(function (e) { return [e[0], e[1]]; })).concat(v.S || []))) + ', ' + jLit(v.edges, 'int[][]') + ')';
  else if (T.k === 'bip') g = 'bip(' + v.adj.length + ', ' + v.nRight + ', ' + jLit(v.adj, 'int[][]') + ')';
  else g = 'bip(' + v.adj.length + ', ' + v.adj.length + ', ' + jLit(v.adj, 'int[][]') + ')';
  P.forEach(function (p) {
    if (p.graph) lit.push(g);
    else if (p.n === 'L' || p.n === 'n' && T.k === 'perf') lit.push(String(v.adj.length));
    else lit.push(jLit(v[p.n], jt(p.orig || p.t === 'Vertex' ? (p.orig || 'int') : p.t, ex)));
  });
  return lit;
}
var TRA_HELPERS = [
  '    // ----- test harness: builds the graphs with the course library; vertex k gets label "k" and index k -----',
  '    static Vertex[] mk(AbstractGraph g, int n) {',
  '        Vertex[] vs = new Vertex[n];',
  '        for (int i = 0; i < n; i++) {',
  '            vs[i] = g.addVertex(String.valueOf(i));',
  '            vs[i].setIndex(i);',
  '        }',
  '        return vs;',
  '    }',
  '    static DiGraph di(int[][] adj) {',
  '        DiGraph g = new DiGraph();',
  '        Vertex[] vs = mk(g, adj.length);',
  '        for (int u = 0; u < adj.length; u++)',
  '            for (int w : adj[u])',
  '                vs[u].addEdge(vs[w]);',
  '        return g;',
  '    }',
  '    static Graph un(int[][] adj) {',
  '        Graph g = new Graph();',
  '        Vertex[] vs = mk(g, adj.length);',
  '        for (int u = 0; u < adj.length; u++)',
  '            for (int w : adj[u])',
  '                if (u < w)',
  '                    vs[u].addEdge(vs[w]);',
  '        return g;',
  '    }',
  '    static void edges(Vertex[] vs, int[][] edges) {',
  '        for (int[] e : edges) {',
  '            if (e.length > 2)',
  '                vs[e[0]].addEdge(vs[e[1]], (float) e[2]);',
  '            else',
  '                vs[e[0]].addEdge(vs[e[1]]);',
  '        }',
  '    }',
  '    static DiGraph diE(int n, int[][] edges) {',
  '        DiGraph g = new DiGraph();',
  '        edges(mk(g, n), edges);',
  '        return g;',
  '    }',
  '    static Graph unE(int n, int[][] edges) {',
  '        Graph g = new Graph();',
  '        edges(mk(g, n), edges);',
  '        return g;',
  '    }',
  '    static Graph bip(int left, int right, int[][] adj) {',
  '        Graph g = new Graph();',
  '        Vertex[] vs = mk(g, left + right);',
  '        for (int l = 0; l < adj.length; l++)',
  '            for (int r : adj[l])',
  '                vs[l].addEdge(vs[left + r]);',
  '        return g;',
  '    }',
  '    static Vertex vx(AbstractGraph g, int k) {',
  '        for (Vertex v : g.vertices())',
  '            if (v.getIndex() == k)',
  '                return v;',
  '        return null;',
  '    }',
  '    /**',
  '     * a returned graph is compared as sorted adjacency lists',
  '     */',
  '    static Object norm(Object o) {',
  '        if (!(o instanceof AbstractGraph))',
  '            return o;',
  '        AbstractGraph g = (AbstractGraph) o;',
  '        int[][] r = new int[g.size()][];',
  '        for (Vertex v : g.vertices()) {',
  '            int k = 0;',
  '            for (Vertex w : v.neighbors())',
  '                k++;',
  '            int[] a = new int[k];',
  '            k = 0;',
  '            for (Vertex w : v.neighbors())',
  '                a[k++] = w.getIndex();',
  '            Arrays.sort(a);',
  '            r[v.getIndex()] = a;',
  '        }',
  '        return r;',
  '    }',
  '    static String gstr(AbstractGraph g) {',
  '        StringBuilder sb = new StringBuilder(g.isDiGraph() ? "DiGraph{" : "Graph{");',
  '        boolean first = true;',
  '        for (Vertex v : g.vertices()) {',
  '            if (!first)',
  '                sb.append(", ");',
  '            first = false;',
  '            sb.append(v.getIndex()).append("->[");',
  '            boolean f2 = true;',
  '            for (Vertex w : v.neighbors()) {',
  '                if (!f2)',
  '                    sb.append(",");',
  '                f2 = false;',
  '                sb.append(w.getIndex());',
  '            }',
  '            sb.append("]");',
  '        }',
  '        return sb.append("}").toString();',
  '    }',
  '    static String showArgs(Object[] in) {',
  '        StringBuilder sb = new StringBuilder();',
  '        for (int i = 0; i < in.length; i++) {',
  '            if (i > 0)',
  '                sb.append(", ");',
  '            sb.append(in[i] instanceof AbstractGraph ? gstr((AbstractGraph) in[i]) : in[i] instanceof Vertex ? "vertex " + ((Vertex) in[i]).getIndex()',
  '                                                                                                             : show(in[i]));',
  '        }',
  '        return sb.toString();',
  '    }'
];
function javaStarter(ex) {
  var dflt = { 'int': '0', 'boolean': 'false' };
  var ps = ex.tra ? traParams(ex) : ex.params;
  return 'static ' + jRet(ex) + ' ' + ex.name + '(' + ps.map(function (p) { return jt(p.t, ex) + ' ' + p.n; }).join(', ') + ') {\n    // TODO: write your solution here\n    throw new UnsupportedOperationException("TODO");\n}';
}
function javaTask(ex, code) {
  var tra = !!ex.tra, ps = tra ? traParams(ex) : ex.params;
  var tests = ex.tests.map(function (t) { return '            {new Object[]{' + (tra ? traArgs(ex, t) : t.a.map(function (x, i) { return jLit(x, jt(ex.params[i].t, ex)); })).join(', ') + '}, ' + jLit(t.e, jt(ex.ret, ex)) + '}'; }).join(',\n');
  var call = ex.name + '(' + ps.map(function (p, i) { return p.t === 'Vertex' ? 'vx((AbstractGraph) a[0], (Integer) a[' + i + '])' : '(' + jt(p.t, ex) + ') a[' + i + ']'; }).join(', ') + ')';
  var body = code.split('\n').map(function (l) { return l ? '    ' + l : l; }).join('\n');
  return [
    'import java.util.*;',
    tra ? 'import fi.uef.cs.tra.*;' : '',
    '',
    '/**',
    ' * DSA II exercise: ' + ex.title,
    tra ? ' * Run with:  java -cp tra2017.jar Task.java      (JDK 11 or newer; tra2017.jar is the course library)' : ' * Run with:  java Task.java      (JDK 11 or newer, no extra libraries needed)',
    ' * Edit only the code between the two marker comments.',
    ' */',
    'public class Task {',
    '    // ===== YOUR CODE STARTS HERE =====',
    body,
    '    // ===== YOUR CODE ENDS HERE =====',
    '',
    tra ? TRA_HELPERS.join('\n') : '',
    '    static Object run(Object[] a) {',
    '        return ' + call + ';',
    '    }',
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
    '                Object got = ' + (tra ? 'norm(run(input))' : 'run(input)') + ';',
    '                if (Arrays.deepEquals(new Object[]{expected}, new Object[]{got})) {',
    '                    passed++;',
    '                } else {',
    '                    problem = "expected " + show(expected) + " but got " + show(got);',
    '                }',
    '            } catch (UnsupportedOperationException e) {',
    '                System.out.println("Not implemented yet: replace the TODO in the method.");',
    '                return;',
    '            } catch (StackOverflowError e) {',
    '                problem = "StackOverflowError (recursion too deep or never stops)";',
    '            } catch (Throwable e) {',
    '                problem = "exception " + e;',
    '            }',
    '            if (problem != null) {',
    '                System.out.println("FAIL test " + (i + 1) + ": input " + ' + (tra ? 'showArgs(input)' : 'show(input)') + ' + ": " + problem);',
    '            }',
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
if (typeof module !== 'undefined') module.exports = { jRet: jRet, javaTask: javaTask, javaStarter: javaStarter };
