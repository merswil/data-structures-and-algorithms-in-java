import java.util.*;


/**
 * DSA II exercise: DP from the exam: f(n,k) = f(n−k,k) + f(n,k+1)
 * Run with:  java Task.java      (JDK 11 or newer, no extra libraries needed)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    // DP from the exam: f(n,k) = f(n−k,k) + f(n,k+1).  Cost: Θ(n²) time and space (Θ(n) space is possible)
    static int countPartitions(int n) {
        // f[m][k] = number of ways to write m as a sum of parts that are all at least k
        int[][] f = new int[n + 1][n + 2];
        for (int k = n; k >= 1; k--) {
            for (int m = 1; m <= n; m++) {
                // no part can be that large
                if (k > m) {
                    f[m][k] = 0;
                // just the single part m
                } else if (k == m) {
                    f[m][k] = 1;
                } else {
                    // use a part k (then parts of at least k again) or do not use k (parts of at least k + 1)
                    f[m][k] = f[m - k][k] + f[m][k + 1];
                }
            }
        }
        return f[n][1];
    }
    // ===== YOUR CODE ENDS HERE =====


    static Object run(Object[] a) {
        return countPartitions((int) a[0]);
    }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{1}, 1},
            {new Object[]{2}, 2},
            {new Object[]{3}, 3},
            {new Object[]{4}, 5},
            {new Object[]{5}, 7},
            {new Object[]{6}, 11},
            {new Object[]{7}, 15},
            {new Object[]{8}, 22},
            {new Object[]{9}, 30},
            {new Object[]{10}, 42},
            {new Object[]{20}, 627},
            {new Object[]{50}, 204226},
            {new Object[]{100}, 190569292}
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
