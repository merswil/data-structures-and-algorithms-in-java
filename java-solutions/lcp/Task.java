import java.util.*;


/**
 * DSA II exercise: LCP array of a suffix array
 * Run with:  java Task.java      (JDK 11 or newer, no extra libraries needed)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    // LCP array of a suffix array.  Cost: O(n² log n) this way
    static int[] lcpArray(final String s) {
        int n = s.length();
        if (n == 0) {
            return new int[0];
        }
        // suffix array: suffixes in alphabetical order
        Integer[] sa = new Integer[n];
        for (int i = 0; i < n; i++) {
            sa[i] = i;
        }
        Arrays.sort(sa, new Comparator<Integer>() {
            public int compare(Integer i, Integer j) {
                return s.substring(i).compareTo(s.substring(j));
            }
        });
        // lcp[k] = common prefix length of suffixes sa[k - 1] and sa[k]
        int[] lcp = new int[n];
        for (int k = 1; k < n; k++) {
            int a = sa[k - 1];
            int b = sa[k];
            int len = 0;
            while (a + len < n && b + len < n && s.charAt(a + len) == s.charAt(b + len)) {
                len++;
            }
            lcp[k] = len;
        }
        return lcp;
    }
    // ===== YOUR CODE ENDS HERE =====


    static Object run(Object[] a) {
        return lcpArray((String) a[0]);
    }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{"banana"}, new int[]{0, 1, 3, 0, 0, 2}},
            {new Object[]{"aaaa"}, new int[]{0, 1, 2, 3}},
            {new Object[]{"abracadabra"}, new int[]{0, 1, 4, 1, 1, 0, 3, 0, 0, 0, 2}},
            {new Object[]{"bbaaa"}, new int[]{0, 1, 2, 0, 1}},
            {new Object[]{"ccccbaaba"}, new int[]{0, 1, 1, 0, 2, 0, 1, 2, 3}},
            {new Object[]{"bb"}, new int[]{0, 1}},
            {new Object[]{"caaa"}, new int[]{0, 1, 2, 0}},
            {new Object[]{"bbab"}, new int[]{0, 0, 1, 1}},
            {new Object[]{"cbbcbbcaa"}, new int[]{0, 1, 0, 3, 1, 2, 0, 1, 4}},
            {new Object[]{"aaaccb"}, new int[]{0, 2, 1, 0, 0, 1}},
            {new Object[]{"ccbacaaacb"}, new int[]{0, 2, 1, 2, 0, 1, 0, 1, 2, 1}},
            {new Object[]{"cbbaccbb"}, new int[]{0, 0, 1, 1, 2, 0, 3, 1}}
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
