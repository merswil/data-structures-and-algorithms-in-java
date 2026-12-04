import java.util.*;


/**
 * DSA II exercise: DP from the exam: f(n) = 1 + min{ f(n−1), f(n/2), f(n/3) }
 * Run with:  java Task.java      (JDK 11 or newer, no extra libraries needed)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    // DP from the exam: f(n) = 1 + min{ f(n−1), f(n/2), f(n/3) }.  Cost: O(n)
    static int stepsToOne(int n) {
        // f.get(i) = fewest steps from i to 1
        List<Integer> f = new ArrayList<>(Collections.nCopies(n + 1, 0));
        for (int i = 2; i <= n; i++) {
            int best = f.get(i - 1);
            if (i % 2 == 0) {
                best = Math.min(best, f.get(i / 2));
            }
            if (i % 3 == 0) {
                best = Math.min(best, f.get(i / 3));
            }
            f.set(i, 1 + best);
        }
        return f.get(n);
    }
    // ===== YOUR CODE ENDS HERE =====


    static Object run(Object[] a) {
        return stepsToOne((int) a[0]);
    }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{1}, 0},
            {new Object[]{2}, 1},
            {new Object[]{3}, 1},
            {new Object[]{4}, 2},
            {new Object[]{5}, 3},
            {new Object[]{6}, 2},
            {new Object[]{7}, 3},
            {new Object[]{8}, 3},
            {new Object[]{9}, 2},
            {new Object[]{10}, 3},
            {new Object[]{11}, 4},
            {new Object[]{12}, 3},
            {new Object[]{27}, 3},
            {new Object[]{100}, 7},
            {new Object[]{997}, 10},
            {new Object[]{5000}, 13}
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
