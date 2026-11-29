import java.util.*;

/**
 * DSA II exercise: Topological order (smallest first)
 * Run with:  java Task.java      (JDK 11 or newer, no extra libraries needed)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    static int[] topoOrder(int[][] adj) {
        int n = adj.length;
        int[] indeg = new int[n];
        for (int[] row : adj) for (int w : row) indeg[w]++;
        boolean[] done = new boolean[n];
        int[] order = new int[n];
        for (int step = 0; step < n; step++) {
            int pick = -1;
            for (int v = 0; v < n; v++) if (!done[v] && indeg[v] == 0) { pick = v; break; }
            if (pick == -1) return new int[0];   // cycle
            done[pick] = true;
            order[step] = pick;
            for (int w : adj[pick]) indeg[w]--;
        }
        return order;
    }
    // ===== YOUR CODE ENDS HERE =====

    static Object run(Object[] a) { return topoOrder((int[][]) a[0]); }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{new int[][]{{1, 2}, {3}, {3}, {}}}, new int[]{0, 1, 2, 3}},
            {new Object[]{new int[][]{{1}, {0}}}, new int[]{}},
            {new Object[]{new int[][]{{}, {}, {}}}, new int[]{0, 1, 2}},
            {new Object[]{new int[][]{{2}, {2}, {3}, {}}}, new int[]{0, 1, 2, 3}},
            {new Object[]{new int[][]{{}, {}, {}, {0, 5}, {}, {0}}}, new int[]{1, 2, 3, 4, 5, 0}},
            {new Object[]{new int[][]{{2}, {}, {}, {4}, {}, {0}, {4}}}, new int[]{1, 3, 5, 0, 2, 6, 4}},
            {new Object[]{new int[][]{{}, {2, 4, 5}, {}, {0}, {}, {}}}, new int[]{1, 2, 3, 0, 4, 5}},
            {new Object[]{new int[][]{{}, {4, 7}, {0, 6, 7}, {1, 2}, {5, 7}, {8}, {0}, {}, {}}}, new int[]{3, 1, 2, 4, 5, 6, 0, 7, 8}},
            {new Object[]{new int[][]{{}, {0, 2, 3}, {0}, {}, {3}, {3}}}, new int[]{1, 2, 0, 4, 5, 3}},
            {new Object[]{new int[][]{{}, {}, {}, {}, {2}, {2}, {0, 3}}}, new int[]{1, 4, 5, 2, 6, 0, 3}},
            {new Object[]{new int[][]{{}, {2, 3}, {4}, {}, {}, {}}}, new int[]{0, 1, 2, 3, 4, 5}},
            {new Object[]{new int[][]{{}, {4}, {}, {2}, {5}, {}, {3, 5}, {4}, {0, 1, 6}}}, new int[]{7, 8, 0, 1, 4, 6, 3, 2, 5}},
            {new Object[]{new int[][]{{1, 2, 3}, {0, 3}, {}, {}, {1}}}, new int[]{}},
            {new Object[]{new int[][]{{2, 5}, {0, 3}, {3}, {}, {0}, {0, 3}}}, new int[]{}},
            {new Object[]{new int[][]{{}, {}, {1, 3}, {}}}, new int[]{0, 2, 1, 3}}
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
