import java.util.*;

/**
 * 3.2  Floyd-Warshall: all-pairs shortest paths on a distance table.
 * In round k we allow vertex k as an intermediate stop:  D[i][j] = min(D[i][j], D[i][k] + D[k][j]).
 * Digraph: 0->1 (3), 1->2 (4), 0->2 (9), 2->3 (1), 3->0 (2).
 */
public class Demo {
    static final int INF = 1_000_000;  // large, but small enough that INF + INF does not overflow

    static void print(int[][] d, String title) {
        System.out.println(title);
        for (int[] row : d) {
            StringBuilder sb = new StringBuilder("   ");
            for (int x : row)
                sb.append(String.format("%4s", x >= INF ? "inf" : String.valueOf(x)));
            System.out.println(sb);
        }
    }

    public static void main(String[] args) {
        int n = 4;
        int[][] d = new int[n][n];
        for (int[] row : d)
            Arrays.fill(row, INF);
        for (int i = 0; i < n; i++)
            d[i][i] = 0;
        d[0][1] = 3;
        d[1][2] = 4;
        d[0][2] = 9;
        d[2][3] = 1;
        d[3][0] = 2;
        print(d, "initial table (direct edges only):");

        for (int k = 0; k < n; k++) {  // the order of the loops matters: k must be OUTERMOST
            for (int i = 0; i < n; i++)
                for (int j = 0; j < n; j++)
                    if (d[i][k] + d[k][j] < d[i][j]) {
                        System.out.println("  k=" + k + ": D[" + i + "][" + j + "] improves " + (d[i][j] >= INF ? "inf" : d[i][j]) + " -> " + (d[i][k] + d[k][j]) + "  (via " + k + ")");
                        d[i][j] = d[i][k] + d[k][j];
                    }
            print(d, "after round k = " + k + " (paths may use intermediate vertices 0.." + k + "):");
        }
        System.out.println("Three nested loops over k, i, j -> Θ(V^3) time. A negative number on the diagonal would reveal a negative cycle.");
    }
}
