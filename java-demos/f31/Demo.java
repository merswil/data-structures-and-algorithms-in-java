import java.util.*;

/**
 * 3.1  Dijkstra's algorithm: relaxation and the settled / queue / unreached zones.
 * Digraph with weights >= 0:  0->1 (4), 0->2 (1), 2->1 (2), 1->3 (1), 2->3 (5).  Source = 0.
 * It prints every relaxation, so you can follow dist[] and pred[] (the predecessor of each vertex).
 */
public class Demo {
    public static void main(String[] args) {
        int n = 4, INF = Integer.MAX_VALUE;
        int[][] edges = {{0, 1, 4}, {0, 2, 1}, {2, 1, 2}, {1, 3, 1}, {2, 3, 5}};
        List<List<int[]>> adj = new LinkedList<>();
        for (int i = 0; i < n; i++)
            adj.add(new LinkedList<>());
        for (int[] e : edges)
            adj.get(e[0]).add(new int[] {e[1], e[2]});

        int[] dist = new int[n], pred = new int[n];
        Arrays.fill(dist, INF);
        Arrays.fill(pred, -1);
        boolean[] settled = new boolean[n];
        dist[0] = 0;
        // Priority queue of (tentative distance, vertex), smallest distance first.
        // Java's PriorityQueue has no "decrease key", so we insert a new pair and skip stale ones later.
        PriorityQueue<int[]> queue = new PriorityQueue<>((x, y) -> x[0] - y[0]);
        queue.add(new int[] {0, 0});

        while (!queue.isEmpty()) {
            int[] top = queue.poll();
            int d = top[0], u = top[1];
            if (settled[u])
                continue;  // stale entry: u was already settled with a smaller distance
            settled[u] = true;  // dist[u] is FINAL now (no edge is negative)
            System.out.println("settle " + u + " with distance " + d);
            for (int[] e : adj.get(u)) {
                int v = e[0], w = e[1];
                if (d + w < dist[v]) {  // RELAXATION: is going through u shorter?
                    System.out.println("   relax " + u + "->" + v + ": " + d + " + " + w + " = " + (d + w) + " < " + (dist[v] == INF ? "inf" : dist[v]) + "  => dist[" + v + "] = " + (d + w) + ", pred[" + v + "] = " + u);
                    dist[v] = d + w;
                    pred[v] = u;
                    queue.add(new int[] {dist[v], v});
                } else {
                    System.out.println("   no gain on " + u + "->" + v + ": " + d + " + " + w + " = " + (d + w) + " >= " + dist[v]);
                }
            }
        }
        System.out.println("distances: " + Arrays.toString(dist));
        StringBuilder path = new StringBuilder();
        for (int v = 3; v != -1; v = pred[v])
            path.insert(0, v + (path.length() == 0 ? "" : " -> "));
        System.out.println("shortest path 0 to 3 (read backwards through pred): " + path);
        System.out.println("Cost: V removals + up to E insertions, each O(log V) -> O((V + E) log V).");
    }
}
