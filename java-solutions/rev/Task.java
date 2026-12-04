import java.util.*;
import fi.uef.cs.tra.*;

/**
 * DSA II exercise: Reverse a directed graph
 * Run with:  java -cp tra2017.jar Task.java      (JDK 11 or newer; tra2017.jar is the course library)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    // Reverse a directed graph.  Cost: O(n + e)
    static DiGraph reverseGraph(DiGraph G) {
        DiGraph R = new DiGraph();
        // copy.get(v) = the vertex of R that matches vertex v of G
        Map<Vertex, Vertex> copy = new HashMap<>();
        // Same vertices, same numbers
        for (Vertex v : G.vertices()) {
            Vertex c = R.addVertex(v.getLabel());
            c.setIndex(v.getIndex());
            copy.put(v, c);
        }
        // Every edge turned around: u -> w in G becomes w -> u in R
        for (Edge e : G.edges()) {
            Vertex u = copy.get(e.getStartPoint());
            Vertex w = copy.get(e.getEndPoint());
            w.addEdge(u);
        }
        return R;
    }
    // ===== YOUR CODE ENDS HERE =====

    // ----- test harness: builds the graphs with the course library; vertex k gets label "k" and index k -----
    static Vertex[] mk(AbstractGraph g, int n) {
        Vertex[] vs = new Vertex[n];
        for (int i = 0; i < n; i++) {
            vs[i] = g.addVertex(String.valueOf(i));
            vs[i].setIndex(i);
        }
        return vs;
    }
    static DiGraph di(int[][] adj) {
        DiGraph g = new DiGraph();
        Vertex[] vs = mk(g, adj.length);
        for (int u = 0; u < adj.length; u++)
            for (int w : adj[u])
                vs[u].addEdge(vs[w]);
        return g;
    }
    static Graph un(int[][] adj) {
        Graph g = new Graph();
        Vertex[] vs = mk(g, adj.length);
        for (int u = 0; u < adj.length; u++)
            for (int w : adj[u])
                if (u < w)
                    vs[u].addEdge(vs[w]);
        return g;
    }
    static void edges(Vertex[] vs, int[][] edges) {
        for (int[] e : edges) {
            if (e.length > 2)
                vs[e[0]].addEdge(vs[e[1]], (float) e[2]);
            else
                vs[e[0]].addEdge(vs[e[1]]);
        }
    }
    static DiGraph diE(int n, int[][] edges) {
        DiGraph g = new DiGraph();
        edges(mk(g, n), edges);
        return g;
    }
    static Graph unE(int n, int[][] edges) {
        Graph g = new Graph();
        edges(mk(g, n), edges);
        return g;
    }
    static Graph bip(int left, int right, int[][] adj) {
        Graph g = new Graph();
        Vertex[] vs = mk(g, left + right);
        for (int l = 0; l < adj.length; l++)
            for (int r : adj[l])
                vs[l].addEdge(vs[left + r]);
        return g;
    }
    static Vertex vx(AbstractGraph g, int k) {
        for (Vertex v : g.vertices())
            if (v.getIndex() == k)
                return v;
        return null;
    }
    /**
     * a returned graph is compared as sorted adjacency lists
     */
    static Object norm(Object o) {
        if (!(o instanceof AbstractGraph))
            return o;
        AbstractGraph g = (AbstractGraph) o;
        List<List<Integer>> r = new ArrayList<List<Integer>>();
        for (Vertex v : g.vertices()) {
            List<Integer> l = new ArrayList<Integer>();
            for (Vertex w : v.neighbors())
                l.add(w.getIndex());
            Collections.sort(l);
            while (r.size() <= v.getIndex())
                r.add(null);
            r.set(v.getIndex(), l);
        }
        return r;
    }
    static String gstr(AbstractGraph g) {
        StringBuilder sb = new StringBuilder(g.isDiGraph() ? "DiGraph{" : "Graph{");
        boolean first = true;
        for (Vertex v : g.vertices()) {
            if (!first)
                sb.append(", ");
            first = false;
            sb.append(v.getIndex()).append("->[");
            boolean f2 = true;
            for (Vertex w : v.neighbors()) {
                if (!f2)
                    sb.append(",");
                f2 = false;
                sb.append(w.getIndex());
            }
            sb.append("]");
        }
        return sb.append("}").toString();
    }
    static String showArgs(Object[] in) {
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < in.length; i++) {
            if (i > 0)
                sb.append(", ");
            sb.append(in[i] instanceof AbstractGraph ? gstr((AbstractGraph) in[i]) : in[i] instanceof Vertex ? "vertex " + ((Vertex) in[i]).getIndex()
                                                                                                             : show(in[i]));
        }
        return sb.toString();
    }
    static Object run(Object[] a) {
        return reverseGraph((DiGraph) a[0]);
    }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{di(new int[][]{{1, 2}, {2}, {}})}, Arrays.<List<Integer>>asList(new ArrayList<Integer>(), Arrays.<Integer>asList(0), Arrays.<Integer>asList(0, 1))},
            {new Object[]{di(new int[][]{{2}, {}, {}, {0}})}, Arrays.<List<Integer>>asList(Arrays.<Integer>asList(3), new ArrayList<Integer>(), Arrays.<Integer>asList(0), new ArrayList<Integer>())},
            {new Object[]{di(new int[][]{{1, 3}, {2}, {1, 3}, {}})}, Arrays.<List<Integer>>asList(new ArrayList<Integer>(), Arrays.<Integer>asList(0, 2), Arrays.<Integer>asList(1), Arrays.<Integer>asList(0, 2))},
            {new Object[]{di(new int[][]{{}, {0}})}, Arrays.<List<Integer>>asList(Arrays.<Integer>asList(1), new ArrayList<Integer>())},
            {new Object[]{di(new int[][]{{1, 2}, {}, {1}, {1}})}, Arrays.<List<Integer>>asList(new ArrayList<Integer>(), Arrays.<Integer>asList(0, 2, 3), Arrays.<Integer>asList(0), new ArrayList<Integer>())},
            {new Object[]{di(new int[][]{{}, {0}, {0}})}, Arrays.<List<Integer>>asList(Arrays.<Integer>asList(1, 2), new ArrayList<Integer>(), new ArrayList<Integer>())},
            {new Object[]{di(new int[][]{{1}, {3, 4, 5}, {1}, {}, {3}, {1, 3}})}, Arrays.<List<Integer>>asList(new ArrayList<Integer>(), Arrays.<Integer>asList(0, 2, 5), new ArrayList<Integer>(), Arrays.<Integer>asList(1, 4, 5), Arrays.<Integer>asList(1), Arrays.<Integer>asList(1))},
            {new Object[]{di(new int[][]{{1}, {0}})}, Arrays.<List<Integer>>asList(Arrays.<Integer>asList(1), Arrays.<Integer>asList(0))},
            {new Object[]{di(new int[][]{{1, 2, 4}, {}, {0, 4, 6}, {6}, {1, 5}, {1, 6}, {}})}, Arrays.<List<Integer>>asList(Arrays.<Integer>asList(2), Arrays.<Integer>asList(0, 4, 5), Arrays.<Integer>asList(0), new ArrayList<Integer>(), Arrays.<Integer>asList(0, 2), Arrays.<Integer>asList(4), Arrays.<Integer>asList(2, 3, 5))},
            {new Object[]{di(new int[][]{{}, {}})}, Arrays.<List<Integer>>asList(new ArrayList<Integer>(), new ArrayList<Integer>())},
            {new Object[]{di(new int[][]{{}})}, Arrays.<List<Integer>>asList(new ArrayList<Integer>())}
        };
        int passed = 0;
        for (int i = 0; i < tests.length; i++) {
            Object[] input = (Object[]) tests[i][0];
            Object expected = tests[i][1];
            String problem = null;
            try {
                Object got = norm(run(input));
                if (Arrays.deepEquals(new Object[]{expected}, new Object[]{got})) {
                    passed++;
                } else {
                    problem = "expected " + show(expected) + " but got " + show(got);
                }
            } catch (UnsupportedOperationException e) {
                System.out.println("Not implemented yet: replace the TODO in the method.");
                return;
            } catch (StackOverflowError e) {
                problem = "StackOverflowError (recursion too deep or never stops)";
            } catch (Throwable e) {
                problem = "exception " + e;
            }
            if (problem != null) {
                System.out.println("FAIL test " + (i + 1) + ": input " + showArgs(input) + ": " + problem);
            }
        }
        System.out.println(passed + " / " + tests.length + " tests passed" + (passed == tests.length ? "  -> all correct!" : ""));
    }

    static String show(Object o) {
        String s = Arrays.deepToString(new Object[]{o});
        return s.substring(1, s.length() - 1);
    }
}
