import java.util.*;


/**
 * DSA II exercise: Comparisons of binary search
 * Run with:  java Task.java      (JDK 11 or newer, no extra libraries needed)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    // Comparisons of binary search.  Cost: O(log n)
    static int binarySearchCost(List<Integer> arr, int key) {
        int lo = 0;
        int hi = arr.size() - 1;
        int rounds = 0;
        while (lo <= hi) {
            rounds++;
            // look at the middle; each round halves the range
            int mid = (lo + hi) / 2;
            if (arr.get(mid) == key) {
                return rounds;
            }
            if (arr.get(mid) < key) {
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        return rounds;
    }
    // ===== YOUR CODE ENDS HERE =====


    static Object run(Object[] a) {
        return binarySearchCost((List<Integer>) a[0], (int) a[1]);
    }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{Arrays.<Integer>asList(1, 3, 5, 7, 9, 11, 13), 13}, 3},
            {new Object[]{Arrays.<Integer>asList(1, 3, 5, 7, 9, 11, 13), 4}, 3},
            {new Object[]{new ArrayList<Integer>(), 5}, 0},
            {new Object[]{Arrays.<Integer>asList(1, 2, 23, 40, 50, 52, 58), 40}, 1},
            {new Object[]{Arrays.<Integer>asList(11, 22, 24, 41), 53}, 3},
            {new Object[]{Arrays.<Integer>asList(4, 16, 21, 22, 27, 35, 42, 48, 50, 51, 52, 53, 55, 60), 4}, 3},
            {new Object[]{Arrays.<Integer>asList(21), 20}, 1},
            {new Object[]{Arrays.<Integer>asList(33, 54), 54}, 2},
            {new Object[]{Arrays.<Integer>asList(12, 13, 21, 25, 30, 34, 52), 13}, 2},
            {new Object[]{Arrays.<Integer>asList(2, 4, 5, 8, 13, 14, 15, 34, 41, 53, 58), 44}, 3},
            {new Object[]{Arrays.<Integer>asList(31, 36), 31}, 1},
            {new Object[]{Arrays.<Integer>asList(51, 54), 8}, 1},
            {new Object[]{Arrays.<Integer>asList(2, 10, 13, 20, 25, 26, 27, 28, 34, 44, 46, 49, 51), 49}, 3}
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
