import java.util.*;
import fi.uef.cs.tra.*;

/**
 * DSA II exercise: Count the strongly connected components
 * Run with:  java -cp tra2017.jar Task.java      (JDK 11 or newer; tra2017.jar is the course library)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    // Count the strongly connected components.  Cost: Θ(V + E)
    static int sccCount(DiGraph G) {
        int n = G.size();
        for (Vertex v : G.vertices()) {
            v.setColor(DiGraph.WHITE);
        }
        // pass 1: DFS on G, remember the order in which vertices finish
        List<Vertex> order = new ArrayList<>();  // pass 1: finishing order
        for (Vertex v : G.vertices()) {
            if (v.getColor() == DiGraph.WHITE) {
                finish(v, order);
            }
        }
        // the reversed graph
        DiGraph R = new DiGraph();  // the reversed graph
        Vertex[] copy = new Vertex[n];
        for (Vertex v : G.vertices()) {
            copy[v.getIndex()] = R.addVertex(v.getLabel());
            copy[v.getIndex()].setIndex(v.getIndex());
        }
        for (Edge e : G.edges()) {
            copy[e.getEndPoint().getIndex()].addEdge(copy[e.getStartPoint().getIndex()]);
        }
        for (Vertex v : R.vertices()) {
            v.setColor(DiGraph.WHITE);
        }
        // pass 2: DFS on the reversed graph, latest finished first; each new search finds one component
        int count = 0;  // pass 2: decreasing finishing time
        for (int i = order.size() - 1; i >= 0; i--) {
            Vertex v = copy[order.get(i).getIndex()];
            if (v.getColor() == DiGraph.WHITE) {
                count++;
                mark(v);
            }
        }
        return count;
    }
    static void finish(Vertex v, List<Vertex> order) {
        v.setColor(DiGraph.GRAY);
        for (Vertex w : v.neighbors()) {
            if (w.getColor() == DiGraph.WHITE) {
                finish(w, order);
            }
        }
        v.setColor(DiGraph.BLACK);
        order.add(v);
    }
    static void mark(Vertex v) {
        v.setColor(DiGraph.BLACK);
        for (Vertex w : v.neighbors()) {
            if (w.getColor() == DiGraph.WHITE) {
                mark(w);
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
        return sccCount((DiGraph) a[0]);
    }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{di(new int[][]{{1}, {2}, {0, 3}, {}})}, 2},
            {new Object[]{di(new int[][]{{1}, {2}, {}})}, 3},
            {new Object[]{di(new int[][]{{1}, {0}})}, 1},
            {new Object[]{di(new int[][]{{4}, {5, 8}, {0, 1, 8}, {6}, {6}, {}, {4, 5}, {1, 2, 4}, {0, 6}})}, 8},
            {new Object[]{di(new int[][]{{4}, {3}, {}, {1}, {2, 3}, {}, {0}, {6}})}, 7},
            {new Object[]{di(new int[][]{{}})}, 1},
            {new Object[]{di(new int[][]{{2, 6}, {4}, {3, 7}, {4, 6, 7}, {}, {4}, {1, 5, 7}, {1}})}, 8},
            {new Object[]{di(new int[][]{{}, {5}, {6}, {0, 6}, {2, 5}, {0}, {2}, {}, {2}})}, 8},
            {new Object[]{di(new int[][]{{}, {5}, {7}, {7}, {1}, {3, 4}, {}, {0, 5}})}, 4},
            {new Object[]{di(new int[][]{{}, {0}, {}, {}, {2}, {2}, {0}, {0, 1, 3, 4}})}, 8},
            {new Object[]{di(new int[][]{{}})}, 1},
            {new Object[]{di(new int[][]{{3}, {}, {0}, {}})}, 4},
            {new Object[]{di(new int[][]{{2, 3, 6, 7}, {}, {4}, {1}, {0}, {0}, {5, 7}, {}})}, 4},
            {new Object[]{di(new int[][]{{}, {4}, {1}, {}, {3}, {}})}, 6}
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
