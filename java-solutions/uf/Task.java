import java.util.*;


/**
 * DSA II exercise: Union–find: components after unions
 * Run with:  java Task.java      (JDK 11 or newer, no extra libraries needed)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    // Union–find: components after unions.  Cost: O(e)
    static int unionFind(int n, List<List<Integer>> pairs) {
        // parent.get(x) leads to the representative of the group of x
        List<Integer> parent = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            parent.add(i);
        }
        // every vertex starts alone
        int groups = n;
        for (List<Integer> p : pairs) {
            int ra = find(parent, p.get(0));
            int rb = find(parent, p.get(1));
            // different groups: merge them
            if (ra != rb) {
                parent.set(ra, rb);
                groups--;
            }
        }
        return groups;
    }
    static int find(List<Integer> parent, int x) {
        while (parent.get(x) != x) {
            parent.set(x, parent.get(parent.get(x)));
            x = parent.get(x);
        }
        return x;
    }
    // ===== YOUR CODE ENDS HERE =====


    static Object run(Object[] a) {
        return unionFind((int) a[0], (List<List<Integer>>) a[1]);
    }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{5, Arrays.<List<Integer>>asList(Arrays.<Integer>asList(0, 1), Arrays.<Integer>asList(1, 2), Arrays.<Integer>asList(3, 4), Arrays.<Integer>asList(0, 2))}, 2},
            {new Object[]{1, new ArrayList<List<Integer>>()}, 1},
            {new Object[]{6, Arrays.<List<Integer>>asList(Arrays.<Integer>asList(2, 2), Arrays.<Integer>asList(2, 3), Arrays.<Integer>asList(3, 2), Arrays.<Integer>asList(0, 4))}, 4},
            {new Object[]{7, Arrays.<List<Integer>>asList(Arrays.<Integer>asList(5, 6), Arrays.<Integer>asList(3, 2), Arrays.<Integer>asList(5, 3), Arrays.<Integer>asList(1, 5), Arrays.<Integer>asList(2, 3), Arrays.<Integer>asList(6, 6), Arrays.<Integer>asList(1, 6), Arrays.<Integer>asList(6, 6), Arrays.<Integer>asList(2, 4), Arrays.<Integer>asList(6, 0), Arrays.<Integer>asList(1, 2))}, 1},
            {new Object[]{8, Arrays.<List<Integer>>asList(Arrays.<Integer>asList(0, 2), Arrays.<Integer>asList(5, 0), Arrays.<Integer>asList(2, 5), Arrays.<Integer>asList(5, 0), Arrays.<Integer>asList(6, 6), Arrays.<Integer>asList(1, 5), Arrays.<Integer>asList(4, 1), Arrays.<Integer>asList(5, 2))}, 4},
            {new Object[]{8, Arrays.<List<Integer>>asList(Arrays.<Integer>asList(5, 4), Arrays.<Integer>asList(4, 1), Arrays.<Integer>asList(6, 2), Arrays.<Integer>asList(5, 2), Arrays.<Integer>asList(1, 7))}, 3},
            {new Object[]{10, new ArrayList<List<Integer>>()}, 10},
            {new Object[]{4, Arrays.<List<Integer>>asList(Arrays.<Integer>asList(0, 3), Arrays.<Integer>asList(0, 1), Arrays.<Integer>asList(2, 3), Arrays.<Integer>asList(2, 3), Arrays.<Integer>asList(3, 0), Arrays.<Integer>asList(2, 0), Arrays.<Integer>asList(1, 2), Arrays.<Integer>asList(3, 2), Arrays.<Integer>asList(1, 1), Arrays.<Integer>asList(3, 2), Arrays.<Integer>asList(0, 3))}, 1},
            {new Object[]{3, Arrays.<List<Integer>>asList(Arrays.<Integer>asList(2, 2), Arrays.<Integer>asList(1, 1), Arrays.<Integer>asList(1, 2), Arrays.<Integer>asList(1, 0))}, 1},
            {new Object[]{2, Arrays.<List<Integer>>asList(Arrays.<Integer>asList(1, 1))}, 2},
            {new Object[]{9, Arrays.<List<Integer>>asList(Arrays.<Integer>asList(7, 7))}, 9},
            {new Object[]{7, Arrays.<List<Integer>>asList(Arrays.<Integer>asList(5, 1), Arrays.<Integer>asList(2, 2), Arrays.<Integer>asList(1, 4))}, 5},
            {new Object[]{7, Arrays.<List<Integer>>asList(Arrays.<Integer>asList(2, 2), Arrays.<Integer>asList(2, 5))}, 6}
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
