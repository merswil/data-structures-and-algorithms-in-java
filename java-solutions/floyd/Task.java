import java.util.*;
import fi.uef.cs.tra.*;

/**
 * DSA II exercise: Floyd–Warshall table
 * Run with:  java -cp tra2017.jar Task.java      (JDK 11 or newer; tra2017.jar is the course library)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    // Floyd–Warshall table.  Cost: O(n³)
    static List<List<Integer>> floydWarshall(DiGraph G) {
        final int INF = Integer.MAX_VALUE;
        int n = G.size();
        // D.get(i).get(j) = shortest known distance from i to j
        List<List<Integer>> D = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            D.add(new ArrayList<Integer>(Collections.nCopies(n, INF)));
            D.get(i).set(i, 0);
        }
        for (Edge e : G.edges()) {
            int u = e.getStartPoint().getIndex();
            int v = e.getEndPoint().getIndex();
            int w = (int) e.getWeight();
            if (w < D.get(u).get(v)) {
                D.get(u).set(v, w);
            }
        }
        // allow k as an intermediate vertex, one k at a time
        for (int k = 0; k < n; k++) {
            for (int i = 0; i < n; i++) {
                for (int j = 0; j < n; j++) {
                    int ik = D.get(i).get(k);
                    int kj = D.get(k).get(j);
                    if (ik != INF && kj != INF && ik + kj < D.get(i).get(j)) {
                        D.get(i).set(j, ik + kj);
                    }
                }
            }
        }
        return D;  // unreachable pairs stay Integer.MAX_VALUE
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
        return floydWarshall((DiGraph) a[0]);
    }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{diE(3, new int[][]{{0, 1, 3}, {1, 2, 4}})}, Arrays.<List<Integer>>asList(Arrays.<Integer>asList(0, 3, 7), Arrays.<Integer>asList(Integer.MAX_VALUE, 0, 4), Arrays.<Integer>asList(Integer.MAX_VALUE, Integer.MAX_VALUE, 0))},
            {new Object[]{diE(7, new int[][]{{6, 0, 3}, {3, 2, 7}, {6, 5, 1}, {3, 5, 5}, {4, 3, 4}})}, Arrays.<List<Integer>>asList(Arrays.<Integer>asList(0, Integer.MAX_VALUE, Integer.MAX_VALUE, Integer.MAX_VALUE, Integer.MAX_VALUE, Integer.MAX_VALUE, Integer.MAX_VALUE), Arrays.<Integer>asList(Integer.MAX_VALUE, 0, Integer.MAX_VALUE, Integer.MAX_VALUE, Integer.MAX_VALUE, Integer.MAX_VALUE, Integer.MAX_VALUE), Arrays.<Integer>asList(Integer.MAX_VALUE, Integer.MAX_VALUE, 0, Integer.MAX_VALUE, Integer.MAX_VALUE, Integer.MAX_VALUE, Integer.MAX_VALUE), Arrays.<Integer>asList(Integer.MAX_VALUE, Integer.MAX_VALUE, 7, 0, Integer.MAX_VALUE, 5, Integer.MAX_VALUE), Arrays.<Integer>asList(Integer.MAX_VALUE, Integer.MAX_VALUE, 11, 4, 0, 9, Integer.MAX_VALUE), Arrays.<Integer>asList(Integer.MAX_VALUE, Integer.MAX_VALUE, Integer.MAX_VALUE, Integer.MAX_VALUE, Integer.MAX_VALUE, 0, Integer.MAX_VALUE), Arrays.<Integer>asList(3, Integer.MAX_VALUE, Integer.MAX_VALUE, Integer.MAX_VALUE, Integer.MAX_VALUE, 1, 0))},
            {new Object[]{diE(7, new int[][]{{1, 5, 6}, {0, 2, 4}, {2, 4, 5}, {2, 3, 2}, {4, 0, 6}, {6, 2, 3}, {1, 4, 9}, {5, 0, 3}, {3, 4, 9}, {3, 5, 1}, {6, 4, 4}, {1, 6, 7}, {0, 1, 6}})}, Arrays.<List<Integer>>asList(Arrays.<Integer>asList(0, 6, 4, 6, 9, 7, 13), Arrays.<Integer>asList(9, 0, 10, 12, 9, 6, 7), Arrays.<Integer>asList(6, 12, 0, 2, 5, 3, 19), Arrays.<Integer>asList(4, 10, 8, 0, 9, 1, 17), Arrays.<Integer>asList(6, 12, 10, 12, 0, 13, 19), Arrays.<Integer>asList(3, 9, 7, 9, 12, 0, 16), Arrays.<Integer>asList(9, 15, 3, 5, 4, 6, 0))},
            {new Object[]{diE(2, new int[][]{{1, 0, 9}, {0, 1, 7}})}, Arrays.<List<Integer>>asList(Arrays.<Integer>asList(0, 7), Arrays.<Integer>asList(9, 0))},
            {new Object[]{diE(2, new int[][]{{1, 0, 3}, {0, 1, 4}})}, Arrays.<List<Integer>>asList(Arrays.<Integer>asList(0, 4), Arrays.<Integer>asList(3, 0))},
            {new Object[]{diE(7, new int[0][])}, Arrays.<List<Integer>>asList(Arrays.<Integer>asList(0, Integer.MAX_VALUE, Integer.MAX_VALUE, Integer.MAX_VALUE, Integer.MAX_VALUE, Integer.MAX_VALUE, Integer.MAX_VALUE), Arrays.<Integer>asList(Integer.MAX_VALUE, 0, Integer.MAX_VALUE, Integer.MAX_VALUE, Integer.MAX_VALUE, Integer.MAX_VALUE, Integer.MAX_VALUE), Arrays.<Integer>asList(Integer.MAX_VALUE, Integer.MAX_VALUE, 0, Integer.MAX_VALUE, Integer.MAX_VALUE, Integer.MAX_VALUE, Integer.MAX_VALUE), Arrays.<Integer>asList(Integer.MAX_VALUE, Integer.MAX_VALUE, Integer.MAX_VALUE, 0, Integer.MAX_VALUE, Integer.MAX_VALUE, Integer.MAX_VALUE), Arrays.<Integer>asList(Integer.MAX_VALUE, Integer.MAX_VALUE, Integer.MAX_VALUE, Integer.MAX_VALUE, 0, Integer.MAX_VALUE, Integer.MAX_VALUE), Arrays.<Integer>asList(Integer.MAX_VALUE, Integer.MAX_VALUE, Integer.MAX_VALUE, Integer.MAX_VALUE, Integer.MAX_VALUE, 0, Integer.MAX_VALUE), Arrays.<Integer>asList(Integer.MAX_VALUE, Integer.MAX_VALUE, Integer.MAX_VALUE, Integer.MAX_VALUE, Integer.MAX_VALUE, Integer.MAX_VALUE, 0))},
            {new Object[]{diE(2, new int[][]{{0, 1, 8}, {1, 0, 2}})}, Arrays.<List<Integer>>asList(Arrays.<Integer>asList(0, 8), Arrays.<Integer>asList(2, 0))},
            {new Object[]{diE(5, new int[0][])}, Arrays.<List<Integer>>asList(Arrays.<Integer>asList(0, Integer.MAX_VALUE, Integer.MAX_VALUE, Integer.MAX_VALUE, Integer.MAX_VALUE), Arrays.<Integer>asList(Integer.MAX_VALUE, 0, Integer.MAX_VALUE, Integer.MAX_VALUE, Integer.MAX_VALUE), Arrays.<Integer>asList(Integer.MAX_VALUE, Integer.MAX_VALUE, 0, Integer.MAX_VALUE, Integer.MAX_VALUE), Arrays.<Integer>asList(Integer.MAX_VALUE, Integer.MAX_VALUE, Integer.MAX_VALUE, 0, Integer.MAX_VALUE), Arrays.<Integer>asList(Integer.MAX_VALUE, Integer.MAX_VALUE, Integer.MAX_VALUE, Integer.MAX_VALUE, 0))},
            {new Object[]{diE(3, new int[0][])}, Arrays.<List<Integer>>asList(Arrays.<Integer>asList(0, Integer.MAX_VALUE, Integer.MAX_VALUE), Arrays.<Integer>asList(Integer.MAX_VALUE, 0, Integer.MAX_VALUE), Arrays.<Integer>asList(Integer.MAX_VALUE, Integer.MAX_VALUE, 0))},
            {new Object[]{diE(2, new int[][]{{0, 1, 6}, {1, 0, 1}})}, Arrays.<List<Integer>>asList(Arrays.<Integer>asList(0, 6), Arrays.<Integer>asList(1, 0))},
            {new Object[]{diE(2, new int[0][])}, Arrays.<List<Integer>>asList(Arrays.<Integer>asList(0, Integer.MAX_VALUE), Arrays.<Integer>asList(Integer.MAX_VALUE, 0))},
            {new Object[]{diE(7, new int[][]{{6, 5, 5}, {4, 0, 9}, {1, 2, 8}, {2, 1, 2}, {2, 4, 8}, {4, 5, 1}, {2, 6, 8}, {0, 4, 9}, {3, 0, 1}, {1, 5, 3}, {3, 4, 6}, {5, 0, 1}, {4, 1, 3}})}, Arrays.<List<Integer>>asList(Arrays.<Integer>asList(0, 12, 20, Integer.MAX_VALUE, 9, 10, 28), Arrays.<Integer>asList(4, 0, 8, Integer.MAX_VALUE, 13, 3, 16), Arrays.<Integer>asList(6, 2, 0, Integer.MAX_VALUE, 8, 5, 8), Arrays.<Integer>asList(1, 9, 17, 0, 6, 7, 25), Arrays.<Integer>asList(2, 3, 11, Integer.MAX_VALUE, 0, 1, 19), Arrays.<Integer>asList(1, 13, 21, Integer.MAX_VALUE, 10, 0, 29), Arrays.<Integer>asList(6, 18, 26, Integer.MAX_VALUE, 15, 5, 0))}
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
