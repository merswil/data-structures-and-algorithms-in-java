import java.util.*;
import fi.uef.cs.tra.*;

/**
 * DSA II exercise: Is the graph bipartite?
 * Run with:  java -cp tra2017.jar Task.java      (JDK 11 or newer; tra2017.jar is the course library)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    // Is the graph bipartite.  Cost: O(n + e)
    static boolean isBipartite(Graph G) {
        // One queue for the whole method: it is empty again after every search
        LinkedQueue<Vertex> queue = new LinkedQueue<Vertex>();
        // Base colouring: WHITE means "not visited yet"
        for (Vertex v : G.vertices()) {
            v.setColor(Graph.WHITE);
        }
        // The graph may be in several separate pieces (components),
        // so start a new search from every vertex that is still unvisited
        for (Vertex s : G.vertices()) {
            if (s.getColor() == Graph.WHITE) {
                // Give the start vertex the first group (RED = V1) and queue it
                s.setColor(Graph.RED);
                queue.add(s);
                // Breadth-first search of this component
                while (!queue.isEmpty()) {
                    Vertex v = queue.remove();  // take the first vertex in the queue
                    for (Vertex w : v.neighbors()) {  // look at every edge of v
                        if (w.getColor() == Graph.WHITE) {
                            // Unvisited neighbour: put it in the opposite group.
                            // Colour it BEFORE queueing so it cannot be added twice.
                            if (v.getColor() == Graph.RED) {
                                w.setColor(Graph.BLUE);  // BLUE = V2
                            } else {
                                w.setColor(Graph.RED);
                            }
                            queue.add(w);
                        } else if (w.getColor() == v.getColor()) {
                            // Already visited and in the SAME group as v:
                            // an edge inside one group, so the graph is not bipartite
                            return false;
                        }
                        // Already visited and in the other group: this edge is fine
                    }
                }
            }
        }
        // No edge ever had the same colour at both ends
        return true;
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
        return isBipartite((Graph) a[0]);
    }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{un(new int[][]{{1}, {0, 2}, {1}})}, true},
            {new Object[]{un(new int[][]{{1, 2}, {0, 2}, {0, 1}})}, false},
            {new Object[]{un(new int[][]{{1, 3}, {0, 2}, {1, 3}, {0, 2}})}, true},
            {new Object[]{un(new int[][]{{}, {2}, {1}, {}})}, true},
            {new Object[]{un(new int[][]{{6}, {3}, {3, 4}, {1, 2, 4, 6}, {2, 3}, {6}, {0, 3, 5}})}, false},
            {new Object[]{un(new int[][]{{1, 5, 7}, {0, 3, 5, 6, 7}, {}, {1, 4}, {3, 6, 7}, {0, 1, 6}, {1, 4, 5}, {0, 1, 4}})}, false},
            {new Object[]{un(new int[][]{{}, {2, 3}, {1, 3}, {1, 2}, {6}, {}, {4}})}, false},
            {new Object[]{un(new int[][]{{4}, {}, {4}, {}, {0, 2}})}, true},
            {new Object[]{un(new int[][]{{2}, {}, {0}, {}})}, true},
            {new Object[]{un(new int[][]{{2}, {3}, {0}, {1}})}, true},
            {new Object[]{un(new int[][]{{1, 3}, {0, 2}, {1}, {0}})}, true},
            {new Object[]{un(new int[][]{{2}, {}, {0}})}, true},
            {new Object[]{un(new int[][]{{1, 3, 7}, {0}, {3}, {0, 2}, {5, 7}, {4, 6}, {5}, {0, 4}})}, true},
            {new Object[]{un(new int[][]{{}, {}, {3}, {2}})}, true},
            {new Object[]{un(new int[][]{{3}, {2, 4, 8}, {1, 5, 7}, {0, 4, 8}, {1, 3, 5, 7}, {2, 4}, {7}, {2, 4, 6}, {1, 3}})}, true},
            {new Object[]{un(new int[][]{{}, {}, {5}, {}, {5}, {2, 4}})}, true},
            {new Object[]{un(new int[][]{{7}, {2}, {1}, {4}, {3}, {}, {}, {0}})}, true}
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
