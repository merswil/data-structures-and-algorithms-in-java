import java.util.*;

/**
 * DSA II exercise: Count reachable vertices (DFS)
 * Run with:  java Task.java      (JDK 11 or newer, no extra libraries needed)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    static int reachableCount(int[][] adj, int start) {
        boolean[] seen = new boolean[adj.length];
        return dfs(adj, start, seen);
    }
    static int dfs(int[][] adj, int v, boolean[] seen) {
        seen[v] = true;                 // mark first: this is what stops cycles
        int count = 1;
        for (int w : adj[v]) if (!seen[w]) count += dfs(adj, w, seen);
        return count;
    }
    // ===== YOUR CODE ENDS HERE =====

    static Object run(Object[] a) { return reachableCount((int[][]) a[0], (int) a[1]); }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{new int[][]{{1, 2}, {3}, {3}, {}, {}}, 0}, 4},
            {new Object[]{new int[][]{{1}, {2}, {0}, {}}, 0}, 3},
            {new Object[]{new int[][]{{}}, 0}, 1},
            {new Object[]{new int[][]{{0}}, 0}, 1},
            {new Object[]{new int[][]{{5}, {2}, {0, 5}, {0}, {0, 3}, {2}}, 1}, 4},
            {new Object[]{new int[][]{{}, {0}}, 0}, 1},
            {new Object[]{new int[][]{{}, {0}, {3, 4}, {0, 4}, {}, {}}, 3}, 3},
            {new Object[]{new int[][]{{5}, {5}, {0, 4, 5, 6}, {}, {1, 2}, {0}, {}, {0, 1, 3}}, 4}, 6},
            {new Object[]{new int[][]{{2, 3, 4, 5, 7}, {4}, {}, {4}, {1, 3, 5}, {4}, {}, {4}}, 0}, 7},
            {new Object[]{new int[][]{{}, {5}, {3}, {}, {5, 6}, {0, 2}, {3, 5}}, 3}, 1},
            {new Object[]{new int[][]{{1}, {}, {0}}, 0}, 2},
            {new Object[]{new int[][]{{2, 3}, {4, 6}, {4}, {1, 5}, {}, {}, {2}}, 2}, 2},
            {new Object[]{new int[][]{{2}, {0}, {}}, 0}, 2},
            {new Object[]{new int[][]{{5, 6, 7}, {2, 3, 4, 5}, {1, 4, 7}, {0}, {2, 5, 8}, {7}, {2, 3, 7, 8}, {0, 1, 3, 8}, {5}}, 2}, 9},
            {new Object[]{new int[][]{{1, 3, 5}, {5}, {1, 4, 8}, {0, 5}, {2}, {0, 1, 7}, {7}, {6, 8}, {2, 3, 5}}, 4}, 9},
            {new Object[]{new int[][]{{1, 2, 6, 8}, {2}, {0, 7}, {1, 8}, {1, 2}, {6}, {1, 7}, {4, 5}, {1}}, 7}, 8}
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
