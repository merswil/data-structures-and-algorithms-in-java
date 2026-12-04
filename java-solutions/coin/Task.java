import java.util.*;


/**
 * DSA II exercise: Fewest coins (dynamic programming)
 * Run with:  java Task.java      (JDK 11 or newer, no extra libraries needed)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    // Fewest coins (dynamic programming).  Cost: O(sum · k)
    static int coinChange(List<Integer> coins, int sum) {
        int INF = Integer.MAX_VALUE;
        // best.get(s) = fewest coins that make the sum s
        List<Integer> best = new ArrayList<>(Collections.nCopies(sum + 1, INF));
        // the sum 0 needs no coins
        best.set(0, 0);
        for (int s = 1; s <= sum; s++) {
            for (int c : coins) {
                // use coin c on top of the best way to make s - c
                if (c <= s && best.get(s - c) != INF && best.get(s - c) + 1 < best.get(s)) {
                    best.set(s, best.get(s - c) + 1);
                }
            }
        }
        if (best.get(sum) == INF) {
            return -1;  // the sum cannot be made
        }
        return best.get(sum);
    }
    // ===== YOUR CODE ENDS HERE =====


    static Object run(Object[] a) {
        return coinChange((List<Integer>) a[0], (int) a[1]);
    }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{Arrays.<Integer>asList(1, 3, 4), 6}, 2},
            {new Object[]{Arrays.<Integer>asList(2), 3}, -1},
            {new Object[]{Arrays.<Integer>asList(5), 0}, 0},
            {new Object[]{Arrays.<Integer>asList(1, 5, 10, 25), 63}, 6},
            {new Object[]{Arrays.<Integer>asList(9, 6, 5, 1), 11}, 2},
            {new Object[]{Arrays.<Integer>asList(9, 8, 8, 5), 37}, 5},
            {new Object[]{Arrays.<Integer>asList(4, 5, 5), 13}, 3},
            {new Object[]{Arrays.<Integer>asList(3, 9), 32}, -1},
            {new Object[]{Arrays.<Integer>asList(7), 39}, -1},
            {new Object[]{Arrays.<Integer>asList(5, 9, 7, 3), 4}, -1},
            {new Object[]{Arrays.<Integer>asList(7), 26}, -1},
            {new Object[]{Arrays.<Integer>asList(2, 7), 30}, 5},
            {new Object[]{Arrays.<Integer>asList(7, 9, 7), 23}, 3},
            {new Object[]{Arrays.<Integer>asList(1, 7, 13), 500}, 44}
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
