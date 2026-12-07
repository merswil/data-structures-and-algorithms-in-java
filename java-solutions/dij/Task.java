import java.util.*;
import fi.uef.cs.tra.*;

/**
 * DSA II exercise: Dijkstra: shortest distances
 * Run with:  java -cp tra2017.jar Task.java      (JDK 11 or newer; tra2017.jar is the course library)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    // Dijkstra: shortest distances.  Cost: O(n² + e)
    static List<Integer> dijkstra(DiGraph G, Vertex src) {
        shortest(G, src);
        // the answer in vertex order, -1 for vertices that cannot be reached
        LinkedList<Integer> result = new LinkedList<Integer>();
        for (Vertex v : G.vertices()) {
            if (v.getWeight() == Float.MAX_VALUE) {
                result.add(-1);
            } else {
                result.add((int) v.getWeight());
            }
        }
        return result;
    }
    // Dijkstra: afterwards the weight of every vertex holds its distance from src (Float.MAX_VALUE = not reachable)
    static void shortest(DiGraph G, Vertex src) {
        for (Vertex v : G.vertices()) {
            v.setWeight(Float.MAX_VALUE);
        }
        src.setWeight(0);
        // Q = the vertices that are not final yet, the nearest first (priority = weight of the vertex)
        fi.uef.cs.tra.PriorityQueue<Vertex> Q = new fi.uef.cs.tra.PriorityQueue<Vertex>(G.size() + 1, new Comparator<Vertex>() {
            public int compare(Vertex a, Vertex b) {
                return Float.compare(a.getWeight(), b.getWeight());
            }
        });
        for (Vertex v : G.vertices()) {
            Q.add(v);
        }
        while (!Q.isEmpty()) {
            Vertex v = Q.poll();  // nearest remaining vertex
            // the rest cannot be reached
            if (v.getWeight() == Float.MAX_VALUE) {
                break;
            }
            for (Edge e : v.edges()) {
                Vertex w = e.getEndPoint();
                float d = v.getWeight() + e.getWeight();
                // a shorter route to w via v: the priority of w changes, so take it out and put it back
                if (d < w.getWeight()) {
                    Q.remove(w);
                    w.setWeight(d);
                    Q.add(w);
                }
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
        return dijkstra((DiGraph) a[0], vx((AbstractGraph) a[0], (Integer) a[1]));
    }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{diE(3, new int[][]{{0, 1, 4}, {0, 2, 1}, {2, 1, 2}}), 0}, Arrays.<Integer>asList(0, 3, 1)},
            {new Object[]{diE(1, new int[0][]), 0}, Arrays.<Integer>asList(0)},
            {new Object[]{diE(4, new int[][]{{0, 1, 1}, {2, 3, 1}}), 0}, Arrays.<Integer>asList(0, 1, -1, -1)},
            {new Object[]{diE(4, new int[][]{{3, 2, 2}, {3, 0, 2}, {0, 1, 1}, {2, 0, 1}, {1, 2, 3}}), 0}, Arrays.<Integer>asList(0, 1, 4, -1)},
            {new Object[]{diE(7, new int[][]{{2, 0, 7}, {6, 4, 9}, {4, 5, 5}, {2, 3, 4}, {4, 3, 6}}), 3}, Arrays.<Integer>asList(-1, -1, -1, 0, -1, -1, -1)},
            {new Object[]{diE(3, new int[][]{{1, 0, 5}, {2, 0, 4}, {2, 1, 8}, {1, 2, 4}, {0, 2, 9}, {0, 1, 5}}), 1}, Arrays.<Integer>asList(5, 0, 4)},
            {new Object[]{diE(2, new int[][]{{0, 1, 8}, {1, 0, 8}}), 1}, Arrays.<Integer>asList(8, 0)},
            {new Object[]{diE(8, new int[][]{{4, 2, 8}, {1, 5, 6}, {2, 6, 5}, {5, 2, 1}, {6, 5, 8}, {5, 3, 5}, {6, 0, 1}}), 4}, Arrays.<Integer>asList(14, -1, 8, 26, 0, 21, 13, -1)},
            {new Object[]{diE(5, new int[][]{{2, 0, 8}, {0, 4, 6}, {4, 1, 2}, {3, 1, 1}, {2, 3, 7}, {1, 3, 9}}), 3}, Arrays.<Integer>asList(-1, 1, -1, 0, -1)},
            {new Object[]{diE(6, new int[][]{{4, 1, 1}, {2, 4, 5}, {4, 0, 5}}), 5}, Arrays.<Integer>asList(-1, -1, -1, -1, -1, 0)},
            {new Object[]{diE(7, new int[][]{{1, 2, 8}, {0, 5, 6}, {5, 6, 8}, {2, 4, 8}, {4, 3, 1}, {6, 1, 2}, {3, 6, 1}}), 2}, Arrays.<Integer>asList(-1, 12, 0, 9, 8, -1, 10)},
            {new Object[]{diE(4, new int[][]{{2, 1, 9}, {1, 3, 9}, {3, 1, 3}, {3, 2, 6}, {2, 0, 7}, {0, 3, 5}}), 2}, Arrays.<Integer>asList(7, 9, 0, 12)},
            {new Object[]{diE(4, new int[][]{{2, 1, 3}, {3, 2, 8}, {2, 0, 7}, {1, 0, 2}, {0, 3, 7}, {2, 3, 2}}), 1}, Arrays.<Integer>asList(2, 0, 17, 9)},
            {new Object[]{diE(2, new int[][]{{0, 1, 7}, {1, 0, 8}}), 1}, Arrays.<Integer>asList(8, 0)},
            {new Object[]{diE(4, new int[][]{{3, 2, 3}, {0, 2, 3}}), 3}, Arrays.<Integer>asList(-1, -1, 3, 0)}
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
