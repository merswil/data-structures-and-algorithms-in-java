import java.util.*;


/**
 * DSA II exercise: Count inversions (divide and conquer)
 * Run with:  java Task.java      (JDK 11 or newer, no extra libraries needed)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    // Count inversions (divide and conquer).  Cost: Θ(n log n)
    static int countInversions(int[] arr) {
        return sort(arr.clone(), new int[arr.length], 0, arr.length);
    }
    // merge sort that also counts inversions
    /**
     * sorts a[lo..hi) and returns the number of inversions inside it
     */
    static int sort(int[] a, int[] tmp, int lo, int hi) {
        if (hi - lo < 2) {
            return 0;
        }
        // sort both halves
        int mid = (lo + hi) / 2;
        int inv = sort(a, tmp, lo, mid) + sort(a, tmp, mid, hi);
        int i = lo;
        int j = mid;
        int k = lo;
        while (i < mid || j < hi) {
            if (j >= hi || (i < mid && a[i] <= a[j])) {
                tmp[k] = a[i];
                k++;
                i++;
            } else {
                tmp[k] = a[j];
                k++;
                j++;
                // everything left in the left half is larger than a[j]: that many inversions
                inv += mid - i;
            }
        }
        for (k = lo; k < hi; k++) {
            a[k] = tmp[k];
        }
        return inv;
    }
    // ===== YOUR CODE ENDS HERE =====


    static Object run(Object[] a) {
        return countInversions((int[]) a[0]);
    }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{new int[]{2, 4, 1, 3, 5}}, 3},
            {new Object[]{new int[]{}}, 0},
            {new Object[]{new int[]{3, 2, 1}}, 3},
            {new Object[]{new int[]{18, 8, 7, 1, 3, 11, 19, 18, 10, 3, 6, 14}}, 32},
            {new Object[]{new int[]{2, 10, 5, 2, 9, 17, 8, 19}}, 7},
            {new Object[]{new int[]{1, 18, 17, 13, 11, 1, 20, 14, 19, 19, 10}}, 23},
            {new Object[]{new int[]{14, 12, 11, 6, 6, 10, 13, 12}}, 15},
            {new Object[]{new int[]{2, 8, 10, 9, 12, 19, 2, 20, 13, 15, 8, 15, 10}}, 25},
            {new Object[]{new int[]{8, 3, 5, 18, 7, 1, 11, 1, 1, 5, 19}}, 26},
            {new Object[]{new int[]{10, 17, 7, 14}}, 3},
            {new Object[]{new int[]{1, 7, 10, 3, 1, 18, 16, 17, 15, 18, 1, 11, 16}}, 26},
            {new Object[]{new int[]{8, 6, 11, 7, 11}}, 3},
            {new Object[]{new int[]{4, 16, 7, 19, 17, 16, 10, 12, 19, 13, 18, 7, 4}}, 39}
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
