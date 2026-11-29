import java.util.*;

/**
 * DSA II exercise: Kruskal: weight of a minimum spanning tree
 * Run with:  java Task.java      (JDK 11 or newer, no extra libraries needed)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    static int mstWeight(int n, int[][] edges) {
        int[] parent = new int[n];
        for (int i = 0; i < n; i++) parent[i] = i;
        int[][] sorted = edges.clone();
        Arrays.sort(sorted, (p, q) -> p[2] - q[2]);
        int total = 0, used = 0;
        for (int[] e : sorted) {
            int ra = find(parent, e[0]), rb = find(parent, e[1]);
            if (ra != rb) { parent[ra] = rb; total += e[2]; used++; }   // different components: take it
        }
        return used == n - 1 ? total : -1;
    }
    static int find(int[] parent, int x) {
        while (parent[x] != x) { parent[x] = parent[parent[x]]; x = parent[x]; }
        return x;
    }
    // ===== YOUR CODE ENDS HERE =====

    static Object run(Object[] a) { return mstWeight((int) a[0], (int[][]) a[1]); }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{4, new int[][]{{0, 1, 1}, {1, 2, 2}, {0, 2, 5}, {2, 3, 3}}}, 6},
            {new Object[]{1, new int[0][]}, 0},
            {new Object[]{3, new int[][]{{0, 1, 1}}}, -1},
            {new Object[]{6, new int[][]{{1, 4, 6}, {0, 5, 8}, {5, 2, 1}, {2, 4, 4}, {3, 2, 8}, {0, 1, 9}, {5, 1, 4}}}, 25},
            {new Object[]{7, new int[][]{{0, 1, 8}, {5, 0, 6}, {3, 6, 8}, {2, 0, 3}, {5, 3, 1}, {1, 3, 9}, {6, 1, 7}, {6, 4, 6}, {5, 2, 1}, {1, 5, 5}, {3, 2, 6}, {3, 4, 1}, {4, 2, 8}}}, 17},
            {new Object[]{7, new int[][]{{0, 6, 8}, {5, 6, 2}, {5, 1, 1}, {5, 2, 3}, {5, 0, 2}, {0, 1, 5}}}, -1},
            {new Object[]{2, new int[][]{{1, 0, 3}}}, 3},
            {new Object[]{4, new int[][]{{0, 3, 2}, {0, 2, 9}, {2, 3, 5}, {3, 1, 3}, {1, 2, 6}, {1, 0, 9}}}, 10},
            {new Object[]{3, new int[][]{{1, 0, 7}, {2, 0, 2}}}, 9},
            {new Object[]{3, new int[][]{{2, 0, 4}, {0, 1, 7}, {2, 1, 7}}}, 11},
            {new Object[]{6, new int[][]{{5, 2, 8}, {5, 1, 7}, {2, 4, 8}, {0, 4, 1}, {3, 0, 6}, {3, 2, 4}, {1, 3, 6}, {4, 1, 4}, {5, 0, 5}, {0, 1, 8}, {1, 2, 2}}}, 16},
            {new Object[]{8, new int[][]{{2, 0, 6}, {4, 3, 7}, {3, 0, 1}, {2, 3, 3}, {4, 5, 6}, {7, 0, 8}, {0, 1, 5}, {7, 4, 7}, {6, 1, 2}, {6, 0, 4}, {1, 4, 6}, {5, 3, 3}}}, 26},
            {new Object[]{6, new int[][]{{2, 1, 9}, {5, 1, 1}, {4, 2, 5}, {3, 0, 8}, {2, 5, 7}, {0, 1, 9}, {4, 5, 6}, {3, 5, 9}, {3, 2, 6}, {4, 3, 3}, {5, 0, 7}}}, 22},
            {new Object[]{6, new int[][]{{2, 4, 6}, {2, 3, 6}, {0, 2, 7}, {3, 5, 7}, {2, 5, 1}, {5, 0, 7}, {4, 5, 5}}}, -1},
            {new Object[]{6, new int[][]{{3, 4, 7}, {4, 1, 1}, {5, 4, 7}, {0, 3, 5}, {3, 1, 1}, {2, 5, 8}, {5, 0, 4}}}, 19}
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
