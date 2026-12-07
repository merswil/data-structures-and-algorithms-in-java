import fi.uef.cs.tra.*;
import java.util.*;

/**
 * 2.4  Strongly connected components (Kosaraju) with the course library.
 * 1) DFS on G, record the finishing order.  2) Build the reversed graph.
 * 3) DFS on the reversed graph, taking start vertices in decreasing finishing time: each tree is one component.
 */
public class Demo {
    static void dfs(Vertex v, List<Vertex> out) {
        v.setColor(DiGraph.GRAY);
        for (Vertex w : v.neighbors())
            if (w.getColor() == DiGraph.WHITE)
                dfs(w, out);
        v.setColor(DiGraph.BLACK);
        out.add(v);  // finishing order
    }

    public static void main(String[] args) {
        String[] names = {"a", "b", "c", "d", "e"};
        int[][] edges = {{0, 1}, {1, 2}, {2, 0}, {2, 3}, {3, 4}, {4, 3}};
        DiGraph G = new DiGraph(), R = new DiGraph();
        Vertex[] g = new Vertex[5], r = new Vertex[5];
        for (int i = 0; i < 5; i++) {
            g[i] = G.addVertex(names[i]);
            r[i] = R.addVertex(names[i]);
        }
        for (int[] e : edges) {
            g[e[0]].addEdge(g[e[1]]);
            r[e[1]].addEdge(r[e[0]]);
        }  // r is G reversed

        List<Vertex> finish = new LinkedList<>();
        for (Vertex v : G.vertices())
            v.setColor(DiGraph.WHITE);
        for (Vertex v : G.vertices())
            if (v.getColor() == DiGraph.WHITE)
                dfs(v, finish);
        StringBuilder sb = new StringBuilder();
        for (Vertex v : finish)
            sb.append(v.getLabel()).append(' ');
        System.out.println("finishing order in G: " + sb.toString().trim());

        for (Vertex v : R.vertices())
            v.setColor(DiGraph.WHITE);
        int comp = 0;
        for (int i = finish.size() - 1; i >= 0; i--) {
            Vertex v = r[Arrays.asList(names).indexOf(finish.get(i).getLabel())];
            if (v.getColor() != DiGraph.WHITE)
                continue;
            List<Vertex> tree = new LinkedList<>();
            dfs(v, tree);
            StringBuilder t = new StringBuilder();
            for (Vertex u : tree)
                t.append(u.getLabel()).append(' ');
            System.out.println("component " + (++comp) + ": " + t.toString().trim());
        }
    }
}
