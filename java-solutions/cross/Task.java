import java.util.*;


/**
 * DSA II exercise: Where does 2ⁿ overtake c·n³?
 * Run with:  java Task.java      (JDK 11 or newer, no extra libraries needed)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    // Where does 2ⁿ overtake c·n³.  Cost: O(1)
    static int firstCrossover(int c) {
        int last = 0;
        // try every n and remember the last one where 2^n is still not larger
        for (int n = 1; n <= 200; n++) {
            if (Math.pow(2, n) <= (double) c * n * n * n) {
                last = n;
            }
        }
        // the first n after that is the crossover
        return last + 1;
    }
    // ===== YOUR CODE ENDS HERE =====


    static Object run(Object[] a) {
        return firstCrossover((int) a[0]);
    }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{1}, 10},
            {new Object[]{2}, 12},
            {new Object[]{5}, 14},
            {new Object[]{10}, 16},
            {new Object[]{50}, 19},
            {new Object[]{100}, 20},
            {new Object[]{500}, 23}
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
