import java.util.*;

/**
 * 3.5  Articulation points (vertices whose removal disconnects the graph), with num and low.
 * num[v] = order in which DFS enters v.  low[v] = smallest num reachable from the subtree of v
 * going down the DFS tree and then using at most ONE back edge.
 * Test: a non-root u is an articulation point if some DFS child w has low[w] >= num[u];
 *       the root is one only if it has at least two DFS children.
 */
public class Demo {
    static int[] num, low;
    static boolean[] ap;
    static int clock;
    static String names = "ruwx";
    static List<List<Integer>> adj;

    static void dfs(int v, int parent) {
        num[v] = low[v] = ++clock;
        int children = 0;
        for (int w : adj.get(v)) {
            if (w == parent)
                continue;  // do not use the tree edge we just came along
            if (num[w] == 0) {  // tree edge
                children++;
                dfs(w, v);
                low[v] = Math.min(low[v], low[w]);
                if (parent != -1 && low[w] >= num[v])
                    ap[v] = true;
            } else
                low[v] = Math.min(low[v], num[w]);  // back edge: jump to an already numbered vertex
        }
        if (parent == -1 && children >= 2)
            ap[v] = true;
    }

    static void run(String title, int[][] edges) {
        int n = 4;
        adj = new LinkedList<>();
        for (int i = 0; i < n; i++)
            adj.add(new LinkedList<>());
        for (int[] e : edges) {
            adj.get(e[0]).add(e[1]);
            adj.get(e[1]).add(e[0]);
        }
        num = new int[n];
        low = new int[n];
        ap = new boolean[n];
        clock = 0;
        dfs(0, -1);
        System.out.println(title);
        for (int v = 0; v < n; v++)
            System.out.println("   " + names.charAt(v) + ": num = " + num[v] + ", low = " + low[v] + (ap[v] ? "   <- articulation point" : ""));
    }

    public static void main(String[] args) {
        // chain r - u - w - x. Case 1: extra edge x-u. Case 2: extra edge x-r.
        run("Case 1: edges r-u, u-w, w-x and the back edge x-u", new int[][] {{0, 1}, {1, 2}, {2, 3}, {3, 1}});
        System.out.println("   low[w] = 2 >= num[u] = 2: w's subtree cannot reach above u, so removing u cuts it off.\n");
        run("Case 2: edges r-u, u-w, w-x and the back edge x-r", new int[][] {{0, 1}, {1, 2}, {2, 3}, {3, 0}});
        System.out.println("   low[w] = 1 < num[u] = 2: the subtree still reaches r, so u is NOT an articulation point.");
        System.out.println("Cost: one DFS, Θ(V + E).");
    }
}
