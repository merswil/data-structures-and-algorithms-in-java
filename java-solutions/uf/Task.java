import java.util.*;


/**
 * DSA II exercise: Union–find: components after unions
 * Run with:  java Task.java      (JDK 11 or newer, no extra libraries needed)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    // Union–find: components after unions.  Cost: almost Θ(E) (near-constant per operation)
    static int unionFind(int n, int[][] pairs) {
        int[] parent = new int[n];
        for (int i = 0; i < n; i++) {
            parent[i] = i;
        }
        // every vertex starts alone
        int groups = n;
        for (int[] p : pairs) {
            int ra = find(parent, p[0]);
            int rb = find(parent, p[1]);
            // different groups: merge them
            if (ra != rb) {
                parent[ra] = rb;
                groups--;
            }
        }
        return groups;
    }
    static int find(int[] parent, int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }
    // ===== YOUR CODE ENDS HERE =====


    static Object run(Object[] a) {
        return unionFind((int) a[0], (int[][]) a[1]);
    }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{5, new int[][]{{0, 1}, {1, 2}, {3, 4}, {0, 2}}}, 2},
            {new Object[]{1, new int[0][]}, 1},
            {new Object[]{6, new int[][]{{2, 2}, {2, 3}, {3, 2}, {0, 4}}}, 4},
            {new Object[]{7, new int[][]{{5, 6}, {3, 2}, {5, 3}, {1, 5}, {2, 3}, {6, 6}, {1, 6}, {6, 6}, {2, 4}, {6, 0}, {1, 2}}}, 1},
            {new Object[]{8, new int[][]{{0, 2}, {5, 0}, {2, 5}, {5, 0}, {6, 6}, {1, 5}, {4, 1}, {5, 2}}}, 4},
            {new Object[]{8, new int[][]{{5, 4}, {4, 1}, {6, 2}, {5, 2}, {1, 7}}}, 3},
            {new Object[]{10, new int[0][]}, 10},
            {new Object[]{4, new int[][]{{0, 3}, {0, 1}, {2, 3}, {2, 3}, {3, 0}, {2, 0}, {1, 2}, {3, 2}, {1, 1}, {3, 2}, {0, 3}}}, 1},
            {new Object[]{3, new int[][]{{2, 2}, {1, 1}, {1, 2}, {1, 0}}}, 1},
            {new Object[]{2, new int[][]{{1, 1}}}, 2},
            {new Object[]{9, new int[][]{{7, 7}}}, 9},
            {new Object[]{7, new int[][]{{5, 1}, {2, 2}, {1, 4}}}, 5},
            {new Object[]{7, new int[][]{{2, 2}, {2, 5}}}, 6}
        };
        int passed = 0;
        for (int i = 0; i < tests.length; i++) {
            Object[] input = (Object[]) tests[i][0];
            Object expected = tests[i][1];
            String problem = null;
            try {
                Object got = run(input);
                if (Arrays.deepEquals(new Object[]{expected}, new Object[]{got})) {
                    passed++;
                } else {
                    problem = "expected " + show(expected) + " but got " + show(got);
                }
            } catch (UnsupportedOperationException e) {
                System.out.println("Not implemented yet: replace the TODO in the method.");
                return;
            } catch (StackOverflowError e) {
                problem = "StackOverflowError (recursion too deep or never stops)";
            } catch (Throwable e) {
                problem = "exception " + e;
            }
            if (problem != null) {
                System.out.println("FAIL test " + (i + 1) + ": input " + show(input) + ": " + problem);
            }
        }
        System.out.println(passed + " / " + tests.length + " tests passed" + (passed == tests.length ? "  -> all correct!" : ""));
    }

    static String show(Object o) {
        String s = Arrays.deepToString(new Object[]{o});
        return s.substring(1, s.length() - 1);
    }
}
