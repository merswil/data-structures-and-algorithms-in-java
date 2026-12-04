import java.util.*;


/**
 * DSA II exercise: KMP search
 * Run with:  java Task.java      (JDK 11 or newer, no extra libraries needed)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    // KMP search.  Cost: O(n + m)
    static List<Integer> kmpSearch(String text, String pat) {
        int m = pat.length();
        // prefix function of the pattern
        List<Integer> f = new ArrayList<>(Collections.nCopies(m, 0));
        int k = 0;
        for (int i = 1; i < m; i++) {
            while (k > 0 && pat.charAt(i) != pat.charAt(k)) {
                k = f.get(k - 1);
            }
            if (pat.charAt(i) == pat.charAt(k)) {
                k++;
            }
            f.set(i, k);
        }
        List<Integer> result = new ArrayList<>();
        k = 0;
        for (int i = 0; i < text.length(); i++) {
            while (k > 0 && text.charAt(i) != pat.charAt(k)) {
                k = f.get(k - 1);
            }
            if (text.charAt(i) == pat.charAt(k)) {
                k++;
            }
            if (k == m) {
                // a full match ends at i
                result.add(i - k + 1);
                k = f.get(k - 1);
            }
        }
        return result;
    }
    // ===== YOUR CODE ENDS HERE =====


    static Object run(Object[] a) {
        return kmpSearch((String) a[0], (String) a[1]);
    }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{"abababc", "abab"}, Arrays.<Integer>asList(0, 2)},
            {new Object[]{"aaaa", "aa"}, Arrays.<Integer>asList(0, 1, 2)},
            {new Object[]{"abc", "d"}, new ArrayList<Integer>()},
            {new Object[]{"baabbb", "bba"}, new ArrayList<Integer>()},
            {new Object[]{"aaaabb", "a"}, Arrays.<Integer>asList(0, 1, 2, 3)},
            {new Object[]{"abbbabaabaaaba", "aaa"}, Arrays.<Integer>asList(9)},
            {new Object[]{"aabbabbabababa", "baa"}, new ArrayList<Integer>()},
            {new Object[]{"bbab", "a"}, Arrays.<Integer>asList(2)},
            {new Object[]{"bbbbbaaaaabbba", "bb"}, Arrays.<Integer>asList(0, 1, 2, 3, 10, 11)},
            {new Object[]{"aabaab", "ab"}, Arrays.<Integer>asList(1, 4)},
            {new Object[]{"aaabababbaa", "aa"}, Arrays.<Integer>asList(0, 1, 9)},
            {new Object[]{"abababaabaab", "b"}, Arrays.<Integer>asList(1, 3, 5, 8, 11)},
            {new Object[]{"aababaaabbba", "a"}, Arrays.<Integer>asList(0, 1, 3, 5, 6, 7, 11)},
            {new Object[]{"aa", "bb"}, new ArrayList<Integer>()}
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
