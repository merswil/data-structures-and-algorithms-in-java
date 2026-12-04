import java.util.*;


/**
 * DSA II exercise: Comparisons of linear search
 * Run with:  java Task.java      (JDK 11 or newer, no extra libraries needed)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    // Comparisons of linear search.  Cost: O(n)
    static int linearSearchCost(List<Integer> arr, int key) {
        int count = 0;
        for (int i = 0; i < arr.size(); i++) {
            // one comparison
            count++;
            if (arr.get(i) == key) {
                return count;
            }
        }
        return count;
    }
    // ===== YOUR CODE ENDS HERE =====


    static Object run(Object[] a) {
        return linearSearchCost((List<Integer>) a[0], (int) a[1]);
    }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{Arrays.<Integer>asList(4, 8, 15, 16), 15}, 3},
            {new Object[]{Arrays.<Integer>asList(4, 8, 15, 16), 99}, 4},
            {new Object[]{new ArrayList<Integer>(), 1}, 0},
            {new Object[]{Arrays.<Integer>asList(7), 7}, 1},
            {new Object[]{Arrays.<Integer>asList(15), 99}, 1},
            {new Object[]{Arrays.<Integer>asList(1, 5, 13, 12), 13}, 3},
            {new Object[]{Arrays.<Integer>asList(12, 3, 19, 18, 16, 18, 15, 2, 11), 11}, 9},
            {new Object[]{Arrays.<Integer>asList(12), 99}, 1},
            {new Object[]{Arrays.<Integer>asList(10, 6, 4, 10, 3, 8, 20, 6, 9), 99}, 9},
            {new Object[]{Arrays.<Integer>asList(2, 10, 9, 15, 10, 7, 1, 7), 99}, 8},
            {new Object[]{Arrays.<Integer>asList(14, 4, 12, 17, 6, 11, 8, 2, 14, 20), 99}, 10},
            {new Object[]{Arrays.<Integer>asList(14, 15, 14, 9), 14}, 1},
            {new Object[]{Arrays.<Integer>asList(6, 5, 5, 14, 19), 99}, 5},
            {new Object[]{Arrays.<Integer>asList(5, 15, 18, 3, 5, 5, 6, 20), 5}, 1}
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
