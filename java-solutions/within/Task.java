import java.util.*;
import fi.uef.cs.tra.*;

/**
 * DSA II exercise: Vertices within distance L
 * Run with:  java -cp tra2017.jar Task.java      (JDK 11 or newer; tra2017.jar is the course library)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    // Vertices within distance L.  Cost: O(n · e)
    static int countWithin(DiGraph G, Vertex src, int limit) {
        int n = G.size();
        // dist holds only the vertices reached so far
        Map<Vertex, Integer> dist = new HashMap<>();
        dist.put(src, 0);
        // relax every edge n times
        for (int round = 0; round < n; round++) {
            for (Edge e : G.edges()) {
                relax(dist, e);
            }
        }
        // count the vertices within the limit
        int count = 0;
        for (int d : dist.values()) {
            if (d <= limit) {
                count++;
            }
        }
        return count;
    }
    // tries to improve the distance of the end of e
    static void relax(Map<Vertex, Integer> dist, Edge e) {
        Vertex u = e.getStartPoint();
        Vertex v = e.getEndPoint();
        if (dist.containsKey(u)) {
            int d = dist.get(u) + (int) e.getWeight();
            if (!dist.containsKey(v) || d < dist.get(v)) {
                dist.put(v, d);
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
        return countWithin((DiGraph) a[0], vx((AbstractGraph) a[0], (Integer) a[1]), (int) a[2]);
    }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{diE(3, new int[][]{{0, 1, 4}, {0, 2, 1}, {2, 1, 2}}), 0, 3}, 3},
            {new Object[]{diE(8, new int[][]{{1, 3, 4}, {6, 1, 9}, {2, 4, 1}, {4, 3, 2}, {0, 6, 4}, {4, 7, 8}, {5, 3, 4}, {3, 7, 6}, {4, 2, 8}, {6, 4, 4}, {1, 5, 1}, {0, 5, 5}}), 3, 4}, 1},
            {new Object[]{diE(2, new int[][]{{0, 1, 3}}), 0, 9}, 2},
            {new Object[]{diE(6, new int[][]{{2, 4, 8}, {1, 4, 1}, {5, 4, 8}, {4, 1, 5}, {3, 4, 5}, {0, 4, 6}, {1, 0, 3}, {3, 5, 6}, {3, 2, 4}, {1, 2, 1}}), 1, 5}, 4},
            {new Object[]{diE(7, new int[][]{{6, 4, 4}, {1, 2, 7}, {6, 5, 9}, {1, 0, 3}}), 0, 12}, 1},
            {new Object[]{diE(7, new int[][]{{6, 4, 2}, {3, 4, 2}, {4, 1, 6}, {2, 4, 5}, {3, 2, 5}, {6, 3, 8}, {2, 1, 1}, {4, 5, 5}, {6, 2, 6}, {0, 2, 5}, {4, 0, 3}, {0, 1, 7}}), 1, 3}, 1},
            {new Object[]{diE(3, new int[][]{{2, 0, 5}, {1, 2, 8}, {0, 2, 3}, {0, 1, 4}, {1, 0, 7}}), 1, 10}, 3},
            {new Object[]{diE(2, new int[][]{{1, 0, 1}, {0, 1, 4}}), 1, 6}, 2},
            {new Object[]{diE(8, new int[][]{{6, 5, 8}, {7, 5, 9}, {7, 4, 8}, {2, 7, 6}, {2, 0, 4}, {1, 4, 8}, {4, 6, 1}, {4, 3, 7}, {2, 3, 7}, {3, 5, 3}, {7, 3, 8}, {3, 6, 9}, {0, 3, 2}, {7, 6, 1}, {5, 4, 4}}), 1, 12}, 3},
            {new Object[]{diE(8, new int[][]{{4, 2, 7}, {7, 6, 1}, {3, 0, 2}}), 4, 2}, 1},
            {new Object[]{diE(4, new int[][]{{0, 1, 5}, {2, 3, 8}}), 3, 12}, 1},
            {new Object[]{diE(5, new int[][]{{2, 0, 5}}), 2, 4}, 1},
            {new Object[]{diE(8, new int[][]{{0, 4, 9}}), 7, 6}, 1}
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
