import java.util.*;
import fi.uef.cs.tra.*;

/**
 * DSA II exercise: Articulation points
 * Run with:  java -cp tra2017.jar Task.java      (JDK 11 or newer; tra2017.jar is the course library)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    // Articulation points.  Cost: O(n + e)
    static int[] articulationPoints(Graph G) {
        int n = G.size();
        // num = order of discovery (0 = not found yet), low = the earliest discovery number reachable from the subtree without using the parent edge
        int[] num = new int[n];
        int[] low = new int[n];
        int[] clock = new int[1];
        boolean[] isAp = new boolean[n];
        // search from every unvisited vertex
        for (Vertex v : G.vertices()) {
            if (num[v.getIndex()] == 0) {
                dfs(v, null, num, low, clock, isAp);
            }
        }
        List<Integer> out = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            if (isAp[i]) {
                out.add(i);
            }
        }
        int[] r = new int[out.size()];
        for (int i = 0; i < r.length; i++) {
            r[i] = out.get(i);
        }
        return r;
    }
    static void dfs(Vertex v, Vertex parent, int[] num, int[] low, int[] clock, boolean[] isAp) {
        // vi = index of v
        int vi = v.getIndex();
        int children = 0;
        clock[0]++;
        num[vi] = clock[0];
        low[vi] = clock[0];
        for (Vertex w : v.neighbors()) {
            int wi = w.getIndex();
            // do not walk back along the edge we came from
            if (w == parent) {
                continue;
            }
            // w is new: it becomes a child of v in the search tree
            if (num[wi] == 0) {
                children++;
                dfs(w, v, num, low, clock, isAp);
                // a child that can reach higher up lowers low[v]
                low[vi] = Math.min(low[vi], low[wi]);
                // the subtree of w cannot get around v: v is an articulation point
                if (parent != null && low[wi] >= num[vi]) {
                    isAp[vi] = true;
                }
            } else {
                // back edge to an already found vertex
                low[vi] = Math.min(low[vi], num[wi]);
            }
        }
        // the root is an articulation point only with two or more children
        if (parent == null && children > 1) {
            isAp[vi] = true;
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
        return articulationPoints((Graph) a[0]);
    }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{un(new int[][]{{1}, {0, 2}, {1}})}, new int[]{1}},
            {new Object[]{un(new int[][]{{1, 2}, {0, 2}, {0, 1}})}, new int[]{}},
            {new Object[]{un(new int[][]{{1, 2, 3}, {0}, {0}, {0}})}, new int[]{0}},
            {new Object[]{un(new int[][]{{}})}, new int[]{}},
            {new Object[]{un(new int[][]{{}, {}, {}})}, new int[]{}},
            {new Object[]{un(new int[][]{{1}, {0}, {3}, {2}, {}})}, new int[]{}},
            {new Object[]{un(new int[][]{{1, 3}, {0}, {3, 4}, {0, 2}, {2}, {}})}, new int[]{0, 2, 3}},
            {new Object[]{un(new int[][]{{}, {}})}, new int[]{}},
            {new Object[]{un(new int[][]{{3}, {}, {4}, {0, 5}, {2}, {3}})}, new int[]{3}},
            {new Object[]{un(new int[][]{{6}, {3}, {4, 6}, {1, 7}, {2, 6}, {6}, {0, 2, 4, 5, 8}, {3}, {6}})}, new int[]{3, 6}},
            {new Object[]{un(new int[][]{{}, {2, 4}, {1, 4}, {}, {1, 2}})}, new int[]{}},
            {new Object[]{un(new int[][]{{4}, {3, 6}, {3}, {1, 2, 7}, {0, 6}, {7}, {1, 4}, {3, 5}})}, new int[]{1, 3, 4, 6, 7}},
            {new Object[]{un(new int[][]{{1, 8}, {0}, {7}, {6}, {6}, {}, {3, 4}, {2}, {0}})}, new int[]{0, 6}},
            {new Object[]{un(new int[][]{{}, {4, 5}, {4, 5}, {4, 5, 6}, {1, 2, 3}, {1, 2, 3, 6}, {3, 5}})}, new int[]{}},
            {new Object[]{un(new int[][]{{}, {2, 5}, {1, 3, 5, 7}, {2, 4, 6}, {3, 7}, {1, 2, 8}, {3}, {2, 4}, {5}})}, new int[]{2, 3, 5}},
            {new Object[]{un(new int[][]{{}, {}, {}, {}})}, new int[]{}}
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
