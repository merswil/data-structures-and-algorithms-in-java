import java.util.*;
import fi.uef.cs.tra.*;

/**
 * DSA II exercise: Maximum flow (Edmonds–Karp)
 * Run with:  java -cp tra2017.jar Task.java      (JDK 11 or newer; tra2017.jar is the course library)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    // Maximum flow (Edmonds–Karp).  Cost: O(n · e²)
    static int maxFlow(DiGraph G, Vertex s, Vertex t) {
        int n = G.size();
        // cap.get(u).get(v) = remaining capacity from u to v (the residual graph)
        List<List<Integer>> cap = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            cap.add(new ArrayList<Integer>(Collections.nCopies(n, 0)));
        }
        for (Edge e : G.edges()) {
            change(cap, e.getStartPoint().getIndex(), e.getEndPoint().getIndex(), (int) e.getWeight());
        }
        int src = s.getIndex();
        int snk = t.getIndex();
        int total = 0;
        // Edmonds-Karp: repeat while an augmenting path exists
        while (true) {
            // BFS from the source; pred.get(v) = the vertex we came from
            Map<Integer, Integer> pred = new HashMap<>();
            pred.put(src, src);
            // queue of vertices waiting to be processed
            LinkedQueue<Integer> queue = new LinkedQueue<>();
            queue.add(src);
            while (!queue.isEmpty() && !pred.containsKey(snk)) {
                int u = queue.remove();
                for (int v = 0; v < n; v++) {
                    if (!pred.containsKey(v) && cap.get(u).get(v) > 0) {
                        pred.put(v, u);
                        queue.add(v);
                    }
                }
            }
            // no path left to the sink: the flow is maximum
            if (!pred.containsKey(snk)) {
                return total;
            }
            // the bottleneck: the smallest capacity along the path
            int push = Integer.MAX_VALUE;
            for (int v = snk; v != src; v = pred.get(v)) {
                push = Math.min(push, cap.get(pred.get(v)).get(v));
            }
            for (int v = snk; v != src; v = pred.get(v)) {
                // use up capacity forwards, give it back backwards
                change(cap, pred.get(v), v, -push);
                change(cap, v, pred.get(v), push);
            }
            // the path carries push more units
            total += push;
        }
    }
    // adds x to the capacity from u to v
    static void change(List<List<Integer>> cap, int u, int v, int x) {
        cap.get(u).set(v, cap.get(u).get(v) + x);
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
        return maxFlow((DiGraph) a[0], vx((AbstractGraph) a[0], (Integer) a[1]), vx((AbstractGraph) a[0], (Integer) a[2]));
    }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{diE(4, new int[][]{{0, 1, 3}, {0, 2, 2}, {1, 3, 2}, {2, 3, 3}}), 0, 3}, 4},
            {new Object[]{diE(2, new int[0][]), 0, 1}, 0},
            {new Object[]{diE(3, new int[][]{{0, 1, 5}, {1, 2, 1}}), 0, 2}, 1},
            {new Object[]{diE(4, new int[][]{{2, 1, 1}, {3, 1, 7}, {1, 2, 9}, {1, 3, 3}, {3, 2, 5}, {0, 2, 6}, {0, 1, 1}, {2, 0, 3}}), 0, 3}, 2},
            {new Object[]{diE(7, new int[][]{{3, 0, 1}, {3, 5, 5}, {3, 4, 3}, {5, 3, 1}, {2, 0, 8}, {1, 5, 9}, {1, 3, 2}, {6, 3, 1}, {4, 1, 7}, {0, 3, 8}, {0, 4, 9}}), 0, 6}, 0},
            {new Object[]{diE(7, new int[][]{{3, 1, 1}, {1, 4, 6}, {1, 5, 3}, {4, 2, 9}, {4, 6, 3}, {3, 0, 7}, {4, 1, 6}, {2, 6, 4}, {0, 1, 3}, {6, 2, 4}}), 0, 6}, 3},
            {new Object[]{diE(6, new int[][]{{4, 5, 6}, {4, 3, 4}, {3, 2, 1}, {0, 2, 6}, {4, 0, 7}, {4, 1, 3}, {2, 1, 5}, {5, 4, 2}}), 0, 5}, 0},
            {new Object[]{diE(6, new int[][]{{4, 3, 5}, {5, 1, 4}, {0, 1, 3}, {3, 2, 4}, {4, 0, 1}, {0, 3, 4}, {1, 2, 4}, {1, 5, 4}}), 0, 5}, 3},
            {new Object[]{diE(8, new int[][]{{6, 5, 5}, {7, 0, 9}, {5, 6, 9}, {3, 0, 8}, {5, 7, 7}, {7, 1, 5}, {7, 6, 2}, {3, 2, 3}, {3, 5, 4}, {1, 5, 3}, {5, 0, 7}, {6, 7, 2}}), 0, 7}, 0},
            {new Object[]{diE(3, new int[][]{{1, 0, 2}, {1, 2, 3}, {2, 1, 4}, {2, 0, 4}}), 0, 2}, 0},
            {new Object[]{diE(6, new int[][]{{5, 4, 4}, {0, 1, 8}, {3, 2, 2}, {5, 3, 4}, {4, 5, 2}, {0, 4, 5}, {2, 5, 2}, {5, 1, 8}, {1, 4, 4}}), 0, 5}, 2},
            {new Object[]{diE(4, new int[][]{{3, 0, 9}, {2, 1, 4}, {2, 0, 1}, {1, 2, 8}, {3, 1, 9}}), 0, 3}, 0},
            {new Object[]{diE(8, new int[][]{{5, 3, 9}, {4, 1, 9}, {1, 6, 8}, {4, 3, 2}, {6, 5, 9}, {1, 2, 6}, {2, 4, 5}, {1, 0, 1}, {0, 2, 5}, {7, 2, 3}}), 0, 7}, 0},
            {new Object[]{diE(5, new int[][]{{2, 0, 8}, {4, 2, 4}, {1, 0, 6}, {0, 3, 6}, {0, 1, 3}, {4, 0, 3}, {3, 1, 8}}), 0, 4}, 0},
            {new Object[]{diE(7, new int[][]{{3, 6, 6}, {6, 5, 6}, {3, 5, 2}, {5, 6, 6}, {4, 1, 2}, {3, 2, 5}, {2, 4, 4}, {2, 0, 4}, {4, 3, 4}}), 0, 6}, 0}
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
