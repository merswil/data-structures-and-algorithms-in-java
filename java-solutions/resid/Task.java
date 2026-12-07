import java.util.*;


/**
 * DSA II exercise: Residual capacities
 * Run with:  java Task.java      (JDK 11 or newer, no extra libraries needed)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    // Residual capacities.  Cost: O(n²)
    static int[][] residualEdges(int[][] cap, int[][] flow) {
        int n = cap.length;
        List<int[]> out = new LinkedList<>();
        for (int u = 0; u < n; u++) {
            for (int v = 0; v < n; v++) {
                // forward capacity left plus the flow that can be cancelled
                int r = cap[u][v] - flow[u][v] + flow[v][u];
                // keep only edges with something left
                if (u != v && r > 0) {
                    out.add(new int[] {u, v, r});
                }
            }
        }
        return out.toArray(new int[0][]);
    }
    // ===== YOUR CODE ENDS HERE =====


    static Object run(Object[] a) {
        return residualEdges((int[][]) a[0], (int[][]) a[1]);
    }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{new int[][]{{0, 3}, {0, 0}}, new int[][]{{0, 1}, {0, 0}}}, new int[][]{{0, 1, 2}, {1, 0, 1}}},
            {new Object[]{new int[][]{{0, 0, 6}, {5, 0, 0}, {5, 1, 0}}, new int[][]{{0, 0, 1}, {3, 0, 0}, {3, 1, 0}}}, new int[][]{{0, 1, 3}, {0, 2, 8}, {1, 0, 2}, {1, 2, 1}, {2, 0, 3}}},
            {new Object[]{new int[][]{{0, 5, 0, 3}, {2, 0, 1, 3}, {0, 6, 0, 4}, {3, 5, 0, 0}}, new int[][]{{0, 3, 0, 0}, {2, 0, 0, 2}, {0, 4, 0, 4}, {0, 2, 0, 0}}}, new int[][]{{0, 1, 4}, {0, 3, 3}, {1, 0, 3}, {1, 2, 5}, {1, 3, 3}, {2, 1, 2}, {3, 0, 3}, {3, 1, 5}, {3, 2, 4}}},
            {new Object[]{new int[][]{{0, 0, 6}, {3, 0, 0}, {3, 0, 0}}, new int[][]{{0, 0, 5}, {0, 0, 0}, {0, 0, 0}}}, new int[][]{{0, 2, 1}, {1, 0, 3}, {2, 0, 8}}},
            {new Object[]{new int[][]{{0, 3, 2, 5, 3}, {0, 0, 5, 0, 5}, {0, 3, 0, 4, 0}, {0, 2, 0, 0, 0}, {4, 0, 0, 0, 0}}, new int[][]{{0, 2, 2, 2, 1}, {0, 0, 2, 0, 5}, {0, 0, 0, 0, 0}, {0, 1, 0, 0, 0}, {1, 0, 0, 0, 0}}}, new int[][]{{0, 1, 1}, {0, 3, 3}, {0, 4, 3}, {1, 0, 2}, {1, 2, 3}, {1, 3, 1}, {2, 0, 2}, {2, 1, 5}, {2, 3, 4}, {3, 0, 2}, {3, 1, 1}, {4, 0, 4}, {4, 1, 5}}},
            {new Object[]{new int[][]{{0, 0}, {1, 0}}, new int[][]{{0, 0}, {1, 0}}}, new int[][]{{0, 1, 1}}},
            {new Object[]{new int[][]{{0, 4, 5, 6}, {6, 0, 5, 4}, {0, 0, 0, 2}, {2, 2, 1, 0}}, new int[][]{{0, 4, 0, 6}, {5, 0, 1, 0}, {0, 0, 0, 2}, {2, 1, 1, 0}}}, new int[][]{{0, 1, 5}, {0, 2, 5}, {0, 3, 2}, {1, 0, 5}, {1, 2, 4}, {1, 3, 5}, {2, 1, 1}, {2, 3, 1}, {3, 0, 6}, {3, 1, 1}, {3, 2, 2}}},
            {new Object[]{new int[][]{{0, 2, 0}, {5, 0, 0}, {3, 0, 0}}, new int[][]{{0, 1, 0}, {0, 0, 0}, {0, 0, 0}}}, new int[][]{{0, 1, 1}, {1, 0, 6}, {2, 0, 3}}},
            {new Object[]{new int[][]{{0, 6}, {6, 0}}, new int[][]{{0, 3}, {4, 0}}}, new int[][]{{0, 1, 7}, {1, 0, 5}}},
            {new Object[]{new int[][]{{0, 2, 0}, {6, 0, 2}, {0, 0, 0}}, new int[][]{{0, 1, 0}, {1, 0, 2}, {0, 0, 0}}}, new int[][]{{0, 1, 2}, {1, 0, 6}, {2, 1, 2}}},
            {new Object[]{new int[][]{{0, 1, 0, 0, 6}, {0, 0, 0, 0, 0}, {6, 6, 0, 6, 0}, {6, 3, 0, 0, 2}, {0, 5, 6, 5, 0}}, new int[][]{{0, 1, 0, 0, 3}, {0, 0, 0, 0, 0}, {0, 4, 0, 1, 0}, {5, 0, 0, 0, 0}, {0, 4, 4, 1, 0}}}, new int[][]{{0, 3, 5}, {0, 4, 3}, {1, 0, 1}, {1, 2, 4}, {1, 4, 4}, {2, 0, 6}, {2, 1, 2}, {2, 3, 5}, {2, 4, 4}, {3, 0, 1}, {3, 1, 3}, {3, 2, 1}, {3, 4, 3}, {4, 0, 3}, {4, 1, 1}, {4, 2, 2}, {4, 3, 4}}}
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
