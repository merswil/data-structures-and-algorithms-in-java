import java.util.*;


/**
 * DSA II exercise: Total work from the level sums
 * Run with:  java Task.java      (JDK 11 or newer, no extra libraries needed)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    // Total work from the level sums.  Cost: Θ(h)
    static int treeTotal(int a, int b, int h) {
        // n = b^h
        double n = Math.pow(b, h);
        double total = 0;
        for (int i = 0; i < h; i++) {
            total += Math.pow(a, i) * (n / Math.pow(b, i));
        }
        return (int) Math.round(total + Math.pow(a, h));
    }
    // ===== YOUR CODE ENDS HERE =====


    static Object run(Object[] a) {
        return treeTotal((int) a[0], (int) a[1], (int) a[2]);
    }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{2, 2, 3}, 32},
            {new Object[]{1, 2, 4}, 31},
            {new Object[]{4, 2, 3}, 120},
            {new Object[]{2, 3, 1}, 5},
            {new Object[]{3, 2, 1}, 5},
            {new Object[]{3, 2, 2}, 19},
            {new Object[]{2, 2, 3}, 32},
            {new Object[]{1, 3, 5}, 364},
            {new Object[]{1, 2, 1}, 3},
            {new Object[]{1, 2, 3}, 15},
            {new Object[]{1, 3, 2}, 13},
            {new Object[]{3, 2, 1}, 5}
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
