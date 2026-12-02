import java.util.*;
import fi.uef.cs.tra.*;

/**
 * DSA II exercise: The "close circle" (past exam, 10 p)
 * Run with:  java -cp tra2017.jar Task.java      (JDK 11 or newer; tra2017.jar is the course library)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    // The "close circle" (past exam, 10 p).  Cost: O((V + E) log V) with a heap
    static int[] closeCircle(DiGraph G, Vertex v, int z) {
        int n = G.size();
        // INF = not reached yet
        int INF = Integer.MAX_VALUE;
        int[] dist = new int[n];
        Arrays.fill(dist, INF);
        // done[i]: dist[i] is final
        boolean[] done = new boolean[n];
        Vertex[] byIndex = new Vertex[n];
        for (Vertex x : G.vertices()) {
            byIndex[x.getIndex()] = x;
        }
        dist[v.getIndex()] = 0;
        // Dijkstra: each round makes the closest unfinished vertex final
        for (int round = 0; round < n; round++) {
            // find the unfinished vertex with the smallest distance
            int u = -1;
            for (int i = 0; i < n; i++) {
                if (!done[i] && dist[i] != INF && (u == -1 || dist[i] < dist[u])) {
                    u = i;
                }
            }
            if (u == -1) {
                break;
            }
            done[u] = true;
            // relax: can we reach the neighbour cheaper through u?
            for (Edge e : byIndex[u].edges()) {
                int w = e.getEndPoint().getIndex();
                int cost = (int) e.getWeight();
                if (dist[u] + cost < dist[w]) {
                    dist[w] = dist[u] + cost;
                }
            }
        }
        // collect the vertices within distance z
        List<Integer> out = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            if (dist[i] <= z) {
                out.add(i);
            }
        }
        int[] r = new int[out.size()];
        for (int i = 0; i < r.length; i++) {
            r[i] = out.get(i);
        }
        return r;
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
        return closeCircle((DiGraph) a[0], vx((AbstractGraph) a[0], (Integer) a[1]), (int) a[2]);
    }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{diE(4, new int[][]{{0, 1, 2}, {1, 2, 2}, {0, 3, 9}}), 0, 4}, new int[]{0, 1, 2}},
            {new Object[]{diE(3, new int[0][]), 1, 0}, new int[]{1}},
            {new Object[]{diE(3, new int[][]{{0, 1, 0}, {1, 2, 0}}), 0, 0}, new int[]{0, 1, 2}},
            {new Object[]{diE(9, new int[][]{{6, 3, 3}, {5, 0, 5}, {6, 0, 4}, {1, 8, 0}}), 0, 2}, new int[]{0}},
            {new Object[]{diE(3, new int[][]{{1, 0, 3}, {2, 1, 5}, {0, 1, 5}, {1, 2, 4}, {2, 0, 4}}), 2, 7}, new int[]{0, 1, 2}},
            {new Object[]{diE(3, new int[][]{{2, 0, 3}, {1, 0, 1}, {0, 2, 1}}), 1, 10}, new int[]{0, 1, 2}},
            {new Object[]{diE(8, new int[][]{{7, 1, 1}, {5, 7, 2}, {2, 7, 1}, {3, 0, 5}, {2, 5, 6}, {6, 5, 5}, {0, 7, 6}, {3, 5, 2}, {7, 6, 3}}), 3, 3}, new int[]{3, 5}},
            {new Object[]{diE(6, new int[][]{{3, 4, 5}, {1, 2, 5}, {1, 0, 5}, {1, 4, 6}, {5, 2, 4}, {4, 1, 6}}), 2, 6}, new int[]{2}},
            {new Object[]{diE(2, new int[][]{{1, 0, 5}}), 0, 6}, new int[]{0}},
            {new Object[]{diE(4, new int[][]{{3, 0, 5}, {1, 2, 2}, {3, 2, 6}}), 1, 4}, new int[]{1, 2}},
            {new Object[]{diE(4, new int[][]{{3, 1, 5}, {3, 0, 3}, {2, 0, 3}, {3, 2, 6}, {2, 3, 1}, {1, 0, 4}, {0, 3, 1}, {2, 1, 5}}), 2, 3}, new int[]{0, 2, 3}},
            {new Object[]{diE(2, new int[][]{{1, 0, 1}, {0, 1, 1}}), 1, 9}, new int[]{0, 1}},
            {new Object[]{diE(4, new int[][]{{0, 2, 5}, {0, 3, 4}, {3, 1, 4}, {3, 0, 2}, {0, 1, 3}}), 1, 8}, new int[]{1}},
            {new Object[]{diE(7, new int[][]{{0, 6, 6}, {5, 6, 0}, {6, 4, 6}}), 0, 1}, new int[]{0}},
            {new Object[]{diE(9, new int[][]{{4, 1, 4}, {7, 8, 6}, {0, 5, 4}, {1, 3, 1}, {8, 1, 1}, {3, 4, 0}, {2, 7, 1}}), 0, 4}, new int[]{0, 5}}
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
