import java.util.*;


/**
 * DSA II exercise: Largest B-tree of a given height
 * Run with:  java Task.java      (JDK 11 or newer, no extra libraries needed)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    // Largest B-tree of a given height.  Cost: O(1)
    static int btreeMaxKeys(int t, int h) {
        // a B-tree of height h with at most 2t children per node has at most (2t)^h - 1 keys
        return (int) Math.round(Math.pow(2 * t, h)) - 1;
    }
    // ===== YOUR CODE ENDS HERE =====


    static Object run(Object[] a) {
        return btreeMaxKeys((int) a[0], (int) a[1]);
    }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{2, 3}, 63},
            {new Object[]{2, 1}, 3},
            {new Object[]{100, 3}, 7999999},
            {new Object[]{3, 2}, 35},
            {new Object[]{5, 2}, 99},
            {new Object[]{3, 4}, 1295},
            {new Object[]{5, 3}, 999},
            {new Object[]{4, 2}, 63},
            {new Object[]{3, 1}, 5},
            {new Object[]{5, 1}, 9},
            {new Object[]{3, 3}, 215}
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
