import java.util.*;
import fi.uef.cs.tra.*;

/**
 * DSA II exercise: BFS distances
 * Run with:  java -cp tra2017.jar Task.java      (JDK 11 or newer; tra2017.jar is the course library)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    // BFS distances.  Cost: O(n + e)
    static List<Integer> bfsDistances(DiGraph G, Vertex start) {
        // WHITE = not reached yet; the weight of a vertex holds its distance from start
        for (Vertex v : G.vertices()) {
            v.setColor(DiGraph.WHITE);
        }
        LinkedQueue<Vertex> vQ = new LinkedQueue<Vertex>();
        vQ.add(start);
        start.setColor(DiGraph.GRAY);  // GRAY = added to the queue
        start.setWeight(0);
        while (!vQ.isEmpty()) {
            Vertex v = vQ.remove();
            for (Vertex w : v.neighbors()) {
                // an unprocessed neighbour is one step further than v
                if (w.getColor() != DiGraph.GRAY) {
                    w.setColor(DiGraph.GRAY);
                    w.setWeight(v.getWeight() + 1);
                    vQ.add(w);
                }
            }
        }
        // the answer in vertex order, -1 for vertices that were not reached
        LinkedList<Integer> result = new LinkedList<Integer>();
        for (Vertex v : G.vertices()) {
            if (v.getColor() == DiGraph.GRAY) {
                result.add((int) v.getWeight());
            } else {
                result.add(-1);
            }
        }
        return result;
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
        return bfsDistances((DiGraph) a[0], vx((AbstractGraph) a[0], (Integer) a[1]));
    }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{di(new int[][]{{1, 2}, {3}, {3}, {}, {}}), 0}, Arrays.<Integer>asList(0, 1, 1, 2, -1)},
            {new Object[]{di(new int[][]{{1}, {2}, {0}}), 1}, Arrays.<Integer>asList(2, 0, 1)},
            {new Object[]{di(new int[][]{{}}), 0}, Arrays.<Integer>asList(0)},
            {new Object[]{di(new int[][]{{3}, {0}, {}, {1, 2}}), 3}, Arrays.<Integer>asList(2, 1, 1, 0)},
            {new Object[]{di(new int[][]{{}, {0}, {1}, {0, 2}}), 1}, Arrays.<Integer>asList(1, 0, -1, -1)},
            {new Object[]{di(new int[][]{{4, 5}, {4}, {0}, {0}, {6}, {0, 4}, {1, 2}}), 1}, Arrays.<Integer>asList(4, 0, 3, -1, 1, 5, 2)},
            {new Object[]{di(new int[][]{{1, 4}, {}, {4}, {1}, {0, 1, 2}}), 4}, Arrays.<Integer>asList(1, 1, 1, -1, 0)},
            {new Object[]{di(new int[][]{{}, {0}, {}}), 1}, Arrays.<Integer>asList(1, 0, -1)},
            {new Object[]{di(new int[][]{{}, {2}, {1, 3}, {}, {}, {1, 3}}), 1}, Arrays.<Integer>asList(-1, 0, 1, 2, -1, -1)},
            {new Object[]{di(new int[][]{{}, {}}), 0}, Arrays.<Integer>asList(0, -1)},
            {new Object[]{di(new int[][]{{1}, {2, 5}, {3, 5}, {}, {5}, {1, 3, 4}}), 0}, Arrays.<Integer>asList(0, 1, 2, 3, 3, 2)},
            {new Object[]{di(new int[][]{{}, {}}), 0}, Arrays.<Integer>asList(0, -1)},
            {new Object[]{di(new int[][]{{4}, {}, {3}, {}, {}, {}}), 4}, Arrays.<Integer>asList(-1, -1, -1, -1, 0, -1)},
            {new Object[]{di(new int[][]{{}, {}, {0, 1}}), 0}, Arrays.<Integer>asList(0, -1, -1)},
            {new Object[]{di(new int[][]{{1, 4}, {}, {4}, {1, 2}, {}, {0, 1, 4}}), 3}, Arrays.<Integer>asList(-1, 1, 1, 0, 2, -1)}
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
