import java.util.*;


/**
 * DSA II exercise: How many calls does naive Fibonacci make?
 * Run with:  java Task.java      (JDK 11 or newer, no extra libraries needed)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    // How many calls does naive Fibonacci make.  Cost: Θ(n) (the answer itself grows exponentially)
    static int fibCalls(int n) {
        // c[i] = number of calls fib(i) makes, itself included
        int[] c = new int[Math.max(2, n + 1)];
        c[0] = 1;
        c[1] = 1;
        for (int i = 2; i <= n; i++) {
            c[i] = 1 + c[i - 1] + c[i - 2];
        }
        return c[n];
    }
    // ===== YOUR CODE ENDS HERE =====


    static Object run(Object[] a) {
        return fibCalls((int) a[0]);
    }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{0}, 1},
            {new Object[]{1}, 1},
            {new Object[]{2}, 3},
            {new Object[]{5}, 15},
            {new Object[]{10}, 177},
            {new Object[]{20}, 21891},
            {new Object[]{30}, 2692537}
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
