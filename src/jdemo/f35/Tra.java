import fi.uef.cs.tra.*;
import java.util.*;

/**
 * 3.5  Articulation points (cut vertices) with the course library.
 * low[v] = the smallest discovery time reachable from v's subtree using at most one back edge.
 * A non-root v is an articulation point if some child w has low[w] >= disc[v]; the root if it has 2+ children.
 */
public class Demo {
    static int time = 0;
    static Map<Vertex, Integer> disc = new HashMap<>(), low = new HashMap<>();
    static LinkedList<String> cut = new LinkedList<>();
    static void markCut(String label) {
        if (!cut.contains(label))
            cut.add(label);
    }

    static void dfs(Vertex v, Vertex parent) {
        v.setColor(Graph.GRAY);
        disc.put(v, ++time);
        low.put(v, time);
        int children = 0;
        for (Vertex w : v.neighbors()) {
            if (w == parent)
                continue;
            if (w.getColor() == Graph.WHITE) {
                children++;
                dfs(w, v);
                low.put(v, Math.min(low.get(v), low.get(w)));
                if (parent != null && low.get(w) >= disc.get(v))
                    markCut(v.getLabel());
            } else {
                low.put(v, Math.min(low.get(v), disc.get(w)));  // back edge
            }
        }
        if (parent == null && children >= 2)
            markCut(v.getLabel());
        v.setColor(Graph.BLACK);
    }

    public static void main(String[] args) {
        Graph G = new Graph();
        Vertex[] v = new Vertex[6];
        for (int i = 0; i < 6; i++)
            v[i] = G.addVertex("v" + i);
        int[][] e = {{0, 1}, {1, 2}, {2, 0}, {1, 3}, {3, 4}, {4, 5}, {5, 3}};
        for (int[] x : e)
            v[x[0]].addEdge(v[x[1]]);
        for (Vertex u : G.vertices())
            u.setColor(Graph.WHITE);
        dfs(v[0], null);
        for (Vertex u : G.vertices())
            System.out.println(u.getLabel() + ": disc " + disc.get(u) + ", low " + low.get(u));
        Collections.sort(cut);
        System.out.println("articulation points: " + cut);
    }
}
