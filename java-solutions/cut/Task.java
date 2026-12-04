import java.util.*;
import fi.uef.cs.tra.*;

/**
 * DSA II exercise: Cheapest edge across a cut
 * Run with:  java -cp tra2017.jar Task.java      (JDK 11 or newer; tra2017.jar is the course library)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    // Cheapest edge across a cut.  Cost: O(e)
    static int lightestCrossing(Graph G, List<Integer> S) {
        // inS = the vertex numbers on one side of the cut
        Set<Integer> inS = new HashSet<>(S);
        int best = -1;
        for (Edge e : G.edges()) {
            // is each end of the edge inside S?
            boolean a = inS.contains(e.getStartPoint().getIndex());
            boolean b = inS.contains(e.getEndPoint().getIndex());
            int w = (int) e.getWeight();
            // the edge crosses the cut; keep the lightest
            if (a != b && (best == -1 || w < best)) {
                best = w;
            }
        }
        return best;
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
        return lightestCrossing((Graph) a[0], (List<Integer>) a[1]);
    }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{unE(3, new int[][]{{0, 1, 5}, {1, 2, 2}, {0, 2, 7}}), Arrays.<Integer>asList(0, 1)}, 2},
            {new Object[]{unE(8, new int[][]{{1, 4, 3}, {6, 3, 8}, {7, 0, 2}, {1, 2, 7}}), Arrays.<Integer>asList(5, 2, 0, 1, 7, 3, 6)}, 3},
            {new Object[]{unE(6, new int[][]{{5, 2, 6}, {3, 1, 4}, {4, 3, 5}, {5, 3, 5}, {5, 1, 7}, {2, 4, 3}, {0, 3, 5}, {0, 5, 4}, {5, 4, 6}, {1, 0, 2}, {4, 1, 7}, {2, 3, 3}}), Arrays.<Integer>asList(3, 4, 1, 2, 5)}, 2},
            {new Object[]{unE(3, new int[][]{{1, 2, 9}, {2, 0, 9}}), Arrays.<Integer>asList(0)}, 9},
            {new Object[]{unE(3, new int[][]{{2, 0, 6}, {1, 2, 6}}), Arrays.<Integer>asList(0, 1)}, 6},
            {new Object[]{unE(5, new int[][]{{3, 2, 9}, {0, 3, 6}, {3, 1, 6}, {0, 4, 9}, {2, 4, 3}, {1, 4, 7}, {4, 3, 6}, {1, 2, 1}, {0, 1, 4}, {2, 0, 1}}), Arrays.<Integer>asList(4, 0)}, 1},
            {new Object[]{unE(6, new int[][]{{5, 2, 9}, {0, 5, 7}, {2, 3, 2}, {2, 1, 3}, {0, 3, 4}, {4, 0, 6}, {3, 4, 7}, {1, 3, 6}, {1, 0, 7}, {1, 4, 9}}), Arrays.<Integer>asList(0, 1, 2, 5, 4)}, 2},
            {new Object[]{unE(5, new int[][]{{1, 2, 5}, {2, 4, 3}, {4, 1, 3}}), Arrays.<Integer>asList(1)}, 3},
            {new Object[]{unE(9, new int[][]{{2, 0, 7}, {4, 2, 8}, {5, 6, 1}, {2, 8, 7}, {1, 5, 8}, {6, 0, 9}, {0, 3, 6}, {4, 5, 9}, {7, 2, 6}, {1, 3, 9}, {6, 4, 9}, {7, 1, 2}, {7, 3, 5}, {2, 3, 5}, {8, 4, 9}, {2, 6, 4}, {5, 0, 4}, {7, 8, 9}}), Arrays.<Integer>asList(0, 1, 2, 6)}, 1},
            {new Object[]{unE(9, new int[][]{{8, 1, 3}, {2, 5, 3}, {4, 6, 8}, {8, 5, 9}, {1, 6, 3}, {7, 8, 5}}), Arrays.<Integer>asList(1, 0, 8)}, 3},
            {new Object[]{unE(4, new int[][]{{3, 2, 7}, {0, 3, 4}, {3, 1, 2}, {0, 2, 7}}), Arrays.<Integer>asList(0, 2, 1)}, 2},
            {new Object[]{unE(5, new int[][]{{0, 3, 6}, {3, 2, 3}, {3, 4, 7}, {4, 0, 2}, {1, 2, 4}, {4, 1, 5}, {4, 2, 4}, {0, 2, 3}, {3, 1, 2}, {0, 1, 1}}), Arrays.<Integer>asList(2)}, 3}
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
