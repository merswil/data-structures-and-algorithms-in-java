import java.util.*;


/**
 * DSA II exercise: Suffix array
 * Run with:  java Task.java      (JDK 11 or newer, no extra libraries needed)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    // Suffix array.  Cost: O(n² log n)
    static List<Integer> suffixArray(final String s) {
        // numbers of all suffixes
        List<Integer> sa = new ArrayList<>();
        for (int i = 0; i < s.length(); i++) {
            sa.add(i);
        }
        // order the suffixes alphabetically
        Collections.sort(sa, new Comparator<Integer>() {
            public int compare(Integer i, Integer j) {
                return s.substring(i).compareTo(s.substring(j));
            }
        });
        return sa;
    }
    // ===== YOUR CODE ENDS HERE =====


    static Object run(Object[] a) {
        return suffixArray((String) a[0]);
    }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{"banana"}, Arrays.<Integer>asList(5, 3, 1, 0, 4, 2)},
            {new Object[]{"a"}, Arrays.<Integer>asList(0)},
            {new Object[]{"aaaa"}, Arrays.<Integer>asList(3, 2, 1, 0)},
            {new Object[]{"abracadabra"}, Arrays.<Integer>asList(10, 7, 0, 3, 5, 8, 1, 4, 6, 9, 2)},
            {new Object[]{"bacbacabbacc"}, Arrays.<Integer>asList(6, 4, 1, 9, 3, 0, 8, 7, 11, 5, 2, 10)},
            {new Object[]{"bcbaaaaaabbb"}, Arrays.<Integer>asList(3, 4, 5, 6, 7, 8, 11, 2, 10, 9, 0, 1)},
            {new Object[]{"babaa"}, Arrays.<Integer>asList(4, 3, 1, 2, 0)},
            {new Object[]{"aaacacb"}, Arrays.<Integer>asList(0, 1, 2, 4, 6, 3, 5)},
            {new Object[]{"aaabcbabaab"}, Arrays.<Integer>asList(0, 8, 1, 9, 6, 2, 10, 7, 5, 3, 4)},
            {new Object[]{"baaba"}, Arrays.<Integer>asList(4, 1, 2, 3, 0)},
            {new Object[]{"cccaa"}, Arrays.<Integer>asList(4, 3, 2, 1, 0)},
            {new Object[]{"cbaabcb"}, Arrays.<Integer>asList(2, 3, 6, 1, 4, 5, 0)},
            {new Object[]{"acaa"}, Arrays.<Integer>asList(3, 2, 0, 1)},
            {new Object[]{"bb"}, Arrays.<Integer>asList(1, 0)}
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
