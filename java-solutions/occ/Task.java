import java.util.*;


/**
 * DSA II exercise: Count occurrences with a suffix array
 * Run with:  java Task.java      (JDK 11 or newer, no extra libraries needed)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    // Count occurrences with a suffix array.  Cost: O(m log n)
    static int countOccurrences(final String s, String p) {
        int n = s.length();
        // suffix array: suffixes in alphabetical order
        List<Integer> sa = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            sa.add(i);
        }
        Collections.sort(sa, new Comparator<Integer>() {
            public int compare(Integer i, Integer j) {
                return s.substring(i).compareTo(s.substring(j));
            }
        });
        // binary search for the first suffix that starts with p
        int lo = 0;
        int hi = n;
        while (lo < hi) {
            int m = (lo + hi) / 2;
            if (head(s, sa.get(m), p.length()).compareTo(p) < 0) {
                lo = m + 1;
            } else {
                hi = m;
            }
        }
        // binary search for the end of the suffixes that start with p
        int from = lo;
        hi = n;
        while (lo < hi) {
            int m = (lo + hi) / 2;
            if (head(s, sa.get(m), p.length()).compareTo(p) <= 0) {
                lo = m + 1;
            } else {
                hi = m;
            }
        }
        return lo - from;
    }
    static String head(String s, int start, int len) {
        return s.substring(start, Math.min(s.length(), start + len));
    }
    // ===== YOUR CODE ENDS HERE =====


    static Object run(Object[] a) {
        return countOccurrences((String) a[0], (String) a[1]);
    }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{"banana", "ana"}, 2},
            {new Object[]{"banana", "x"}, 0},
            {new Object[]{"aaaa", "aa"}, 3},
            {new Object[]{"baaaaa", "aa"}, 4},
            {new Object[]{"aabaaaaabaa", "abb"}, 0},
            {new Object[]{"abb", "ab"}, 1},
            {new Object[]{"aaabaabbbb", "b"}, 5},
            {new Object[]{"bbaabbb", "b"}, 5},
            {new Object[]{"bb", "ba"}, 0},
            {new Object[]{"aaa", "a"}, 3},
            {new Object[]{"aababbaa", "aa"}, 2},
            {new Object[]{"bbbbbaabaaaa", "baa"}, 2},
            {new Object[]{"bababab", "b"}, 4}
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
