import java.util.*;

/**
 * DSA II exercise: Articulation points
 * Run with:  java Task.java      (JDK 11 or newer, no extra libraries needed)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    static int[] articulationPoints(int[][] adj) {
        int n = adj.length;
        int[] num = new int[n], low = new int[n];
        boolean[] isAp = new boolean[n];
        int[] clock = {0};
        for (int v = 0; v < n; v++) if (num[v] == 0) dfs(adj, v, -1, num, low, isAp, clock);
        int count = 0;
        for (boolean b : isAp) if (b) count++;
        int[] result = new int[count];
        int k = 0;
        for (int v = 0; v < n; v++) if (isAp[v]) result[k++] = v;
        return result;
    }
    static void dfs(int[][] adj, int v, int parent, int[] num, int[] low, boolean[] isAp, int[] clock) {
        num[v] = low[v] = ++clock[0];
        int children = 0;
        for (int w : adj[v]) {
            if (w == parent) continue;
            if (num[w] == 0) {
                children++;
                dfs(adj, w, v, num, low, isAp, clock);
                low[v] = Math.min(low[v], low[w]);
                if (parent != -1 && low[w] >= num[v]) isAp[v] = true;
            } else low[v] = Math.min(low[v], num[w]);   // back edge
        }
        if (parent == -1 && children >= 2) isAp[v] = true;
    }
    // ===== YOUR CODE ENDS HERE =====

    static Object run(Object[] a) { return articulationPoints((int[][]) a[0]); }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{new int[][]{{1}, {0, 2}, {1}}}, new int[]{1}},
            {new Object[]{new int[][]{{1, 2}, {0, 2}, {0, 1}}}, new int[]{}},
            {new Object[]{new int[][]{{1, 2, 3}, {0}, {0}, {0}}}, new int[]{0}},
            {new Object[]{new int[][]{{}}}, new int[]{}},
            {new Object[]{new int[][]{{}, {}, {}}}, new int[]{}},
            {new Object[]{new int[][]{{1}, {0}, {3}, {2}, {}}}, new int[]{}},
            {new Object[]{new int[][]{{1, 3}, {0}, {3, 4}, {0, 2}, {2}, {}}}, new int[]{0, 2, 3}},
            {new Object[]{new int[][]{{}, {}}}, new int[]{}},
            {new Object[]{new int[][]{{3}, {}, {4}, {0, 5}, {2}, {3}}}, new int[]{3}},
            {new Object[]{new int[][]{{6}, {3}, {4, 6}, {1, 7}, {2, 6}, {6}, {0, 2, 4, 5, 8}, {3}, {6}}}, new int[]{3, 6}},
            {new Object[]{new int[][]{{}, {2, 4}, {1, 4}, {}, {1, 2}}}, new int[]{}},
            {new Object[]{new int[][]{{4}, {3, 6}, {3}, {1, 2, 7}, {0, 6}, {7}, {1, 4}, {3, 5}}}, new int[]{1, 3, 4, 6, 7}},
            {new Object[]{new int[][]{{1, 8}, {0}, {7}, {6}, {6}, {}, {3, 4}, {2}, {0}}}, new int[]{0, 6}},
            {new Object[]{new int[][]{{}, {4, 5}, {4, 5}, {4, 5, 6}, {1, 2, 3}, {1, 2, 3, 6}, {3, 5}}}, new int[]{}},
            {new Object[]{new int[][]{{}, {2, 5}, {1, 3, 5, 7}, {2, 4, 6}, {3, 7}, {1, 2, 8}, {3}, {2, 4}, {5}}}, new int[]{2, 3, 5}},
            {new Object[]{new int[][]{{}, {}, {}, {}}}, new int[]{}}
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
