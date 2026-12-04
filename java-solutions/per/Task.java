import java.util.*;


/**
 * DSA II exercise: Smallest period of a string
 * Run with:  java Task.java      (JDK 11 or newer, no extra libraries needed)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    // Smallest period of a string.  Cost: O(n)
    static int smallestPeriod(String s) {
        List<Integer> f = new ArrayList<>(Collections.nCopies(s.length(), 0));
        int k = 0;
        for (int i = 1; i < s.length(); i++) {
            while (k > 0 && s.charAt(i) != s.charAt(k)) {
                k = f.get(k - 1);
            }
            if (s.charAt(i) == s.charAt(k)) {
                k++;
            }
            f.set(i, k);
        }
        // the smallest period = length minus the longest border
        return s.length() - f.get(s.length() - 1);
    }
    // ===== YOUR CODE ENDS HERE =====


    static Object run(Object[] a) {
        return smallestPeriod((String) a[0]);
    }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{"abcabcab"}, 3},
            {new Object[]{"abcd"}, 4},
            {new Object[]{"aaaa"}, 1},
            {new Object[]{"a"}, 1},
            {new Object[]{"ba"}, 2},
            {new Object[]{"abbb"}, 4},
            {new Object[]{"abaaa"}, 4},
            {new Object[]{"b"}, 1},
            {new Object[]{"baaabbabaaa"}, 7},
            {new Object[]{"babbbbaa"}, 8},
            {new Object[]{"bbbbaabaa"}, 9},
            {new Object[]{"babaaabb"}, 7},
            {new Object[]{"baab"}, 3}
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
