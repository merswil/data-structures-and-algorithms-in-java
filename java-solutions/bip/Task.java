import java.util.*;

/**
 * DSA II exercise: Is the graph bipartite?
 * Run with:  java Task.java      (JDK 11 or newer, no extra libraries needed)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    static boolean isBipartite(int[][] adj) {
        int[] side = new int[adj.length];
        Arrays.fill(side, -1);
        for (int s = 0; s < adj.length; s++) {
            if (side[s] != -1) continue;
            side[s] = 0;
            ArrayDeque<Integer> queue = new ArrayDeque<>();
            queue.add(s);
            while (!queue.isEmpty()) {
                int v = queue.remove();
                for (int w : adj[v]) {
                    if (side[w] == -1) { side[w] = 1 - side[v]; queue.add(w); }
                    else if (side[w] == side[v]) return false;   // odd cycle
                }
            }
        }
        return true;
    }
    // ===== YOUR CODE ENDS HERE =====

    static Object run(Object[] a) { return isBipartite((int[][]) a[0]); }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{new int[][]{{1}, {0, 2}, {1}}}, true},
            {new Object[]{new int[][]{{1, 2}, {0, 2}, {0, 1}}}, false},
            {new Object[]{new int[][]{{1, 3}, {0, 2}, {1, 3}, {0, 2}}}, true},
            {new Object[]{new int[][]{{}, {2}, {1}, {}}}, true},
            {new Object[]{new int[][]{{6}, {3}, {3, 4}, {1, 2, 4, 6}, {2, 3}, {6}, {0, 3, 5}}}, false},
            {new Object[]{new int[][]{{1, 5, 7}, {0, 3, 5, 6, 7}, {}, {1, 4}, {3, 6, 7}, {0, 1, 6}, {1, 4, 5}, {0, 1, 4}}}, false},
            {new Object[]{new int[][]{{}, {2, 3}, {1, 3}, {1, 2}, {6}, {}, {4}}}, false},
            {new Object[]{new int[][]{{4}, {}, {4}, {}, {0, 2}}}, true},
            {new Object[]{new int[][]{{2}, {}, {0}, {}}}, true},
            {new Object[]{new int[][]{{2}, {3}, {0}, {1}}}, true},
            {new Object[]{new int[][]{{1, 3}, {0, 2}, {1}, {0}}}, true},
            {new Object[]{new int[][]{{2}, {}, {0}}}, true},
            {new Object[]{new int[][]{{1, 3, 7}, {0}, {3}, {0, 2}, {5, 7}, {4, 6}, {5}, {0, 4}}}, true},
            {new Object[]{new int[][]{{}, {}, {3}, {2}}}, true},
            {new Object[]{new int[][]{{3}, {2, 4, 8}, {1, 5, 7}, {0, 4, 8}, {1, 3, 5, 7}, {2, 4}, {7}, {2, 4, 6}, {1, 3}}}, true},
            {new Object[]{new int[][]{{}, {}, {5}, {}, {5}, {2, 4}}}, true},
            {new Object[]{new int[][]{{7}, {2}, {1}, {4}, {3}, {}, {}, {0}}}, true}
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
