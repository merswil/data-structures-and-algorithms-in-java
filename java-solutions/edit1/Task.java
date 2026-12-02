import java.util.*;


/**
 * DSA II exercise: Are two strings one edit apart?
 * Run with:  java Task.java      (JDK 11 or newer, no extra libraries needed)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    // Are two strings one edit apart.  Cost: Θ(n)
    static boolean oneEditApart(String a, String b) {
        // lengths differing by 2 or more, or equal strings: not exactly one edit
        if (Math.abs(a.length() - b.length()) > 1 || a.equals(b)) {
            return false;
        }
        // find the first position where they differ
        int i = 0;
        while (i < a.length() && i < b.length() && a.charAt(i) == b.charAt(i)) {
            i++;
        }
        // same length: one replacement
        if (a.length() == b.length()) {
            return a.substring(i + 1).equals(b.substring(i + 1));
        }
        // b is longer: one insertion
        if (a.length() < b.length()) {
            return a.substring(i).equals(b.substring(i + 1));
        }
        return a.substring(i + 1).equals(b.substring(i));
    }
    // ===== YOUR CODE ENDS HERE =====


    static Object run(Object[] a) {
        return oneEditApart((String) a[0], (String) a[1]);
    }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{"flaw", "flaws"}, true},
            {new Object[]{"flaw", "flaw"}, false},
            {new Object[]{"flaw", "claw"}, true},
            {new Object[]{"", "a"}, true},
            {new Object[]{"babbb", "abbb"}, true},
            {new Object[]{"aabbb", "b"}, false},
            {new Object[]{"", ""}, false},
            {new Object[]{"bb", "bb"}, false},
            {new Object[]{"", ""}, false},
            {new Object[]{"aba", "aba"}, false},
            {new Object[]{"abbaa", ""}, false},
            {new Object[]{"abbb", "abbbabb"}, false},
            {new Object[]{"aa", "a"}, true},
            {new Object[]{"abba", "aabba"}, true}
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
