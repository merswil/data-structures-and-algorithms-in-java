import java.util.*;


/**
 * DSA II exercise: 0/1 knapsack
 * Run with:  java Task.java      (JDK 11 or newer, no extra libraries needed)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    // 0/1 knapsack.  Cost: O(n · cap)
    static int knapsack(List<Integer> weights, List<Integer> values, int cap) {
        // best.get(c) = most value with capacity c
        List<Integer> best = new ArrayList<>(Collections.nCopies(cap + 1, 0));
        for (int i = 0; i < weights.size(); i++) {
            int w = weights.get(i);
            // go downwards so each item is used at most once
            for (int c = cap; c >= w; c--) {
                best.set(c, Math.max(best.get(c), best.get(c - w) + values.get(i)));
            }
        }
        return best.get(cap);
    }
    // ===== YOUR CODE ENDS HERE =====


    static Object run(Object[] a) {
        return knapsack((List<Integer>) a[0], (List<Integer>) a[1], (int) a[2]);
    }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{Arrays.<Integer>asList(1, 3, 4, 5), Arrays.<Integer>asList(1, 4, 5, 7), 7}, 9},
            {new Object[]{new ArrayList<Integer>(), new ArrayList<Integer>(), 5}, 0},
            {new Object[]{Arrays.<Integer>asList(5, 6, 7, 7, 5), Arrays.<Integer>asList(10, 8, 17, 7, 20), 9}, 20},
            {new Object[]{Arrays.<Integer>asList(7, 6), Arrays.<Integer>asList(5, 9), 16}, 14},
            {new Object[]{Arrays.<Integer>asList(3), Arrays.<Integer>asList(8), 5}, 8},
            {new Object[]{Arrays.<Integer>asList(5, 8, 5, 7), Arrays.<Integer>asList(3, 4, 19, 4), 15}, 23},
            {new Object[]{Arrays.<Integer>asList(6, 3), Arrays.<Integer>asList(2, 2), 13}, 4},
            {new Object[]{Arrays.<Integer>asList(5, 7, 5, 5, 1, 7), Arrays.<Integer>asList(15, 1, 5, 17, 9, 17), 20}, 58},
            {new Object[]{Arrays.<Integer>asList(8, 4, 6, 4, 7, 2), Arrays.<Integer>asList(18, 18, 18, 1, 12, 6), 4}, 18},
            {new Object[]{Arrays.<Integer>asList(2, 3, 3, 4, 1, 7, 5), Arrays.<Integer>asList(16, 11, 8, 10, 18, 15, 14), 9}, 53},
            {new Object[]{Arrays.<Integer>asList(3, 3, 3), Arrays.<Integer>asList(20, 18, 12), 12}, 50},
            {new Object[]{Arrays.<Integer>asList(8, 7, 8), Arrays.<Integer>asList(20, 15, 11), 1}, 0},
            {new Object[]{Arrays.<Integer>asList(2, 2, 8, 8, 3, 8), Arrays.<Integer>asList(16, 5, 1, 12, 11, 2), 6}, 27}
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
