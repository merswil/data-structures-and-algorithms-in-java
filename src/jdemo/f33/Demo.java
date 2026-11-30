import java.util.*;

/**
 * 3.3  Minimum spanning tree (MST): Kruskal, Prim and the cut property on one graph.
 * Vertices a..f = 0..5. Group S = {a, b, c}, the rest is {d, e, f}.
 */
public class Demo {
    static final String NAMES = "abcdef";
    static int[] parent = new int[6];

    /**
     * union-find: find(x) returns the representative of the component of x.
     */
    static int find(int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }

    public static void main(String[] args) {
        int n = 6;
        int[][] edges = {{0, 1, 2}, {0, 2, 5}, {1, 2, 3}, {3, 4, 6}, {4, 5, 2}, {3, 5, 8}, {1, 3, 7}, {2, 4, 4}, {2, 3, 9}};

        // ---- Kruskal: sort the edges, take an edge if its ends are in DIFFERENT components ----
        int[][] sorted = edges.clone();
        Arrays.sort(sorted, (x, y) -> x[2] - y[2]);
        for (int i = 0; i < n; i++)
            parent[i] = i;
        int total = 0;
        System.out.println("Kruskal:");
        for (int[] e : sorted) {
            int ra = find(e[0]), rb = find(e[1]);
            if (ra != rb) {
                parent[ra] = rb;
                total += e[2];
                System.out.println("  take   " + NAMES.charAt(e[0]) + "-" + NAMES.charAt(e[1]) + " (" + e[2] + ")");
            } else
                System.out.println("  reject " + NAMES.charAt(e[0]) + "-" + NAMES.charAt(e[1]) + " (" + e[2] + ")  both ends already connected: it would close a cycle");
        }
        System.out.println("  total weight = " + total);

        // ---- Prim: grow ONE tree from vertex 0, always add the cheapest edge leaving the tree ----
        boolean[] in = new boolean[n];
        in[0] = true;
        int primTotal = 0;
        System.out.println("Prim from a:");
        for (int step = 1; step < n; step++) {
            int[] best = null;
            for (int[] e : edges)
                if (in[e[0]] != in[e[1]] && (best == null || e[2] < best[2]))
                    best = e;  // edge crosses tree / outside
            in[in[best[0]] ? best[1] : best[0]] = true;
            primTotal += best[2];
            System.out.println("  add    " + NAMES.charAt(best[0]) + "-" + NAMES.charAt(best[1]) + " (" + best[2] + ")");
        }
        System.out.println("  total weight = " + primTotal);

        // ---- Cut property: the cheapest edge between S = {a,b,c} and the rest belongs to an MST ----
        int[] light = null;
        for (int[] e : edges)
            if ((e[0] <= 2) != (e[1] <= 2) && (light == null || e[2] < light[2]))
                light = e;
        System.out.println("cheapest edge crossing the cut S = {a,b,c}: " + NAMES.charAt(light[0]) + "-" + NAMES.charAt(light[1]) + " (" + light[2] + ")  <- it is in the MST above");
        System.out.println("Kruskal: sorting dominates, O(E log V). Prim with a heap: O(E log V); with an array and a matrix: O(V^2).");
    }
}
