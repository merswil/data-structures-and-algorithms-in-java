import java.util.*;
import fi.uef.cs.tra.*;

/**
 * DSA II exercise: Topological order (smallest first)
 * Run with:  java -cp tra2017.jar Task.java      (JDK 11 or newer; tra2017.jar is the course library)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    // Topological order (smallest first).  Cost: Θ(V² + E) as written, Θ((V + E) log V) with a heap
    static int[] topoOrder(DiGraph G) {
        int n = G.size();
        // indeg[i] = number of edges coming into vertex i
        int[] indeg = new int[n];
        for (Edge e : G.edges()) {
            indeg[e.getEndPoint().getIndex()]++;
        }
        // find a vertex by its number
        Vertex[] byIndex = new Vertex[n];
        for (Vertex v : G.vertices()) {
            byIndex[v.getIndex()] = v;
        }
        // vertices with no unprocessed incoming edge, smallest number first
        TreeSet<Integer> ready = new TreeSet<>();  // smallest number first
        for (int i = 0; i < n; i++) {
            if (indeg[i] == 0) {
                ready.add(i);
            }
        }
        int[] order = new int[n];
        int k = 0;
        while (!ready.isEmpty()) {
            // take the smallest ready vertex and place it next in the order
            int u = ready.pollFirst();
            order[k] = u;
            k++;
            // removing u removes its outgoing edges, so its neighbours may become ready
            for (Vertex w : byIndex[u].neighbors()) {
                indeg[w.getIndex()]--;
                if (indeg[w.getIndex()] == 0) {
                    ready.add(w.getIndex());
                }
            }
        }
        // if some vertices never became ready, there is a cycle
        if (k == n) {
            return order;
        }
        return new int[0];  // a cycle leaves vertices unprocessed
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
            List<Integer> l = new ArrayList<Integer>();
            for (Vertex w : v.neighbors())
                l.add(w.getIndex());
            Collections.sort(l);
            r[v.getIndex()] = new int[l.size()];
            for (int i = 0; i < r[v.getIndex()].length; i++)
                r[v.getIndex()][i] = l.get(i);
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
        return topoOrder((DiGraph) a[0]);
    }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{di(new int[][]{{1, 2}, {3}, {3}, {}})}, new int[]{0, 1, 2, 3}},
            {new Object[]{di(new int[][]{{1}, {0}})}, new int[]{}},
            {new Object[]{di(new int[][]{{}, {}, {}})}, new int[]{0, 1, 2}},
            {new Object[]{di(new int[][]{{2}, {2}, {3}, {}})}, new int[]{0, 1, 2, 3}},
            {new Object[]{di(new int[][]{{}, {}, {}, {0, 5}, {}, {0}})}, new int[]{1, 2, 3, 4, 5, 0}},
            {new Object[]{di(new int[][]{{2}, {}, {}, {4}, {}, {0}, {4}})}, new int[]{1, 3, 5, 0, 2, 6, 4}},
            {new Object[]{di(new int[][]{{}, {2, 4, 5}, {}, {0}, {}, {}})}, new int[]{1, 2, 3, 0, 4, 5}},
            {new Object[]{di(new int[][]{{}, {4, 7}, {0, 6, 7}, {1, 2}, {5, 7}, {8}, {0}, {}, {}})}, new int[]{3, 1, 2, 4, 5, 6, 0, 7, 8}},
            {new Object[]{di(new int[][]{{}, {0, 2, 3}, {0}, {}, {3}, {3}})}, new int[]{1, 2, 0, 4, 5, 3}},
            {new Object[]{di(new int[][]{{}, {}, {}, {}, {2}, {2}, {0, 3}})}, new int[]{1, 4, 5, 2, 6, 0, 3}},
            {new Object[]{di(new int[][]{{}, {2, 3}, {4}, {}, {}, {}})}, new int[]{0, 1, 2, 3, 4, 5}},
            {new Object[]{di(new int[][]{{}, {4}, {}, {2}, {5}, {}, {3, 5}, {4}, {0, 1, 6}})}, new int[]{7, 8, 0, 1, 4, 6, 3, 2, 5}},
            {new Object[]{di(new int[][]{{1, 2, 3}, {0, 3}, {}, {}, {1}})}, new int[]{}},
            {new Object[]{di(new int[][]{{2, 5}, {0, 3}, {3}, {}, {0}, {0, 3}})}, new int[]{}},
            {new Object[]{di(new int[][]{{}, {}, {1, 3}, {}})}, new int[]{0, 2, 1, 3}}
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
