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
    static List<Integer> articulationPoints(Graph G) {
        // num = order of discovery (a vertex not in the map is not found yet)
        Map<Vertex, Integer> num = new HashMap<>();
        // low = the earliest discovery number reachable from the subtree without using the parent edge
        Map<Vertex, Integer> low = new HashMap<>();
        // TreeSet keeps the numbers sorted
        Set<Integer> result = new TreeSet<>();
        // search from every unvisited vertex
        for (Vertex v : G.vertices()) {
            if (!num.containsKey(v)) {
                dfs(v, null, num, low, result);
            }
        }
        return new ArrayList<Integer>(result);
    }
    static void dfs(Vertex v, Vertex parent, Map<Vertex, Integer> num, Map<Vertex, Integer> low, Set<Integer> result) {
        int children = 0;
        // v is discovered now: its number is the count of vertices found so far + 1
        num.put(v, num.size() + 1);
        low.put(v, num.get(v));
        for (Vertex w : v.neighbors()) {
            // do not walk back along the edge we came from
            if (w == parent) {
                continue;
            }
            if (!num.containsKey(w)) {
                // w is new: it becomes a child of v in the search tree
                children++;
                dfs(w, v, num, low, result);
                // a child that can reach higher up lowers low of v
                low.put(v, Math.min(low.get(v), low.get(w)));
                // the subtree of w cannot get around v: v is an articulation point
                if (parent != null && low.get(w) >= num.get(v)) {
                    result.add(v.getIndex());
                }
            } else {
                // back edge to an already found vertex
                low.put(v, Math.min(low.get(v), num.get(w)));
            }
        }
        // the root is an articulation point only with two or more children
        if (parent == null && children > 1) {
            result.add(v.getIndex());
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
        return articulationPoints((Graph) a[0]);
    }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{un(new int[][]{{1}, {0, 2}, {1}})}, Arrays.<Integer>asList(1)},
            {new Object[]{un(new int[][]{{1, 2}, {0, 2}, {0, 1}})}, new ArrayList<Integer>()},
            {new Object[]{un(new int[][]{{1, 2, 3}, {0}, {0}, {0}})}, Arrays.<Integer>asList(0)},
            {new Object[]{un(new int[][]{{}})}, new ArrayList<Integer>()},
            {new Object[]{un(new int[][]{{}, {}, {}})}, new ArrayList<Integer>()},
            {new Object[]{un(new int[][]{{1}, {0}, {3}, {2}, {}})}, new ArrayList<Integer>()},
            {new Object[]{un(new int[][]{{1, 3}, {0}, {3, 4}, {0, 2}, {2}, {}})}, Arrays.<Integer>asList(0, 2, 3)},
            {new Object[]{un(new int[][]{{}, {}})}, new ArrayList<Integer>()},
            {new Object[]{un(new int[][]{{3}, {}, {4}, {0, 5}, {2}, {3}})}, Arrays.<Integer>asList(3)},
            {new Object[]{un(new int[][]{{6}, {3}, {4, 6}, {1, 7}, {2, 6}, {6}, {0, 2, 4, 5, 8}, {3}, {6}})}, Arrays.<Integer>asList(3, 6)},
            {new Object[]{un(new int[][]{{}, {2, 4}, {1, 4}, {}, {1, 2}})}, new ArrayList<Integer>()},
            {new Object[]{un(new int[][]{{4}, {3, 6}, {3}, {1, 2, 7}, {0, 6}, {7}, {1, 4}, {3, 5}})}, Arrays.<Integer>asList(1, 3, 4, 6, 7)},
            {new Object[]{un(new int[][]{{1, 8}, {0}, {7}, {6}, {6}, {}, {3, 4}, {2}, {0}})}, Arrays.<Integer>asList(0, 6)},
            {new Object[]{un(new int[][]{{}, {4, 5}, {4, 5}, {4, 5, 6}, {1, 2, 3}, {1, 2, 3, 6}, {3, 5}})}, new ArrayList<Integer>()},
            {new Object[]{un(new int[][]{{}, {2, 5}, {1, 3, 5, 7}, {2, 4, 6}, {3, 7}, {1, 2, 8}, {3}, {2, 4}, {5}})}, Arrays.<Integer>asList(2, 3, 5)},
            {new Object[]{un(new int[][]{{}, {}, {}, {}})}, new ArrayList<Integer>()}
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
