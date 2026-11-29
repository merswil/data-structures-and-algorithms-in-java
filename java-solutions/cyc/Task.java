import java.util.*;

/**
 * DSA II exercise: Detect a cycle in a directed graph
 * Run with:  java Task.java      (JDK 11 or newer, no extra libraries needed)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    static boolean hasCycle(int[][] adj) {
        int[] color = new int[adj.length];   // 0 WHITE, 1 GRAY, 2 BLACK
        for (int v = 0; v < adj.length; v++)
            if (color[v] == 0 && cycleFrom(adj, v, color)) return true;
        return false;
    }
    static boolean cycleFrom(int[][] adj, int v, int[] color) {
        color[v] = 1;
        for (int w : adj[v]) {
            if (color[w] == 1) return true;   // back edge to a GRAY ancestor
            if (color[w] == 0 && cycleFrom(adj, w, color)) return true;
        }
        color[v] = 2;
        return false;
    }
    // ===== YOUR CODE ENDS HERE =====

    static Object run(Object[] a) { return hasCycle((int[][]) a[0]); }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{new int[][]{{1}, {2}, {}}}, false},
            {new Object[]{new int[][]{{1}, {2}, {0}}}, true},
            {new Object[]{new int[][]{{0}}}, true},
            {new Object[]{new int[][]{{}, {}}}, false},
            {new Object[]{new int[][]{{1, 2}, {3}, {3}, {}}}, false},
            {new Object[]{new int[][]{{}, {}}}, false},
            {new Object[]{new int[][]{{}, {}, {}, {4}, {1, 3}, {0}}}, true},
            {new Object[]{new int[][]{{}, {0}, {0, 3}, {4}, {0}, {}}}, false},
            {new Object[]{new int[][]{{}, {4, 7}, {0, 1, 3}, {7}, {1}, {2, 4, 6, 7}, {0}, {2, 4}}}, true},
            {new Object[]{new int[][]{{}, {}}}, false},
            {new Object[]{new int[][]{{}, {0}, {}, {}, {}, {1}}}, false},
            {new Object[]{new int[][]{{5}, {3, 5, 7}, {0}, {}, {0, 3}, {7}, {0}, {}}}, false},
            {new Object[]{new int[][]{{}, {0}, {}, {}, {2}}}, false},
            {new Object[]{new int[][]{{1, 2}, {}, {}}}, false},
            {new Object[]{new int[][]{{2}, {}, {1}, {1, 2, 4}, {5}, {1}, {4}, {1}}}, false},
            {new Object[]{new int[][]{{}, {0, 5}, {}, {}, {1, 5, 6}, {3, 6}, {2}}}, false},
            {new Object[]{new int[][]{{2, 4, 5}, {}, {}, {}, {5}, {}}}, false},
            {new Object[]{new int[][]{{}, {5}, {0, 4, 5}, {5}, {}, {}}}, false}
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
