import java.util.*;


/**
 * DSA II exercise: Count occurrences of many keys
 * Run with:  java Task.java      (JDK 11 or newer, no extra libraries needed)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    // Count occurrences of many keys.  Cost: Θ(n + total matches) with Aho–Corasick
    static int countKeyMatches(String text, String[] keys) {
        int total = 0;
        for (int i = 0; i < text.length(); i++) {
            // try every key at every position
            for (String k : keys) {
                if (text.startsWith(k, i)) {
                    total++;
                }
            }
        }
        return total;
    }
    // ===== YOUR CODE ENDS HERE =====


    static Object run(Object[] a) {
        return countKeyMatches((String) a[0], (String[]) a[1]);
    }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{"ushers", new String[]{"he", "she", "his", "hers"}}, 3},
            {new Object[]{"bbbbbaababbb", new String[]{"ba"}}, 2},
            {new Object[]{"babaaabaa", new String[]{"aba", "a", "bb"}}, 8},
            {new Object[]{"aabbbbaaabbb", new String[]{"aa", "aab"}}, 5},
            {new Object[]{"aba", new String[]{"bba"}}, 0},
            {new Object[]{"abbba", new String[]{"aba"}}, 0},
            {new Object[]{"a", new String[]{"ab", "bab", "aba", "b"}}, 0},
            {new Object[]{"bbabbbbaab", new String[]{"bab"}}, 1},
            {new Object[]{"abaa", new String[]{"abb", "b"}}, 1},
            {new Object[]{"baaabbabba", new String[]{"a", "bb"}}, 7},
            {new Object[]{"aabaaaaa", new String[]{"aa", "ba"}}, 6},
            {new Object[]{"bbabbbb", new String[]{"aa", "b", "aaa"}}, 6}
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
