import java.util.*;


/**
 * DSA II exercise: Which level dominates?
 * Run with:  java Task.java      (JDK 11 or newer, no extra libraries needed)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    // Which level dominates.  Cost: O(1)
    static String dominantLevel(int a, int b, int k) {
        // n^k, the size of the work at the leaves
        double q = Math.pow(b, k);
        if (a < q) {
            return "root";
        }
        if (a == q) {
            return "all";
        }
        return "leaves";
    }
    // ===== YOUR CODE ENDS HERE =====


    static Object run(Object[] a) {
        return dominantLevel((int) a[0], (int) a[1], (int) a[2]);
    }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{2, 2, 1}, "all"},
            {new Object[]{4, 2, 1}, "leaves"},
            {new Object[]{1, 2, 1}, "root"},
            {new Object[]{3, 3, 1}, "all"},
            {new Object[]{1, 2, 0}, "all"},
            {new Object[]{2, 2, 2}, "root"},
            {new Object[]{5, 4, 1}, "leaves"},
            {new Object[]{4, 3, 0}, "leaves"},
            {new Object[]{9, 3, 1}, "leaves"},
            {new Object[]{4, 4, 3}, "root"},
            {new Object[]{7, 3, 0}, "leaves"},
            {new Object[]{2, 4, 1}, "root"},
            {new Object[]{9, 3, 1}, "leaves"},
            {new Object[]{9, 2, 0}, "leaves"}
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
