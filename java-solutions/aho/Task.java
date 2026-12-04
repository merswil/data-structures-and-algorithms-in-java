import java.util.*;


/**
 * DSA II exercise: Count occurrences of many keys
 * Run with:  java Task.java      (JDK 11 or newer, no extra libraries needed)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    // Count occurrences of many keys.  Cost: O(n + matches)
    static int countKeyMatches(String text, List<String> keys) {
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
        return countKeyMatches((String) a[0], (List<String>) a[1]);
    }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{"ushers", Arrays.<String>asList("he", "she", "his", "hers")}, 3},
            {new Object[]{"bbbbbaababbb", Arrays.<String>asList("ba")}, 2},
            {new Object[]{"babaaabaa", Arrays.<String>asList("aba", "a", "bb")}, 8},
            {new Object[]{"aabbbbaaabbb", Arrays.<String>asList("aa", "aab")}, 5},
            {new Object[]{"aba", Arrays.<String>asList("bba")}, 0},
            {new Object[]{"abbba", Arrays.<String>asList("aba")}, 0},
            {new Object[]{"a", Arrays.<String>asList("ab", "bab", "aba", "b")}, 0},
            {new Object[]{"bbabbbbaab", Arrays.<String>asList("bab")}, 1},
            {new Object[]{"abaa", Arrays.<String>asList("abb", "b")}, 1},
            {new Object[]{"baaabbabba", Arrays.<String>asList("a", "bb")}, 7},
            {new Object[]{"aabaaaaa", Arrays.<String>asList("aa", "ba")}, 6},
            {new Object[]{"bbabbbb", Arrays.<String>asList("aa", "b", "aaa")}, 6}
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
