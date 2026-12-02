import java.util.*;


/**
 * DSA II exercise: Number of ways to pay a sum
 * Run with:  java Task.java      (JDK 11 or newer, no extra libraries needed)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    // Number of ways to pay a sum.  Cost: Θ(n · sum)
    static int coinWays(int[] coins, int sum) {
        // ways[s] = number of ways to make the sum s
        int[] ways = new int[sum + 1];
        ways[0] = 1;
        // coins in the outer loop: each combination is counted once
        for (int c : coins) {
            for (int s = c; s <= sum; s++) {
                ways[s] += ways[s - c];
            }
        }
        return ways[sum];
    }
    // ===== YOUR CODE ENDS HERE =====


    static Object run(Object[] a) {
        return coinWays((int[]) a[0], (int) a[1]);
    }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{new int[]{1, 2, 5}, 5}, 4},
            {new Object[]{new int[]{2}, 3}, 0},
            {new Object[]{new int[]{3, 1}, 0}, 1},
            {new Object[]{new int[]{2, 1, 5}, 22}, 34},
            {new Object[]{new int[]{9, 5, 2, 3}, 4}, 1},
            {new Object[]{new int[]{6, 8}, 1}, 0},
            {new Object[]{new int[]{8, 9}, 17}, 1},
            {new Object[]{new int[]{5, 1, 2, 3}, 6}, 8},
            {new Object[]{new int[]{8, 5}, 30}, 1},
            {new Object[]{new int[]{8, 7}, 16}, 1},
            {new Object[]{new int[]{4, 3, 1}, 8}, 6},
            {new Object[]{new int[]{1, 3, 8}, 18}, 12},
            {new Object[]{new int[]{1, 3, 5}, 12}, 9}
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
