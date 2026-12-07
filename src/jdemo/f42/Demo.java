import java.util.*;

/**
 * 4.2  Maximum flow with the Edmonds-Karp method (Ford-Fulkerson where the path is found by BFS).
 * Network: s=0, a=1, b=2, t=3.  Capacities: s->a 5, s->b 3, a->b 2, a->t 3, b->t 4.
 * cap[u][v] holds the RESIDUAL capacity. Pushing f units on u->v does cap[u][v] -= f and cap[v][u] += f,
 * so the backward edge gives the right to undo flow.
 */
public class Demo {
    public static void main(String[] args) {
        String names = "sabt";
        int n = 4, s = 0, t = 3;
        int[][] cap = new int[n][n];
        int[][] orig = new int[n][n];
        int[][] edges = {{0, 1, 5}, {0, 2, 3}, {1, 2, 2}, {1, 3, 3}, {2, 3, 4}};
        for (int[] e : edges) {
            cap[e[0]][e[1]] = e[2];
            orig[e[0]][e[1]] = e[2];
        }

        int flow = 0;
        while (true) {
            // BFS in the residual graph looking for a path s -> t
            int[] pred = new int[n];
            Arrays.fill(pred, -1);
            pred[s] = s;
            Deque<Integer> q = new LinkedList<>();
            q.add(s);
            while (!q.isEmpty() && pred[t] == -1) {
                int u = q.remove();
                for (int v = 0; v < n; v++)
                    if (pred[v] == -1 && cap[u][v] > 0) {
                        pred[v] = u;
                        q.add(v);
                    }
            }
            if (pred[t] == -1)
                break;  // no augmenting path: the flow is maximum

            int bottleneck = Integer.MAX_VALUE;  // smallest residual capacity along the path
            for (int v = t; v != s; v = pred[v])
                bottleneck = Math.min(bottleneck, cap[pred[v]][v]);
            StringBuilder path = new StringBuilder();
            for (int v = t; v != s; v = pred[v])
                path.insert(0, " -> " + names.charAt(v));
            System.out.println("augmenting path: s" + path + "   bottleneck = " + bottleneck);
            for (int v = t; v != s; v = pred[v]) {
                cap[pred[v]][v] -= bottleneck;
                cap[v][pred[v]] += bottleneck;
            }
            flow += bottleneck;
            System.out.println("   flow value is now " + flow);
        }
        System.out.println("maximum flow = " + flow);
        for (int[] e : edges)
            System.out.println("edge " + names.charAt(e[0]) + "->" + names.charAt(e[1]) + ": flow " + (orig[e[0]][e[1]] - cap[e[0]][e[1]]) + " / capacity " + e[2]);

        // Max-flow min-cut: the vertices still reachable from s in the final residual graph form side S of a minimum cut.
        boolean[] reach = new boolean[n];
        Deque<Integer> q = new LinkedList<>();
        q.add(s);
        reach[s] = true;
        while (!q.isEmpty()) {
            int u = q.remove();
            for (int v = 0; v < n; v++)
                if (!reach[v] && cap[u][v] > 0) {
                    reach[v] = true;
                    q.add(v);
                }
        }
        int cut = 0;
        for (int[] e : edges)
            if (reach[e[0]] && !reach[e[1]])
                cut += e[2];
        System.out.println("capacity of the cut that separates the reachable vertices: " + cut + "  (equals the flow: max-flow = min-cut)");
        System.out.println("Edmonds-Karp needs at most O(V*E) augmentations, each BFS is O(E).");
    }
}
