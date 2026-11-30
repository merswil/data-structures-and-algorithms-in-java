import java.util.*;


/**
 * DSA II exercise: Edit distance
 * Run with:  java Task.java      (JDK 11 or newer, no extra libraries needed)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    static int editDistance(String a, String b) {
        // TODO: write your solution here
        throw new UnsupportedOperationException("TODO");
    }
    // ===== YOUR CODE ENDS HERE =====


    static Object run(Object[] a) {
        return editDistance((String) a[0], (String) a[1]);
    }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{"flaw", "lawn"}, 2},
            {new Object[]{"kitten", "sitting"}, 3},
            {new Object[]{"", "abc"}, 3},
            {new Object[]{"abc", ""}, 3},
            {new Object[]{"same", "same"}, 0},
            {new Object[]{"aaaaccbb", "acccc"}, 5},
            {new Object[]{"abb", "cbaccbb"}, 4},
            {new Object[]{"", "cbcc"}, 4},
            {new Object[]{"ccacaaab", "caca"}, 4},
            {new Object[]{"cabacaa", "cca"}, 4},
            {new Object[]{"", "aaab"}, 4},
            {new Object[]{"caba", "bacaaab"}, 4},
            {new Object[]{"bcbc", ""}, 4},
            {new Object[]{"ccbacc", "bccaac"}, 3}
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
