import java.util.*;
import fi.uef.cs.tra.*;

/**
 * DSA II exercise: Maximum bipartite matching
 * Run with:  java -cp tra2017.jar Task.java      (JDK 11 or newer; tra2017.jar is the course library)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    // Maximum bipartite matching.  Cost: O(n · e)
    static int maxMatching(Graph G, int L) {
        // vertices 0 .. L-1 are the left side, the others the right side
        // matchOf = the left vertex matched to a right vertex (not in the map = free)
        Map<Vertex, Vertex> matchOf = new HashMap<>();
        int size = 0;
        for (Vertex x : G.vertices()) {
            // try to find an augmenting path starting from the left vertex x
            if (x.getIndex() < L && augment(x, new HashSet<Vertex>(), matchOf)) {
                size++;
            }
        }
        return size;
    }
    // DFS for an augmenting path from x
    static boolean augment(Vertex x, Set<Vertex> seen, Map<Vertex, Vertex> matchOf) {
        for (Vertex y : x.neighbors()) {
            // each right vertex is tried once per search
            if (seen.contains(y)) {
                continue;
            }
            seen.add(y);
            // y is free, or its partner can move to another vertex: flip the path
            if (!matchOf.containsKey(y) || augment(matchOf.get(y), seen, matchOf)) {
                matchOf.put(y, x);
                return true;
            }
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
        return maxMatching((Graph) a[0], (int) a[1]);
    }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{bip(2, 2, new int[][]{{0, 1}, {0}}), 2}, 2},
            {new Object[]{bip(3, 1, new int[][]{{0}, {0}, {0}}), 3}, 1},
            {new Object[]{bip(3, 3, new int[][]{{}, {}, {}}), 3}, 0},
            {new Object[]{bip(1, 2, new int[][]{{}}), 1}, 0},
            {new Object[]{bip(5, 1, new int[][]{{}, {0}, {}, {}, {}}), 5}, 1},
            {new Object[]{bip(1, 6, new int[][]{{1}}), 1}, 1},
            {new Object[]{bip(6, 6, new int[][]{{3, 4}, {0}, {2}, {1, 2, 3}, {2}, {2, 4, 5}}), 6}, 5},
            {new Object[]{bip(5, 3, new int[][]{{0, 2}, {}, {1}, {1}, {2}}), 5}, 3},
            {new Object[]{bip(5, 4, new int[][]{{3}, {0, 1, 2}, {}, {0, 1, 2, 3}, {2}}), 5}, 4},
            {new Object[]{bip(6, 2, new int[][]{{}, {1}, {1}, {0}, {0, 1}, {}}), 6}, 2},
            {new Object[]{bip(5, 2, new int[][]{{}, {0}, {}, {}, {0}}), 5}, 1},
            {new Object[]{bip(2, 1, new int[][]{{0}, {}}), 2}, 1},
            {new Object[]{bip(1, 6, new int[][]{{1, 5}}), 1}, 1},
            {new Object[]{bip(3, 5, new int[][]{{0}, {2}, {3, 4}}), 3}, 3},
            {new Object[]{bip(6, 1, new int[][]{{}, {}, {0}, {}, {}, {}}), 6}, 1}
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
