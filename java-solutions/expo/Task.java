import java.util.*;


/**
 * DSA II exercise: Exponent from two measurements
 * Run with:  java Task.java      (JDK 11 or newer, no extra libraries needed)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    // Exponent from two measurements.  Cost: O(1)
    static int growthExponent(int t1, int t2) {
        // if time grows by 2^k when n doubles, the exponent is k = log2(t2 / t1)
        return (int) Math.round(Math.log((double) t2 / t1) / Math.log(2));
    }
    // ===== YOUR CODE ENDS HERE =====


    static Object run(Object[] a) {
        return growthExponent((int) a[0], (int) a[1]);
    }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{100, 405}, 2},
            {new Object[]{50, 100}, 1},
            {new Object[]{10, 83}, 3},
            {new Object[]{590, 5000}, 3},
            {new Object[]{173, 183}, 0},
            {new Object[]{567, 1140}, 1},
            {new Object[]{278, 564}, 1},
            {new Object[]{635, 9721}, 4},
            {new Object[]{848, 1599}, 1},
            {new Object[]{537, 4104}, 3},
            {new Object[]{640, 5289}, 3},
            {new Object[]{462, 487}, 0},
            {new Object[]{749, 3085}, 2}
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
