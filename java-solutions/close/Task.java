import java.util.*;

/**
 * DSA II exercise: The "close circle" (past exam, 10 p)
 * Run with:  java Task.java      (JDK 11 or newer, no extra libraries needed)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    static int[] closeCircle(int n, int[][] edges, int v, int z) {
        int INF = Integer.MAX_VALUE;
        int[] dist = new int[n];
        Arrays.fill(dist, INF);
        boolean[] done = new boolean[n];
        dist[v] = 0;
        for (int round = 0; round < n; round++) {
            int u = -1;
            for (int x = 0; x < n; x++)
                if (!done[x] && dist[x] < INF && (u == -1 || dist[x] < dist[u])) u = x;
            if (u == -1 || dist[u] > z) break;   // nothing more within distance z
            done[u] = true;
            for (int[] e : edges)
                if (e[0] == u && dist[u] + e[2] < dist[e[1]]) dist[e[1]] = dist[u] + e[2];
        }
        ArrayList<Integer> list = new ArrayList<>();
        for (int x = 0; x < n; x++) if (dist[x] <= z) list.add(x);
        int[] result = new int[list.size()];
        for (int i = 0; i < result.length; i++) result[i] = list.get(i);
        return result;
    }
    // ===== YOUR CODE ENDS HERE =====

    static Object run(Object[] a) { return closeCircle((int) a[0], (int[][]) a[1], (int) a[2], (int) a[3]); }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{4, new int[][]{{0, 1, 2}, {1, 2, 2}, {0, 3, 9}}, 0, 4}, new int[]{0, 1, 2}},
            {new Object[]{3, new int[0][], 1, 0}, new int[]{1}},
            {new Object[]{3, new int[][]{{0, 1, 0}, {1, 2, 0}}, 0, 0}, new int[]{0, 1, 2}},
            {new Object[]{9, new int[][]{{6, 3, 3}, {5, 0, 5}, {6, 0, 4}, {1, 8, 0}}, 0, 2}, new int[]{0}},
            {new Object[]{3, new int[][]{{1, 0, 3}, {2, 1, 5}, {0, 1, 5}, {1, 2, 4}, {2, 0, 4}}, 2, 7}, new int[]{0, 1, 2}},
            {new Object[]{3, new int[][]{{2, 0, 3}, {1, 0, 1}, {0, 2, 1}}, 1, 10}, new int[]{0, 1, 2}},
            {new Object[]{8, new int[][]{{7, 1, 1}, {5, 7, 2}, {2, 7, 1}, {3, 0, 5}, {2, 5, 6}, {6, 5, 5}, {0, 7, 6}, {3, 5, 2}, {7, 6, 3}}, 3, 3}, new int[]{3, 5}},
            {new Object[]{6, new int[][]{{3, 4, 5}, {1, 2, 5}, {1, 0, 5}, {1, 4, 6}, {5, 2, 4}, {4, 1, 6}}, 2, 6}, new int[]{2}},
            {new Object[]{2, new int[][]{{1, 0, 5}}, 0, 6}, new int[]{0}},
            {new Object[]{4, new int[][]{{3, 0, 5}, {1, 2, 2}, {3, 2, 6}}, 1, 4}, new int[]{1, 2}},
            {new Object[]{4, new int[][]{{3, 1, 5}, {3, 0, 3}, {2, 0, 3}, {3, 2, 6}, {2, 3, 1}, {1, 0, 4}, {0, 3, 1}, {2, 1, 5}}, 2, 3}, new int[]{0, 2, 3}},
            {new Object[]{2, new int[][]{{1, 0, 1}, {0, 1, 1}}, 1, 9}, new int[]{0, 1}},
            {new Object[]{4, new int[][]{{0, 2, 5}, {0, 3, 4}, {3, 1, 4}, {3, 0, 2}, {0, 1, 3}}, 1, 8}, new int[]{1}},
            {new Object[]{7, new int[][]{{0, 6, 6}, {5, 6, 0}, {6, 4, 6}}, 0, 1}, new int[]{0}},
            {new Object[]{9, new int[][]{{4, 1, 4}, {7, 8, 6}, {0, 5, 4}, {1, 3, 1}, {8, 1, 1}, {3, 4, 0}, {2, 7, 1}}, 0, 4}, new int[]{0, 5}}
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
