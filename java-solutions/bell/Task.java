import java.util.*;
import fi.uef.cs.tra.*;

/**
 * DSA II exercise: Bellman–Ford with negative edges
 * Run with:  java -cp tra2017.jar Task.java      (JDK 11 or newer; tra2017.jar is the course library)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    // Bellman–Ford with negative edges.  Cost: O(n · e)
    static Object bellmanFord(DiGraph G, Vertex src) {
        int n = G.size();
        // dist holds only the vertices reached so far
        Map<Vertex, Integer> dist = new HashMap<>();
        dist.put(src, 0);
        // n - 1 rounds: relax every edge each round
        for (int round = 0; round < n - 1; round++) {
            for (Edge e : G.edges()) {
                relax(dist, e);
            }
        }
        // one more round that still improves something: a negative cycle
        for (Edge e : G.edges()) {
            if (relax(dist, e)) {
                return "negative cycle";
            }
        }
        // unreachable vertices get Integer.MAX_VALUE
        List<Integer> result = new ArrayList<>();
        for (Vertex v : G.vertices()) {
            if (dist.containsKey(v)) {
                result.add(dist.get(v));
            } else {
                result.add(Integer.MAX_VALUE);
            }
        }
        return result;
    }
    // tries to improve the distance of the end of e; true when it got better
    static boolean relax(Map<Vertex, Integer> dist, Edge e) {
        Vertex u = e.getStartPoint();
        Vertex v = e.getEndPoint();
        // u is not reached yet: nothing to offer
        if (!dist.containsKey(u)) {
            return false;
        }
        int d = dist.get(u) + (int) e.getWeight();
        if (!dist.containsKey(v) || d < dist.get(v)) {
            dist.put(v, d);
            return true;
        }
        return false;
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
        return bellmanFord((DiGraph) a[0], vx((AbstractGraph) a[0], (Integer) a[1]));
    }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{diE(3, new int[][]{{0, 1, 4}, {0, 2, 5}, {2, 1, -3}}), 0}, Arrays.<Integer>asList(0, 2, 5)},
            {new Object[]{diE(3, new int[][]{{0, 1, 1}, {1, 2, -2}, {2, 1, 1}}), 0}, "negative cycle"},
            {new Object[]{diE(5, new int[][]{{2, 0, 4}, {1, 0, 4}, {0, 3, 4}, {4, 3, 5}, {0, 4, 2}, {2, 3, 1}, {3, 2, 5}, {4, 1, 0}, {0, 2, -1}}), 4}, Arrays.<Integer>asList(4, 0, 3, 4, 0)},
            {new Object[]{diE(7, new int[][]{{4, 5, 4}, {4, 2, 0}, {2, 1, -1}, {3, 4, 2}, {1, 4, 1}, {0, 6, 5}, {0, 5, 5}}), 4}, Arrays.<Integer>asList(Integer.MAX_VALUE, -1, 0, Integer.MAX_VALUE, 0, 4, Integer.MAX_VALUE)},
            {new Object[]{diE(5, new int[][]{{1, 0, 0}, {3, 0, 5}}), 2}, Arrays.<Integer>asList(Integer.MAX_VALUE, Integer.MAX_VALUE, 0, Integer.MAX_VALUE, Integer.MAX_VALUE)},
            {new Object[]{diE(5, new int[][]{{2, 1, 4}, {3, 0, -2}, {3, 2, 0}, {2, 3, 5}, {2, 0, 6}, {2, 4, 4}, {4, 1, 1}}), 0}, Arrays.<Integer>asList(0, Integer.MAX_VALUE, Integer.MAX_VALUE, Integer.MAX_VALUE, Integer.MAX_VALUE)},
            {new Object[]{diE(3, new int[][]{{0, 2, 2}, {1, 0, -1}, {1, 2, 3}}), 1}, Arrays.<Integer>asList(-1, 0, 1)},
            {new Object[]{diE(3, new int[][]{{0, 2, 6}, {1, 0, 2}, {2, 1, 1}}), 0}, Arrays.<Integer>asList(0, 7, 6)},
            {new Object[]{diE(6, new int[][]{{1, 3, 5}, {2, 3, 4}, {1, 0, 0}, {2, 1, 4}, {1, 4, -2}, {0, 2, 6}, {4, 2, -2}, {5, 4, 6}}), 0}, Arrays.<Integer>asList(0, 10, 6, 10, 8, Integer.MAX_VALUE)},
            {new Object[]{diE(5, new int[][]{{1, 3, 6}, {0, 4, 3}, {1, 0, 4}, {3, 2, 5}}), 2}, Arrays.<Integer>asList(Integer.MAX_VALUE, Integer.MAX_VALUE, 0, Integer.MAX_VALUE, Integer.MAX_VALUE)},
            {new Object[]{diE(2, new int[][]{{0, 1, 5}, {1, 0, 1}}), 0}, Arrays.<Integer>asList(0, 5)},
            {new Object[]{diE(6, new int[][]{{1, 0, 2}, {3, 5, -1}, {1, 4, 1}, {2, 0, 1}, {2, 3, 4}, {3, 0, 4}, {5, 4, 0}, {0, 3, 3}, {5, 3, 3}, {1, 3, -1}, {0, 5, -2}}), 2}, Arrays.<Integer>asList(1, Integer.MAX_VALUE, 0, 2, -1, -1)},
            {new Object[]{diE(4, new int[][]{{2, 0, -1}, {3, 1, 0}, {2, 1, -1}, {1, 2, 0}}), 2}, "negative cycle"},
            {new Object[]{diE(5, new int[][]{{0, 1, 3}, {2, 1, 4}, {3, 1, -2}, {1, 3, -2}}), 3}, "negative cycle"}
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
