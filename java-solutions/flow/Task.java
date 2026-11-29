import java.util.*;

/**
 * DSA II exercise: Maximum flow (Edmonds–Karp)
 * Run with:  java Task.java      (JDK 11 or newer, no extra libraries needed)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    static int maxFlow(int n, int[][] edges, int s, int t) {
        int[][] cap = new int[n][n];
        for (int[] e : edges) cap[e[0]][e[1]] += e[2];
        int flow = 0;
        while (true) {
            int[] prev = new int[n];
            Arrays.fill(prev, -1);
            prev[s] = s;
            ArrayDeque<Integer> queue = new ArrayDeque<>();
            queue.add(s);
            while (!queue.isEmpty() && prev[t] == -1) {
                int u = queue.remove();
                for (int v = 0; v < n; v++) if (prev[v] == -1 && cap[u][v] > 0) { prev[v] = u; queue.add(v); }
            }
            if (prev[t] == -1) return flow;              // no augmenting path: maximum
            int bottleneck = Integer.MAX_VALUE;
            for (int v = t; v != s; v = prev[v]) bottleneck = Math.min(bottleneck, cap[prev[v]][v]);
            for (int v = t; v != s; v = prev[v]) { cap[prev[v]][v] -= bottleneck; cap[v][prev[v]] += bottleneck; }
            flow += bottleneck;
        }
    }
    // ===== YOUR CODE ENDS HERE =====

    static Object run(Object[] a) { return maxFlow((int) a[0], (int[][]) a[1], (int) a[2], (int) a[3]); }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{4, new int[][]{{0, 1, 3}, {0, 2, 2}, {1, 3, 2}, {2, 3, 3}}, 0, 3}, 4},
            {new Object[]{2, new int[0][], 0, 1}, 0},
            {new Object[]{3, new int[][]{{0, 1, 5}, {1, 2, 1}}, 0, 2}, 1},
            {new Object[]{4, new int[][]{{2, 1, 1}, {3, 1, 7}, {1, 2, 9}, {1, 3, 3}, {3, 2, 5}, {0, 2, 6}, {0, 1, 1}, {2, 0, 3}}, 0, 3}, 2},
            {new Object[]{7, new int[][]{{3, 0, 1}, {3, 5, 5}, {3, 4, 3}, {5, 3, 1}, {2, 0, 8}, {1, 5, 9}, {1, 3, 2}, {6, 3, 1}, {4, 1, 7}, {0, 3, 8}, {0, 4, 9}}, 0, 6}, 0},
            {new Object[]{7, new int[][]{{3, 1, 1}, {1, 4, 6}, {1, 5, 3}, {4, 2, 9}, {4, 6, 3}, {3, 0, 7}, {4, 1, 6}, {2, 6, 4}, {0, 1, 3}, {6, 2, 4}}, 0, 6}, 3},
            {new Object[]{6, new int[][]{{4, 5, 6}, {4, 3, 4}, {3, 2, 1}, {0, 2, 6}, {4, 0, 7}, {4, 1, 3}, {2, 1, 5}, {5, 4, 2}}, 0, 5}, 0},
            {new Object[]{6, new int[][]{{4, 3, 5}, {5, 1, 4}, {0, 1, 3}, {3, 2, 4}, {4, 0, 1}, {0, 3, 4}, {1, 2, 4}, {1, 5, 4}}, 0, 5}, 3},
            {new Object[]{8, new int[][]{{6, 5, 5}, {7, 0, 9}, {5, 6, 9}, {3, 0, 8}, {5, 7, 7}, {7, 1, 5}, {7, 6, 2}, {3, 2, 3}, {3, 5, 4}, {1, 5, 3}, {5, 0, 7}, {6, 7, 2}}, 0, 7}, 0},
            {new Object[]{3, new int[][]{{1, 0, 2}, {1, 2, 3}, {2, 1, 4}, {2, 0, 4}}, 0, 2}, 0},
            {new Object[]{6, new int[][]{{5, 4, 4}, {0, 1, 8}, {3, 2, 2}, {5, 3, 4}, {4, 5, 2}, {0, 4, 5}, {2, 5, 2}, {5, 1, 8}, {1, 4, 4}}, 0, 5}, 2},
            {new Object[]{4, new int[][]{{3, 0, 9}, {2, 1, 4}, {2, 0, 1}, {1, 2, 8}, {3, 1, 9}}, 0, 3}, 0},
            {new Object[]{8, new int[][]{{5, 3, 9}, {4, 1, 9}, {1, 6, 8}, {4, 3, 2}, {6, 5, 9}, {1, 2, 6}, {2, 4, 5}, {1, 0, 1}, {0, 2, 5}, {7, 2, 3}}, 0, 7}, 0},
            {new Object[]{5, new int[][]{{2, 0, 8}, {4, 2, 4}, {1, 0, 6}, {0, 3, 6}, {0, 1, 3}, {4, 0, 3}, {3, 1, 8}}, 0, 4}, 0},
            {new Object[]{7, new int[][]{{3, 6, 6}, {6, 5, 6}, {3, 5, 2}, {5, 6, 6}, {4, 1, 2}, {3, 2, 5}, {2, 4, 4}, {2, 0, 4}, {4, 3, 4}}, 0, 6}, 0}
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
