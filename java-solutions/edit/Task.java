import java.util.*;


/**
 * DSA II exercise: Edit distance
 * Run with:  java Task.java      (JDK 11 or newer, no extra libraries needed)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    // Edit distance.  Cost: Θ(n · m) time and space
    static int editDistance(String a, String b) {
        // d[i][j] = edit distance between the first i characters of a and the first j of b
        int[][] d = new int[a.length() + 1][b.length() + 1];
        for (int i = 0; i <= a.length(); i++) {
            // turning i characters into nothing: i deletions
            d[i][0] = i;
        }
        for (int j = 0; j <= b.length(); j++) {
            // nothing into j characters: j insertions
            d[0][j] = j;
        }
        for (int i = 1; i <= a.length(); i++) {
            for (int j = 1; j <= b.length(); j++) {
                // replacing costs 1, unless the characters already match
                int same = 1;
                if (a.charAt(i - 1) == b.charAt(j - 1)) {
                    same = 0;
                }
                // delete, insert or replace, whichever is cheapest
                d[i][j] = Math.min(Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1), d[i - 1][j - 1] + same);
            }
        }
        return d[a.length()][b.length()];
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
