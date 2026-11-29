import java.util.*;

/**
 * DSA II exercise: Dijkstra: shortest distances
 * Run with:  java Task.java      (JDK 11 or newer, no extra libraries needed)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    static int[] dijkstra(int n, int[][] edges, int src) {
        int INF = Integer.MAX_VALUE;
        int[] dist = new int[n];
        Arrays.fill(dist, INF);
        boolean[] done = new boolean[n];
        dist[src] = 0;
        for (int round = 0; round < n; round++) {
            int u = -1;
            for (int v = 0; v < n; v++)
                if (!done[v] && dist[v] < INF && (u == -1 || dist[v] < dist[u])) u = v;
            if (u == -1) break;                 // the rest is unreachable
            done[u] = true;                     // dist[u] is final now
            for (int[] e : edges)
                if (e[0] == u && dist[u] + e[2] < dist[e[1]]) dist[e[1]] = dist[u] + e[2];   // relax
        }
        for (int v = 0; v < n; v++) if (dist[v] == INF) dist[v] = -1;
        return dist;
    }
    // ===== YOUR CODE ENDS HERE =====

    static Object run(Object[] a) { return dijkstra((int) a[0], (int[][]) a[1], (int) a[2]); }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{3, new int[][]{{0, 1, 4}, {0, 2, 1}, {2, 1, 2}}, 0}, new int[]{0, 3, 1}},
            {new Object[]{1, new int[0][], 0}, new int[]{0}},
            {new Object[]{4, new int[][]{{0, 1, 1}, {2, 3, 1}}, 0}, new int[]{0, 1, -1, -1}},
            {new Object[]{4, new int[][]{{3, 2, 2}, {3, 0, 2}, {0, 1, 1}, {2, 0, 1}, {1, 2, 3}}, 0}, new int[]{0, 1, 4, -1}},
            {new Object[]{7, new int[][]{{2, 0, 7}, {6, 4, 9}, {4, 5, 5}, {2, 3, 4}, {4, 3, 6}}, 3}, new int[]{-1, -1, -1, 0, -1, -1, -1}},
            {new Object[]{3, new int[][]{{1, 0, 5}, {2, 0, 4}, {2, 1, 8}, {1, 2, 4}, {0, 2, 9}, {0, 1, 5}}, 1}, new int[]{5, 0, 4}},
            {new Object[]{2, new int[][]{{0, 1, 8}, {1, 0, 8}}, 1}, new int[]{8, 0}},
            {new Object[]{8, new int[][]{{4, 2, 8}, {1, 5, 6}, {2, 6, 5}, {5, 2, 1}, {6, 5, 8}, {5, 3, 5}, {6, 0, 1}}, 4}, new int[]{14, -1, 8, 26, 0, 21, 13, -1}},
            {new Object[]{5, new int[][]{{2, 0, 8}, {0, 4, 6}, {4, 1, 2}, {3, 1, 1}, {2, 3, 7}, {1, 3, 9}}, 3}, new int[]{-1, 1, -1, 0, -1}},
            {new Object[]{6, new int[][]{{4, 1, 1}, {2, 4, 5}, {4, 0, 5}}, 5}, new int[]{-1, -1, -1, -1, -1, 0}},
            {new Object[]{7, new int[][]{{1, 2, 8}, {0, 5, 6}, {5, 6, 8}, {2, 4, 8}, {4, 3, 1}, {6, 1, 2}, {3, 6, 1}}, 2}, new int[]{-1, 12, 0, 9, 8, -1, 10}},
            {new Object[]{4, new int[][]{{2, 1, 9}, {1, 3, 9}, {3, 1, 3}, {3, 2, 6}, {2, 0, 7}, {0, 3, 5}}, 2}, new int[]{7, 9, 0, 12}},
            {new Object[]{4, new int[][]{{2, 1, 3}, {3, 2, 8}, {2, 0, 7}, {1, 0, 2}, {0, 3, 7}, {2, 3, 2}}, 1}, new int[]{2, 0, 17, 9}},
            {new Object[]{2, new int[][]{{0, 1, 7}, {1, 0, 8}}, 1}, new int[]{8, 0}},
            {new Object[]{4, new int[][]{{3, 2, 3}, {0, 2, 3}}, 3}, new int[]{-1, -1, 3, 0}}
        };
        int passed = 0;
        for (int i = 0; i < tests.length; i++) {
            Object[] input = (Object[]) tests[i][0];
            Object expected = tests[i][1];
            String problem = null;
            try {
                Object got = run(input);
                if (Arrays.deepEquals(new Object[]{expected}, new Object[]{got})) passed++;
                else problem = "expected " + show(expected) + " but got " + show(got);
            } catch (UnsupportedOperationException e) {
                System.out.println("Not implemented yet: replace the TODO in the method.");
                return;
            } catch (StackOverflowError e) {
                problem = "StackOverflowError (recursion too deep or never stops)";
            } catch (Throwable e) {
                problem = "exception " + e;
            }
            if (problem != null) System.out.println("FAIL test " + (i + 1) + ": input " + show(input) + ": " + problem);
        }
        System.out.println(passed + " / " + tests.length + " tests passed" + (passed == tests.length ? "  -> all correct!" : ""));
    }

    static String show(Object o) {
        String s = Arrays.deepToString(new Object[]{o});
        return s.substring(1, s.length() - 1);
    }
}
