import java.util.*;
import fi.uef.cs.tra.*;

/**
 * DSA II exercise: Find the bridges
 * Run with:  java -cp tra2017.jar Task.java      (JDK 11 or newer; tra2017.jar is the course library)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    // Find the bridges.  Cost: O(n + e)
    static List<List<Integer>> findBridges(Graph G) {
        int n = G.size();
        // num = order of discovery, low = earliest vertex reachable from the subtree without the parent edge
        int[] num = new int[n];
        int[] low = new int[n];
        int[] clock = new int[1];
        LinkedList<List<Integer>> result = new LinkedList<List<Integer>>();
        for (Vertex v : G.vertices()) {
            if (num[v.getIndex()] == 0) {
                dfs(v, null, num, low, clock, result);
            }
        }
        // smallest bridge first
        Collections.sort(result, new Comparator<List<Integer>>() {
            public int compare(List<Integer> a, List<Integer> b) {
                if (!a.get(0).equals(b.get(0))) {
                    return a.get(0) - b.get(0);
                }
                return a.get(1) - b.get(1);
            }
        });
        return result;
    }
    static void dfs(Vertex v, Vertex parent, int[] num, int[] low, int[] clock, LinkedList<List<Integer>> result) {
        int vi = v.getIndex();
        clock[0]++;
        num[vi] = clock[0];
        low[vi] = clock[0];
        for (Vertex w : v.neighbors()) {
            int wi = w.getIndex();
            // do not walk back along the edge we came from
            if (w == parent) {
                continue;
            }
            if (num[wi] == 0) {
                dfs(w, v, num, low, clock, result);
                low[vi] = Math.min(low[vi], low[wi]);
                // nothing below w reaches v or higher up: removing the edge v-w disconnects the graph
                if (low[wi] > num[vi]) {
                    LinkedList<Integer> bridge = new LinkedList<Integer>();
                    bridge.add(Math.min(vi, wi));
                    bridge.add(Math.max(vi, wi));
                    result.add(bridge);
                }
            } else {
                low[vi] = Math.min(low[vi], num[wi]);
            }
        }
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
        int[][] r = new int[g.size()][];
        for (Vertex v : g.vertices()) {
            int k = 0;
            for (Vertex w : v.neighbors())
                k++;
            int[] a = new int[k];
            k = 0;
            for (Vertex w : v.neighbors())
                a[k++] = w.getIndex();
            Arrays.sort(a);
            r[v.getIndex()] = a;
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
        return findBridges((Graph) a[0]);
    }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{un(new int[][]{{1}, {0, 2}, {1, 3}, {2}})}, Arrays.<List<Integer>>asList(Arrays.<Integer>asList(0, 1), Arrays.<Integer>asList(1, 2), Arrays.<Integer>asList(2, 3))},
            {new Object[]{un(new int[][]{{1, 2}, {0, 2}, {0, 1}})}, new ArrayList<List<Integer>>()},
            {new Object[]{un(new int[][]{{1}, {0, 7, 8}, {}, {}, {5, 7}, {4}, {}, {1, 4}, {1}})}, Arrays.<List<Integer>>asList(Arrays.<Integer>asList(0, 1), Arrays.<Integer>asList(1, 7), Arrays.<Integer>asList(1, 8), Arrays.<Integer>asList(4, 5), Arrays.<Integer>asList(4, 7))},
            {new Object[]{un(new int[][]{{1, 2}, {0}, {0}, {}, {}})}, Arrays.<List<Integer>>asList(Arrays.<Integer>asList(0, 1), Arrays.<Integer>asList(0, 2))},
            {new Object[]{un(new int[][]{{3}, {2}, {1}, {0, 5}, {}, {3}})}, Arrays.<List<Integer>>asList(Arrays.<Integer>asList(0, 3), Arrays.<Integer>asList(1, 2), Arrays.<Integer>asList(3, 5))},
            {new Object[]{un(new int[][]{{1, 2}, {0, 2, 4}, {0, 1}, {}, {1}})}, Arrays.<List<Integer>>asList(Arrays.<Integer>asList(1, 4))},
            {new Object[]{un(new int[][]{{1, 2, 3, 5}, {0, 4}, {0, 5}, {0}, {1, 5}, {0, 2, 4, 6}, {5}})}, Arrays.<List<Integer>>asList(Arrays.<Integer>asList(0, 3), Arrays.<Integer>asList(5, 6))},
            {new Object[]{un(new int[][]{{3}, {}, {3, 6}, {0, 2}, {}, {7}, {2}, {5}})}, Arrays.<List<Integer>>asList(Arrays.<Integer>asList(0, 3), Arrays.<Integer>asList(2, 3), Arrays.<Integer>asList(2, 6), Arrays.<Integer>asList(5, 7))},
            {new Object[]{un(new int[][]{{1}, {0}, {}})}, Arrays.<List<Integer>>asList(Arrays.<Integer>asList(0, 1))},
            {new Object[]{un(new int[][]{{}, {4, 6, 7}, {5}, {4}, {1, 3, 6, 8}, {2}, {1, 4}, {1}, {4}})}, Arrays.<List<Integer>>asList(Arrays.<Integer>asList(1, 7), Arrays.<Integer>asList(2, 5), Arrays.<Integer>asList(3, 4), Arrays.<Integer>asList(4, 8))},
            {new Object[]{un(new int[][]{{1}, {0, 2}, {1, 3, 4}, {2}, {2}})}, Arrays.<List<Integer>>asList(Arrays.<Integer>asList(0, 1), Arrays.<Integer>asList(1, 2), Arrays.<Integer>asList(2, 3), Arrays.<Integer>asList(2, 4))},
            {new Object[]{un(new int[][]{{}, {4}, {}, {}, {1}})}, Arrays.<List<Integer>>asList(Arrays.<Integer>asList(1, 4))},
            {new Object[]{un(new int[][]{{2}, {}, {0}, {}})}, Arrays.<List<Integer>>asList(Arrays.<Integer>asList(0, 2))}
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
