import java.util.*;


/**
 * DSA II exercise: LCP array of a suffix array
 * Run with:  java Task.java      (JDK 11 or newer, no extra libraries needed)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    static List<Integer> lcpArray(String s) {
        // TODO: write your solution here
        throw new UnsupportedOperationException("TODO");
    }
    // ===== YOUR CODE ENDS HERE =====


    static Object run(Object[] a) {
        return lcpArray((String) a[0]);
    }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{"banana"}, Arrays.<Integer>asList(0, 1, 3, 0, 0, 2)},
            {new Object[]{"aaaa"}, Arrays.<Integer>asList(0, 1, 2, 3)},
            {new Object[]{"abracadabra"}, Arrays.<Integer>asList(0, 1, 4, 1, 1, 0, 3, 0, 0, 0, 2)},
            {new Object[]{"bbaaa"}, Arrays.<Integer>asList(0, 1, 2, 0, 1)},
            {new Object[]{"ccccbaaba"}, Arrays.<Integer>asList(0, 1, 1, 0, 2, 0, 1, 2, 3)},
            {new Object[]{"bb"}, Arrays.<Integer>asList(0, 1)},
            {new Object[]{"caaa"}, Arrays.<Integer>asList(0, 1, 2, 0)},
            {new Object[]{"bbab"}, Arrays.<Integer>asList(0, 0, 1, 1)},
            {new Object[]{"cbbcbbcaa"}, Arrays.<Integer>asList(0, 1, 0, 3, 1, 2, 0, 1, 4)},
            {new Object[]{"aaaccb"}, Arrays.<Integer>asList(0, 2, 1, 0, 0, 1)},
            {new Object[]{"ccbacaaacb"}, Arrays.<Integer>asList(0, 2, 1, 2, 0, 1, 0, 1, 2, 1)},
            {new Object[]{"cbbaccbb"}, Arrays.<Integer>asList(0, 0, 1, 1, 2, 0, 3, 1)}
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
