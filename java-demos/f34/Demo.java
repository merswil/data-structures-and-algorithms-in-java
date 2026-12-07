import java.util.*;

/**
 * 3.4  Breadth-first search (BFS): levels, the queue and tree edges.
 * Graph: s-a, s-b, s-c, a-d, c-e, d-f, e-g, b-d, b-e, a-b   (s,a,b,c,d,e,f,g = 0..7)
 */
public class Demo {
    public static void main(String[] args) {
        String names = "sabcdefg";
        int n = 8;
        int[][] edges = {{0, 1}, {0, 2}, {0, 3}, {1, 4}, {3, 5}, {4, 6}, {5, 7}, {2, 4}, {2, 5}, {1, 2}};
        List<List<Integer>> adj = new LinkedList<>();
        for (int i = 0; i < n; i++)
            adj.add(new LinkedList<>());
        for (int[] e : edges) {
            adj.get(e[0]).add(e[1]);
            adj.get(e[1]).add(e[0]);
        }

        int[] level = new int[n], pred = new int[n];
        Arrays.fill(level, -1);  // -1 = not discovered yet (WHITE)
        Arrays.fill(pred, -1);
        Deque<Integer> queue = new LinkedList<>();
        level[0] = 0;  // colour the start when it ENTERS the queue
        queue.add(0);

        while (!queue.isEmpty()) {
            StringBuilder q = new StringBuilder();
            for (int x : queue)
                q.append(names.charAt(x)).append(' ');
            int u = queue.remove();
            System.out.println("queue [ " + q + "]  take " + names.charAt(u) + " (level " + level[u] + ")");
            for (int w : adj.get(u))
                if (level[w] == -1) {  // first time we see w: this edge is a tree edge
                    level[w] = level[u] + 1;
                    pred[w] = u;
                    queue.add(w);  // mark when enqueued, otherwise w could be queued twice
                    System.out.println("      discover " + names.charAt(w) + " via " + names.charAt(u) + "  (level " + level[w] + ")");
                }
        }
        for (int l = 0; l <= 3; l++) {
            StringBuilder sb = new StringBuilder("level " + l + ":");
            for (int v = 0; v < n; v++)
                if (level[v] == l)
                    sb.append(' ').append(names.charAt(v));
            System.out.println(sb);
        }
        StringBuilder path = new StringBuilder();
        for (int v = 6; v != -1; v = pred[v])
            path.insert(0, names.charAt(v) + (path.length() == 0 ? "" : " -> "));
        System.out.println("fewest-edge path s to f: " + path + "  (BFS paths have the fewest EDGES, not the smallest weight)");
        System.out.println("Cost: every vertex queued once, every adjacency entry read once -> Θ(V + E).");
    }
}
