import java.util.*;


/**
 * DSA II exercise: Sort the classes by growth
 * Run with:  java Task.java      (JDK 11 or newer, no extra libraries needed)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    // Sort the classes by growth.  Cost: O(k log k)
    static String[] sortByGrowth(String[] names) {
        // the ladder of classes, slowest growth first
        final List<String> ladder = Arrays.asList("1", "log n", "sqrt n", "n", "n log n", "n^2", "n^3", "2^n", "n!");
        String[] out = names.clone();
        Arrays.sort(out, new Comparator<String>() {
            public int compare(String a, String b) {
                return ladder.indexOf(a) - ladder.indexOf(b);
            }
        });
        return out;
    }
    // ===== YOUR CODE ENDS HERE =====


    static Object run(Object[] a) {
        return sortByGrowth((String[]) a[0]);
    }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{new String[]{"n^2", "1", "2^n", "n"}}, new String[]{"1", "n", "n^2", "2^n"}},
            {new Object[]{new String[]{"1", "sqrt n", "n", "n^3", "n^2", "n!", "2^n"}}, new String[]{"1", "sqrt n", "n", "n^2", "n^3", "2^n", "n!"}},
            {new Object[]{new String[]{"n", "n^2", "n^3", "n!"}}, new String[]{"n", "n^2", "n^3", "n!"}},
            {new Object[]{new String[]{"n^3", "sqrt n", "1", "log n", "n", "2^n"}}, new String[]{"1", "log n", "sqrt n", "n", "n^3", "2^n"}},
            {new Object[]{new String[]{"n!", "n^2", "n^3"}}, new String[]{"n^2", "n^3", "n!"}},
            {new Object[]{new String[]{"log n", "n", "sqrt n", "n^2", "n log n", "1", "n!", "n^3", "2^n"}}, new String[]{"1", "log n", "sqrt n", "n", "n log n", "n^2", "n^3", "2^n", "n!"}},
            {new Object[]{new String[]{"sqrt n", "2^n", "n^2", "n log n", "n^3", "n!", "1"}}, new String[]{"1", "sqrt n", "n log n", "n^2", "n^3", "2^n", "n!"}},
            {new Object[]{new String[]{"1", "n!", "n^3", "log n", "n log n", "n", "n^2", "sqrt n"}}, new String[]{"1", "log n", "sqrt n", "n", "n log n", "n^2", "n^3", "n!"}},
            {new Object[]{new String[]{"n!", "sqrt n", "1", "n^2", "n log n", "n"}}, new String[]{"1", "sqrt n", "n", "n log n", "n^2", "n!"}},
            {new Object[]{new String[]{"1", "sqrt n", "2^n", "n^3", "log n", "n", "n!", "n log n"}}, new String[]{"1", "log n", "sqrt n", "n", "n log n", "n^3", "2^n", "n!"}}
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
