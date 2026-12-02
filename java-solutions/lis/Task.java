import java.util.*;


/**
 * DSA II exercise: Longest increasing subsequence
 * Run with:  java Task.java      (JDK 11 or newer, no extra libraries needed)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    // Longest increasing subsequence.  Cost: Θ(n²)
    static int lisLength(int[] arr) {
        // len[i] = longest increasing subsequence that ends at arr[i]
        int[] len = new int[arr.length];
        int best = 0;
        for (int i = 0; i < arr.length; i++) {
            len[i] = 1;
            for (int j = 0; j < i; j++) {
                // arr[i] can extend a subsequence that ends at arr[j]
                if (arr[j] < arr[i]) {
                    len[i] = Math.max(len[i], len[j] + 1);
                }
            }
            best = Math.max(best, len[i]);
        }
        return best;
    }
    // ===== YOUR CODE ENDS HERE =====


    static Object run(Object[] a) {
        return lisLength((int[]) a[0]);
    }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{new int[]{10, 9, 2, 5, 3, 7, 101, 18}}, 4},
            {new Object[]{new int[]{}}, 0},
            {new Object[]{new int[]{5, 4, 3}}, 1},
            {new Object[]{new int[]{2, 16, 15, 10, 18, 23, 27, 29, 15, 30, 11, 23}}, 7},
            {new Object[]{new int[]{20, 17, 10, 27, 13, 22, 16, 13, 5}}, 3},
            {new Object[]{new int[]{14, 24, 7, 20, 21, 5, 29}}, 4},
            {new Object[]{new int[]{24, 8, 26, 4, 20, 21}}, 3},
            {new Object[]{new int[]{28, 13, 1}}, 1},
            {new Object[]{new int[]{1, 8, 22, 9, 3, 20, 7, 24, 18, 7, 28, 7}}, 6},
            {new Object[]{new int[]{13, 16, 7, 5, 8, 27, 24, 19, 30}}, 4},
            {new Object[]{new int[]{16, 5, 21, 21, 26}}, 3},
            {new Object[]{new int[]{5}}, 1},
            {new Object[]{new int[]{8, 23, 8, 19, 17}}, 2}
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
