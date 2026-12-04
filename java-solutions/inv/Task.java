import java.util.*;


/**
 * DSA II exercise: Count inversions (divide and conquer)
 * Run with:  java Task.java      (JDK 11 or newer, no extra libraries needed)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    // Count inversions (divide and conquer).  Cost: O(n log n)
    static int countInversions(List<Integer> arr) {
        // work on a copy, so the input list stays unchanged
        return sort(new ArrayList<Integer>(arr), 0, arr.size());
    }
    // merge sort that also counts inversions:
    // sorts a[lo..hi) and returns the number of inversions inside it
    static int sort(List<Integer> a, int lo, int hi) {
        if (hi - lo < 2) {
            return 0;
        }
        // sort both halves
        int mid = (lo + hi) / 2;
        int inv = sort(a, lo, mid) + sort(a, mid, hi);
        // merge the two sorted halves into a new list
        List<Integer> merged = new ArrayList<>();
        int i = lo;
        int j = mid;
        while (i < mid || j < hi) {
            if (j >= hi || (i < mid && a.get(i) <= a.get(j))) {
                merged.add(a.get(i));
                i++;
            } else {
                merged.add(a.get(j));
                j++;
                // everything left in the left half is larger than this element: that many inversions
                inv += mid - i;
            }
        }
        for (int k = 0; k < merged.size(); k++) {
            a.set(lo + k, merged.get(k));
        }
        return inv;
    }
    // ===== YOUR CODE ENDS HERE =====


    static Object run(Object[] a) {
        return countInversions((List<Integer>) a[0]);
    }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{Arrays.<Integer>asList(2, 4, 1, 3, 5)}, 3},
            {new Object[]{new ArrayList<Integer>()}, 0},
            {new Object[]{Arrays.<Integer>asList(3, 2, 1)}, 3},
            {new Object[]{Arrays.<Integer>asList(18, 8, 7, 1, 3, 11, 19, 18, 10, 3, 6, 14)}, 32},
            {new Object[]{Arrays.<Integer>asList(2, 10, 5, 2, 9, 17, 8, 19)}, 7},
            {new Object[]{Arrays.<Integer>asList(1, 18, 17, 13, 11, 1, 20, 14, 19, 19, 10)}, 23},
            {new Object[]{Arrays.<Integer>asList(14, 12, 11, 6, 6, 10, 13, 12)}, 15},
            {new Object[]{Arrays.<Integer>asList(2, 8, 10, 9, 12, 19, 2, 20, 13, 15, 8, 15, 10)}, 25},
            {new Object[]{Arrays.<Integer>asList(8, 3, 5, 18, 7, 1, 11, 1, 1, 5, 19)}, 26},
            {new Object[]{Arrays.<Integer>asList(10, 17, 7, 14)}, 3},
            {new Object[]{Arrays.<Integer>asList(1, 7, 10, 3, 1, 18, 16, 17, 15, 18, 1, 11, 16)}, 26},
            {new Object[]{Arrays.<Integer>asList(8, 6, 11, 7, 11)}, 3},
            {new Object[]{Arrays.<Integer>asList(4, 16, 7, 19, 17, 16, 10, 12, 19, 13, 18, 7, 4)}, 39}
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
