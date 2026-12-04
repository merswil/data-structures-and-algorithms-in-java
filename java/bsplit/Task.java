import java.util.*;


/**
 * DSA II exercise: Count the splits during B-tree insertions
 * Run with:  java Task.java      (JDK 11 or newer, no extra libraries needed)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    static int btreeSplits(int t, List<Integer> keys) {
        // TODO: write your solution here
        throw new UnsupportedOperationException("TODO");
    }
    // ===== YOUR CODE ENDS HERE =====


    static Object run(Object[] a) {
        return btreeSplits((int) a[0], (List<Integer>) a[1]);
    }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{2, Arrays.<Integer>asList(5, 8, 11, 3, 14, 20)}, 2},
            {new Object[]{2, Arrays.<Integer>asList(1)}, 0},
            {new Object[]{3, Arrays.<Integer>asList(1, 2, 3, 4, 5, 6, 7, 8, 9, 10)}, 2},
            {new Object[]{3, Arrays.<Integer>asList(16, 5, 60, 26)}, 0},
            {new Object[]{2, Arrays.<Integer>asList(23, 60)}, 0},
            {new Object[]{3, Arrays.<Integer>asList(27, 7, 21, 13, 28, 2, 15, 16, 55, 46, 8, 12, 48, 9)}, 4},
            {new Object[]{3, Arrays.<Integer>asList(42, 28, 33, 13, 27, 29, 55)}, 1},
            {new Object[]{2, Arrays.<Integer>asList(60, 32, 36, 35, 8, 11, 24, 27, 7, 39, 9)}, 5},
            {new Object[]{2, Arrays.<Integer>asList(5, 10, 16, 20, 31, 58, 12, 55, 29, 46)}, 5},
            {new Object[]{3, Arrays.<Integer>asList(28, 57)}, 0},
            {new Object[]{3, Arrays.<Integer>asList(1, 54, 59, 49)}, 0},
            {new Object[]{3, Arrays.<Integer>asList(59, 12, 7, 35, 42, 60, 47, 36, 55, 17, 4, 37)}, 2}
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
