import java.util.*;


/**
 * DSA II exercise: KMP prefix function
 * Run with:  java Task.java      (JDK 11 or newer, no extra libraries needed)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    // KMP prefix function.  Cost: O(m)
    static List<Integer> prefixFunction(String p) {
        List<Integer> f = new ArrayList<>(Collections.nCopies(p.length(), 0));
        // k = length of the border (prefix that is also a suffix) found so far
        int k = 0;
        for (int i = 1; i < p.length(); i++) {
            while (k > 0 && p.charAt(i) != p.charAt(k)) {
                // fall back to a shorter border
                k = f.get(k - 1);
            }
            if (p.charAt(i) == p.charAt(k)) {
                k++;
            }
            f.set(i, k);
        }
        return f;
    }
    // ===== YOUR CODE ENDS HERE =====


    static Object run(Object[] a) {
        return prefixFunction((String) a[0]);
    }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{"ababc"}, Arrays.<Integer>asList(0, 0, 1, 2, 0)},
            {new Object[]{"aaaa"}, Arrays.<Integer>asList(0, 1, 2, 3)},
            {new Object[]{"abcdef"}, Arrays.<Integer>asList(0, 0, 0, 0, 0, 0)},
            {new Object[]{"abcabcabc"}, Arrays.<Integer>asList(0, 0, 0, 1, 2, 3, 4, 5, 6)},
            {new Object[]{"a"}, Arrays.<Integer>asList(0)},
            {new Object[]{"abbaabaaaaab"}, Arrays.<Integer>asList(0, 0, 0, 1, 1, 2, 1, 1, 1, 1, 1, 2)},
            {new Object[]{"bababbbab"}, Arrays.<Integer>asList(0, 0, 1, 2, 3, 1, 1, 2, 3)},
            {new Object[]{"baababbbaabaaa"}, Arrays.<Integer>asList(0, 0, 0, 1, 2, 1, 1, 1, 2, 3, 4, 5, 3, 0)},
            {new Object[]{"baa"}, Arrays.<Integer>asList(0, 0, 0)},
            {new Object[]{"aaaaabbb"}, Arrays.<Integer>asList(0, 1, 2, 3, 4, 0, 0, 0)},
            {new Object[]{"baababaaabaab"}, Arrays.<Integer>asList(0, 0, 0, 1, 2, 1, 2, 3, 0, 1, 2, 3, 4)},
            {new Object[]{"ababaabaa"}, Arrays.<Integer>asList(0, 0, 1, 2, 3, 1, 2, 3, 1)},
            {new Object[]{"aababaaaabb"}, Arrays.<Integer>asList(0, 1, 0, 1, 0, 1, 2, 2, 2, 3, 0)},
            {new Object[]{"abaaab"}, Arrays.<Integer>asList(0, 0, 1, 1, 1, 2)}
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
