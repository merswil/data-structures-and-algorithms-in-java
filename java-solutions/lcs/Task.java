import java.util.*;


/**
 * DSA II exercise: Longest common subsequence
 * Run with:  java Task.java      (JDK 11 or newer, no extra libraries needed)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    // Longest common subsequence.  Cost: O(n · m)
    static int lcsLength(String a, String b) {
        // L.get(i).get(j) = length of the longest common subsequence of the first i and j characters
        List<List<Integer>> L = new ArrayList<>();
        for (int i = 0; i <= a.length(); i++) {
            L.add(new ArrayList<Integer>(Collections.nCopies(b.length() + 1, 0)));
        }
        for (int i = 1; i <= a.length(); i++) {
            for (int j = 1; j <= b.length(); j++) {
                if (a.charAt(i - 1) == b.charAt(j - 1)) {
                    L.get(i).set(j, L.get(i - 1).get(j - 1) + 1);
                } else {
                    L.get(i).set(j, Math.max(L.get(i - 1).get(j), L.get(i).get(j - 1)));
                }
            }
        }
        return L.get(a.length()).get(b.length());
    }
    // ===== YOUR CODE ENDS HERE =====


    static Object run(Object[] a) {
        return lcsLength((String) a[0], (String) a[1]);
    }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{"ABCBDAB", "BDCABA"}, 4},
            {new Object[]{"", "abc"}, 0},
            {new Object[]{"same", "same"}, 4},
            {new Object[]{"cbb", "a"}, 0},
            {new Object[]{"acaaaa", "ccacaba"}, 4},
            {new Object[]{"cbb", "babaa"}, 2},
            {new Object[]{"babca", "bcbbcb"}, 3},
            {new Object[]{"babb", "cb"}, 1},
            {new Object[]{"babcabcc", "caacac"}, 4},
            {new Object[]{"ab", "aabacaab"}, 2},
            {new Object[]{"abbacba", "ac"}, 2},
            {new Object[]{"aaaccb", "cccabbab"}, 3},
            {new Object[]{"cccbc", "accabcbca"}, 5}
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
