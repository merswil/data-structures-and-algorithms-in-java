import java.util.*;


/**
 * DSA II exercise: Count the iterations of three loop nests
 * Run with:  java Task.java      (JDK 11 or newer, no extra libraries needed)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    // Count the iterations of three loop nests.  Cost: O(n²)
    static List<Integer> loopCounts(int n) {
        int a = 0;
        int b = 0;
        int c = 0;
        // outer loop doubles i: about log n rounds, each with n steps
        for (int i = 1; i <= n; i *= 2) {
            for (int j = 0; j < n; j++) {
                a++;
            }
        }
        // inner loop runs i times: n + n/2 + n/4 + ... is about 2n
        for (int i = n; i >= 1; i = i / 2) {
            for (int j = 1; j <= i; j++) {
                b++;
            }
        }
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                c++;
            }
        }
        return Arrays.asList(a, b, c);
    }
    // ===== YOUR CODE ENDS HERE =====


    static Object run(Object[] a) {
        return loopCounts((int) a[0]);
    }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{16}, Arrays.<Integer>asList(80, 31, 120)},
            {new Object[]{1}, Arrays.<Integer>asList(1, 1, 0)},
            {new Object[]{2}, Arrays.<Integer>asList(4, 3, 1)},
            {new Object[]{7}, Arrays.<Integer>asList(21, 11, 21)},
            {new Object[]{8}, Arrays.<Integer>asList(32, 15, 28)},
            {new Object[]{10}, Arrays.<Integer>asList(40, 18, 45)},
            {new Object[]{33}, Arrays.<Integer>asList(198, 64, 528)},
            {new Object[]{64}, Arrays.<Integer>asList(448, 127, 2016)},
            {new Object[]{100}, Arrays.<Integer>asList(700, 197, 4950)}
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
