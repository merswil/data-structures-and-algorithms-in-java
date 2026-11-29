import java.util.*;

/**
 * DSA II exercise: Maximum bipartite matching
 * Run with:  java Task.java      (JDK 11 or newer, no extra libraries needed)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    static int maxMatching(int nRight, int[][] adj) {
        int[] matchRight = new int[nRight];
        Arrays.fill(matchRight, -1);
        int size = 0;
        for (int l = 0; l < adj.length; l++)
            if (augment(adj, l, new boolean[nRight], matchRight)) size++;
        return size;
    }
    static boolean augment(int[][] adj, int l, boolean[] seen, int[] matchRight) {
        for (int r : adj[l]) {
            if (seen[r]) continue;
            seen[r] = true;
            if (matchRight[r] == -1 || augment(adj, matchRight[r], seen, matchRight)) { matchRight[r] = l; return true; }
        }
        return false;
    }
    // ===== YOUR CODE ENDS HERE =====

    static Object run(Object[] a) { return maxMatching((int) a[0], (int[][]) a[1]); }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{2, new int[][]{{0, 1}, {0}}}, 2},
            {new Object[]{1, new int[][]{{0}, {0}, {0}}}, 1},
            {new Object[]{3, new int[][]{{}, {}, {}}}, 0},
            {new Object[]{2, new int[][]{{}}}, 0},
            {new Object[]{1, new int[][]{{}, {0}, {}, {}, {}}}, 1},
            {new Object[]{6, new int[][]{{1}}}, 1},
            {new Object[]{6, new int[][]{{3, 4}, {0}, {2}, {1, 2, 3}, {2}, {2, 4, 5}}}, 5},
            {new Object[]{3, new int[][]{{0, 2}, {}, {1}, {1}, {2}}}, 3},
            {new Object[]{4, new int[][]{{3}, {0, 1, 2}, {}, {0, 1, 2, 3}, {2}}}, 4},
            {new Object[]{2, new int[][]{{}, {1}, {1}, {0}, {0, 1}, {}}}, 2},
            {new Object[]{2, new int[][]{{}, {0}, {}, {}, {0}}}, 1},
            {new Object[]{1, new int[][]{{0}, {}}}, 1},
            {new Object[]{6, new int[][]{{1, 5}}}, 1},
            {new Object[]{5, new int[][]{{0}, {2}, {3, 4}}}, 3},
            {new Object[]{1, new int[][]{{}, {}, {0}, {}, {}, {}}}, 1}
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
