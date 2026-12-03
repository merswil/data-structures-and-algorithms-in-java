import java.util.*;


/**
 * DSA II exercise: How many nodes does the trie have?
 * Run with:  java Task.java      (JDK 11 or newer, no extra libraries needed)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    // How many nodes does the trie have.  Cost: O(total length of the keys)
    static int trieNodes(String[] keys) {
        // every different prefix of every key is one node
        Set<String> prefixes = new HashSet<>();
        // the root
        prefixes.add("");
        for (String k : keys) {
            for (int i = 1; i <= k.length(); i++) {
                prefixes.add(k.substring(0, i));
            }
        }
        return prefixes.size();
    }
    // ===== YOUR CODE ENDS HERE =====


    static Object run(Object[] a) {
        return trieNodes((String[]) a[0]);
    }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{new String[]{"he", "she", "his", "hers"}}, 10},
            {new Object[]{new String[]{}}, 1},
            {new Object[]{new String[]{"ababb", "a", "aba", "aa", "bbb"}}, 10},
            {new Object[]{new String[]{"aba", "bbaab", "aaaa"}}, 12},
            {new Object[]{new String[]{"ab", "ababa"}}, 6},
            {new Object[]{new String[]{"a"}}, 2},
            {new Object[]{new String[]{"ab", "b", "aba", "aaabb", "a"}}, 9},
            {new Object[]{new String[]{"a", "abbba"}}, 6},
            {new Object[]{new String[]{"a", "aaa", "aabb"}}, 6},
            {new Object[]{new String[]{"ab", "ab", "a", "bbab"}}, 7},
            {new Object[]{new String[]{"b", "bba", "aba", "bba"}}, 7},
            {new Object[]{new String[]{"bbba"}}, 5}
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
