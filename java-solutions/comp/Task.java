import java.util.*;

/**
 * DSA II exercise: Count connected components
 * Run with:  java Task.java      (JDK 11 or newer, no extra libraries needed)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    static int countComponents(int[][] adj) {
        boolean[] seen = new boolean[adj.length];
        int count = 0;
        for (int v = 0; v < adj.length; v++) if (!seen[v]) { count++; visit(adj, v, seen); }
        return count;
    }
    static void visit(int[][] adj, int v, boolean[] seen) {
        seen[v] = true;
        for (int w : adj[v]) if (!seen[w]) visit(adj, w, seen);
    }
    // ===== YOUR CODE ENDS HERE =====

    static Object run(Object[] a) { return countComponents((int[][]) a[0]); }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{new int[][]{{1}, {0}, {}, {4}, {3}}}, 3},
            {new Object[]{new int[][]{{}}}, 1},
            {new Object[]{new int[][]{{1}, {0, 2}, {1}}}, 1},
            {new Object[]{new int[][]{{5}, {3}, {8}, {1, 7}, {}, {0, 7}, {}, {3, 5}, {2}, {}}}, 5},
            {new Object[]{new int[][]{{}, {}}}, 2},
            {new Object[]{new int[][]{{7}, {8}, {7, 8}, {}, {5, 8}, {4}, {}, {0, 2}, {1, 2, 4}, {}}}, 4},
            {new Object[]{new int[][]{{}, {}, {}, {4}, {3, 5}, {4}, {}, {}}}, 6},
            {new Object[]{new int[][]{{1, 5}, {0}, {3, 4, 9}, {2}, {2}, {0}, {7, 8}, {6}, {6}, {2}}}, 3},
            {new Object[]{new int[][]{{}, {4, 5, 6}, {}, {4, 5, 6}, {1, 3}, {1, 3, 6}, {1, 3, 5}}}, 3},
            {new Object[]{new int[][]{{1, 3}, {0}, {5}, {0, 5}, {}, {2, 3}, {}}}, 3},
            {new Object[]{new int[][]{{3, 6}, {}, {}, {0, 5}, {}, {3}, {0}}}, 4},
            {new Object[]{new int[][]{{}, {5, 6}, {}, {}, {6}, {1}, {1, 4}}}, 4},
            {new Object[]{new int[][]{{3}, {4, 6}, {}, {0, 4}, {1, 3, 6}, {}, {1, 4}}}, 3},
            {new Object[]{new int[][]{{}, {}, {}, {}}}, 4},
            {new Object[]{new int[][]{{4, 5}, {4}, {3}, {2, 5}, {0, 1, 5}, {0, 3, 4}, {}, {}}}, 3}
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
