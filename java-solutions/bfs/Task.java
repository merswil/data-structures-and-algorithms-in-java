import java.util.*;

/**
 * DSA II exercise: BFS distances
 * Run with:  java Task.java      (JDK 11 or newer, no extra libraries needed)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    static int[] bfsDistances(int[][] adj, int start) {
        int[] dist = new int[adj.length];
        Arrays.fill(dist, -1);
        dist[start] = 0;
        ArrayDeque<Integer> queue = new ArrayDeque<>();
        queue.add(start);
        while (!queue.isEmpty()) {
            int v = queue.remove();
            for (int w : adj[v]) if (dist[w] == -1) { dist[w] = dist[v] + 1; queue.add(w); }
        }
        return dist;
    }
    // ===== YOUR CODE ENDS HERE =====

    static Object run(Object[] a) { return bfsDistances((int[][]) a[0], (int) a[1]); }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{new int[][]{{1, 2}, {3}, {3}, {}, {}}, 0}, new int[]{0, 1, 1, 2, -1}},
            {new Object[]{new int[][]{{1}, {2}, {0}}, 1}, new int[]{2, 0, 1}},
            {new Object[]{new int[][]{{}}, 0}, new int[]{0}},
            {new Object[]{new int[][]{{3}, {0}, {}, {1, 2}}, 3}, new int[]{2, 1, 1, 0}},
            {new Object[]{new int[][]{{}, {0}, {1}, {0, 2}}, 1}, new int[]{1, 0, -1, -1}},
            {new Object[]{new int[][]{{4, 5}, {4}, {0}, {0}, {6}, {0, 4}, {1, 2}}, 1}, new int[]{4, 0, 3, -1, 1, 5, 2}},
            {new Object[]{new int[][]{{1, 4}, {}, {4}, {1}, {0, 1, 2}}, 4}, new int[]{1, 1, 1, -1, 0}},
            {new Object[]{new int[][]{{}, {0}, {}}, 1}, new int[]{1, 0, -1}},
            {new Object[]{new int[][]{{}, {2}, {1, 3}, {}, {}, {1, 3}}, 1}, new int[]{-1, 0, 1, 2, -1, -1}},
            {new Object[]{new int[][]{{}, {}}, 0}, new int[]{0, -1}},
            {new Object[]{new int[][]{{1}, {2, 5}, {3, 5}, {}, {5}, {1, 3, 4}}, 0}, new int[]{0, 1, 2, 3, 3, 2}},
            {new Object[]{new int[][]{{}, {}}, 0}, new int[]{0, -1}},
            {new Object[]{new int[][]{{4}, {}, {3}, {}, {}, {}}, 4}, new int[]{-1, -1, -1, -1, 0, -1}},
            {new Object[]{new int[][]{{}, {}, {0, 1}}, 0}, new int[]{0, -1, -1}},
            {new Object[]{new int[][]{{1, 4}, {}, {4}, {1, 2}, {}, {0, 1, 4}}, 3}, new int[]{-1, 1, 1, 0, 2, -1}}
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
