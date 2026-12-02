import java.util.*;


/**
 * DSA II exercise: Maximum subarray sum
 * Run with:  java Task.java      (JDK 11 or newer, no extra libraries needed)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    // Maximum subarray sum.  Cost: Θ(n)
    static int maxSubarray(int[] arr) {
        // best sum of a subarray ending at the current position
        int ending = arr[0];
        int best = arr[0];
        for (int i = 1; i < arr.length; i++) {
            // extend the previous one, or start again here
            ending = Math.max(arr[i], ending + arr[i]);
            best = Math.max(best, ending);
        }
        return best;
    }
    // ===== YOUR CODE ENDS HERE =====


    static Object run(Object[] a) {
        return maxSubarray((int[]) a[0]);
    }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{new int[]{-2, 1, -3, 4, -1, 2, 1, -5, 4}}, 6},
            {new Object[]{new int[]{-3}}, -3},
            {new Object[]{new int[]{-3, -1, -2}}, -1},
            {new Object[]{new int[]{-2, -1, 3, -9}}, 3},
            {new Object[]{new int[]{6, -9}}, 6},
            {new Object[]{new int[]{7, 1, 9}}, 17},
            {new Object[]{new int[]{-2, -4, 8, 9, -4, -6, -8, -6, 8, -3}}, 17},
            {new Object[]{new int[]{-6, 8, -6, -6, 6, -6, -1, -9}}, 8},
            {new Object[]{new int[]{-1, 1, 0, -6, -6, 5, 5, -3}}, 10},
            {new Object[]{new int[]{-2, 1, 3, 9, -2, -3, 7, -8, 0, 4, -9, -2}}, 15},
            {new Object[]{new int[]{0, 5, 1, -4, 6, 5, 7, 2, -9, 2, -8, -8}}, 22},
            {new Object[]{new int[]{-6, -9}}, -6},
            {new Object[]{new int[]{8, 6, 1, -4, 5, 7, -7, 7}}, 23}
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
