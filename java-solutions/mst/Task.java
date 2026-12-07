import java.util.*;
import fi.uef.cs.tra.*;

/**
 * DSA II exercise: Kruskal: weight of a minimum spanning tree
 * Run with:  java -cp tra2017.jar Task.java      (JDK 11 or newer; tra2017.jar is the course library)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    // Kruskal: weight of a minimum spanning tree.  Cost: O(e log e)
    static int mstWeight(Graph G) {
        LinkedList<Edge> mst = new LinkedList<Edge>();  // result: the edges of the tree
        AssignablePriorityQueue<Edge> Q = new AssignablePriorityQueue<Edge>();
        for (Edge e : G.edges()) {
            Q.add(e, e.getWeight());  // all edges to the priority queue (lightest first)
        }
        MfSet M = new MfSet();
        for (Vertex v : G.vertices()) {
            M.add(v);  // every vertex in its own set
        }
        int i = G.size();  // number of sets
        while (i > 1 && Q.size() > 0) {
            Edge e = Q.poll();  // lightest remaining edge
            Set<Vertex> s1 = M.find(e.getStartPoint());
            Set<Vertex> s2 = M.find(e.getEndPoint());
            // the ends are in different sets: the edge belongs to the tree
            if (s1 != s2) {
                M.merge(s1, s2);
                mst.add(e);
                i--;
            }
        }
        // one set left = all vertices connected; otherwise there is no spanning tree
        if (i > 1) {
            return -1;
        }
        int total = 0;
        for (Edge e : mst) {
            total += (int) e.getWeight();
        }
        return total;
    }
    // The course's MfSet (merge-find set) is not in the jar. This small class has the same three operations.
    static class MfSet {
        HashMap<Vertex, Set<Vertex>> setOf = new HashMap<Vertex, Set<Vertex>>();
        void add(Vertex v) {
            Set<Vertex> s = new HashSet<Vertex>();
            s.add(v);
            setOf.put(v, s);
        }
        Set<Vertex> find(Vertex v) {
            return setOf.get(v);
        }
        void merge(Set<Vertex> a, Set<Vertex> b) {
            a.addAll(b);
            for (Vertex v : b) {
                setOf.put(v, a);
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
        return mstWeight((Graph) a[0]);
    }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{unE(4, new int[][]{{0, 1, 1}, {1, 2, 2}, {0, 2, 5}, {2, 3, 3}})}, 6},
            {new Object[]{unE(1, new int[0][])}, 0},
            {new Object[]{unE(3, new int[][]{{0, 1, 1}})}, -1},
            {new Object[]{unE(6, new int[][]{{1, 4, 6}, {0, 5, 8}, {5, 2, 1}, {2, 4, 4}, {3, 2, 8}, {0, 1, 9}, {5, 1, 4}})}, 25},
            {new Object[]{unE(7, new int[][]{{0, 1, 8}, {5, 0, 6}, {3, 6, 8}, {2, 0, 3}, {5, 3, 1}, {1, 3, 9}, {6, 1, 7}, {6, 4, 6}, {5, 2, 1}, {1, 5, 5}, {3, 2, 6}, {3, 4, 1}, {4, 2, 8}})}, 17},
            {new Object[]{unE(7, new int[][]{{0, 6, 8}, {5, 6, 2}, {5, 1, 1}, {5, 2, 3}, {5, 0, 2}, {0, 1, 5}})}, -1},
            {new Object[]{unE(2, new int[][]{{1, 0, 3}})}, 3},
            {new Object[]{unE(4, new int[][]{{0, 3, 2}, {0, 2, 9}, {2, 3, 5}, {3, 1, 3}, {1, 2, 6}, {1, 0, 9}})}, 10},
            {new Object[]{unE(3, new int[][]{{1, 0, 7}, {2, 0, 2}})}, 9},
            {new Object[]{unE(3, new int[][]{{2, 0, 4}, {0, 1, 7}, {2, 1, 7}})}, 11},
            {new Object[]{unE(6, new int[][]{{5, 2, 8}, {5, 1, 7}, {2, 4, 8}, {0, 4, 1}, {3, 0, 6}, {3, 2, 4}, {1, 3, 6}, {4, 1, 4}, {5, 0, 5}, {0, 1, 8}, {1, 2, 2}})}, 16},
            {new Object[]{unE(8, new int[][]{{2, 0, 6}, {4, 3, 7}, {3, 0, 1}, {2, 3, 3}, {4, 5, 6}, {7, 0, 8}, {0, 1, 5}, {7, 4, 7}, {6, 1, 2}, {6, 0, 4}, {1, 4, 6}, {5, 3, 3}})}, 26},
            {new Object[]{unE(6, new int[][]{{2, 1, 9}, {5, 1, 1}, {4, 2, 5}, {3, 0, 8}, {2, 5, 7}, {0, 1, 9}, {4, 5, 6}, {3, 5, 9}, {3, 2, 6}, {4, 3, 3}, {5, 0, 7}})}, 22},
            {new Object[]{unE(6, new int[][]{{2, 4, 6}, {2, 3, 6}, {0, 2, 7}, {3, 5, 7}, {2, 5, 1}, {5, 0, 7}, {4, 5, 5}})}, -1},
            {new Object[]{unE(6, new int[][]{{3, 4, 7}, {4, 1, 1}, {5, 4, 7}, {0, 3, 5}, {3, 1, 1}, {2, 5, 8}, {5, 0, 4}})}, 19}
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
