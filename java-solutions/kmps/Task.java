import java.util.*;


/**
 * DSA II exercise: KMP search
 * Run with:  java Task.java      (JDK 11 or newer, no extra libraries needed)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    // KMP search.  Cost: Θ(n + m)
    static int[] kmpSearch(String text, String pat) {
        int m = pat.length();
        // prefix function of the pattern
        int[] f = new int[m];
        int k = 0;
        for (int i = 1; i < m; i++) {
            while (k > 0 && pat.charAt(i) != pat.charAt(k)) {
                k = f[k - 1];
            }
            if (pat.charAt(i) == pat.charAt(k)) {
                k++;
            }
            f[i] = k;
        }
        List<Integer> out = new ArrayList<>();
        k = 0;
        for (int i = 0; i < text.length(); i++) {
            while (k > 0 && text.charAt(i) != pat.charAt(k)) {
                k = f[k - 1];
            }
            if (text.charAt(i) == pat.charAt(k)) {
                k++;
            }
            if (k == m) {
                // a full match ends at i
                out.add(i - k + 1);
                k = f[k - 1];
            }
        }
        int[] r = new int[out.size()];
        for (int i = 0; i < r.length; i++) {
            r[i] = out.get(i);
        }
        return r;
    }
    // ===== YOUR CODE ENDS HERE =====


    static Object run(Object[] a) {
        return kmpSearch((String) a[0], (String) a[1]);
    }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{"abababc", "abab"}, new int[]{0, 2}},
            {new Object[]{"aaaa", "aa"}, new int[]{0, 1, 2}},
            {new Object[]{"abc", "d"}, new int[]{}},
            {new Object[]{"baabbb", "bba"}, new int[]{}},
            {new Object[]{"aaaabb", "a"}, new int[]{0, 1, 2, 3}},
            {new Object[]{"abbbabaabaaaba", "aaa"}, new int[]{9}},
            {new Object[]{"aabbabbabababa", "baa"}, new int[]{}},
            {new Object[]{"bbab", "a"}, new int[]{2}},
            {new Object[]{"bbbbbaaaaabbba", "bb"}, new int[]{0, 1, 2, 3, 10, 11}},
            {new Object[]{"aabaab", "ab"}, new int[]{1, 4}},
            {new Object[]{"aaabababbaa", "aa"}, new int[]{0, 1, 9}},
            {new Object[]{"abababaabaab", "b"}, new int[]{1, 3, 5, 8, 11}},
            {new Object[]{"aababaaabbba", "a"}, new int[]{0, 1, 3, 5, 6, 7, 11}},
            {new Object[]{"aa", "bb"}, new int[]{}}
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
