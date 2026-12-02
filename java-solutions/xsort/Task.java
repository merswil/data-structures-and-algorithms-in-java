import java.util.*;


/**
 * DSA II exercise: I/O cost of external merge sort
 * Run with:  java Task.java      (JDK 11 or newer, no extra libraries needed)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    // I/O cost of external merge sort.  Cost: Θ(1) to compute; the sort itself costs Θ((N/B) log_(M/B) (N/B)) transfers
    static int externalSortIO(int N, int M) {
        // pass 0 makes sorted runs of M blocks
        int runs = (N + M - 1) / M;
        int passes = 0;
        // each merge pass merges M - 1 runs into one
        while (runs > 1) {
            runs = (runs + (M - 1) - 1) / (M - 1);
            passes++;
        }
        // every pass reads and writes all N blocks
        return 2 * N * (1 + passes);
    }
    // ===== YOUR CODE ENDS HERE =====


    static Object run(Object[] a) {
        return externalSortIO((int) a[0], (int) a[1]);
    }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{100, 10}, 600},
            {new Object[]{10, 10}, 20},
            {new Object[]{1000, 3}, 20000},
            {new Object[]{185, 19}, 740},
            {new Object[]{600, 5}, 6000},
            {new Object[]{499, 11}, 2994},
            {new Object[]{331, 4}, 3972},
            {new Object[]{461, 17}, 2766},
            {new Object[]{456, 16}, 2736},
            {new Object[]{47, 13}, 188},
            {new Object[]{374, 8}, 2244},
            {new Object[]{403, 5}, 4030}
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
