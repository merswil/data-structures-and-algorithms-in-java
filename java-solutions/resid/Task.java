import java.util.*;


/**
 * DSA II exercise: Residual capacities
 * Run with:  java Task.java      (JDK 11 or newer, no extra libraries needed)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    // Residual capacities.  Cost: O(n²)
    static List<List<Integer>> residualEdges(List<List<Integer>> cap, List<List<Integer>> flow) {
        int n = cap.size();
        List<List<Integer>> out = new ArrayList<>();
        for (int u = 0; u < n; u++) {
            for (int v = 0; v < n; v++) {
                // forward capacity left plus the flow that can be cancelled
                int r = cap.get(u).get(v) - flow.get(u).get(v) + flow.get(v).get(u);
                // keep only edges with something left
                if (u != v && r > 0) {
                    out.add(Arrays.asList(u, v, r));
                }
            }
        }
        return out;
    }
    // ===== YOUR CODE ENDS HERE =====


    static Object run(Object[] a) {
        return residualEdges((List<List<Integer>>) a[0], (List<List<Integer>>) a[1]);
    }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{Arrays.<List<Integer>>asList(Arrays.<Integer>asList(0, 3), Arrays.<Integer>asList(0, 0)), Arrays.<List<Integer>>asList(Arrays.<Integer>asList(0, 1), Arrays.<Integer>asList(0, 0))}, Arrays.<List<Integer>>asList(Arrays.<Integer>asList(0, 1, 2), Arrays.<Integer>asList(1, 0, 1))},
            {new Object[]{Arrays.<List<Integer>>asList(Arrays.<Integer>asList(0, 0, 6), Arrays.<Integer>asList(5, 0, 0), Arrays.<Integer>asList(5, 1, 0)), Arrays.<List<Integer>>asList(Arrays.<Integer>asList(0, 0, 1), Arrays.<Integer>asList(3, 0, 0), Arrays.<Integer>asList(3, 1, 0))}, Arrays.<List<Integer>>asList(Arrays.<Integer>asList(0, 1, 3), Arrays.<Integer>asList(0, 2, 8), Arrays.<Integer>asList(1, 0, 2), Arrays.<Integer>asList(1, 2, 1), Arrays.<Integer>asList(2, 0, 3))},
            {new Object[]{Arrays.<List<Integer>>asList(Arrays.<Integer>asList(0, 5, 0, 3), Arrays.<Integer>asList(2, 0, 1, 3), Arrays.<Integer>asList(0, 6, 0, 4), Arrays.<Integer>asList(3, 5, 0, 0)), Arrays.<List<Integer>>asList(Arrays.<Integer>asList(0, 3, 0, 0), Arrays.<Integer>asList(2, 0, 0, 2), Arrays.<Integer>asList(0, 4, 0, 4), Arrays.<Integer>asList(0, 2, 0, 0))}, Arrays.<List<Integer>>asList(Arrays.<Integer>asList(0, 1, 4), Arrays.<Integer>asList(0, 3, 3), Arrays.<Integer>asList(1, 0, 3), Arrays.<Integer>asList(1, 2, 5), Arrays.<Integer>asList(1, 3, 3), Arrays.<Integer>asList(2, 1, 2), Arrays.<Integer>asList(3, 0, 3), Arrays.<Integer>asList(3, 1, 5), Arrays.<Integer>asList(3, 2, 4))},
            {new Object[]{Arrays.<List<Integer>>asList(Arrays.<Integer>asList(0, 0, 6), Arrays.<Integer>asList(3, 0, 0), Arrays.<Integer>asList(3, 0, 0)), Arrays.<List<Integer>>asList(Arrays.<Integer>asList(0, 0, 5), Arrays.<Integer>asList(0, 0, 0), Arrays.<Integer>asList(0, 0, 0))}, Arrays.<List<Integer>>asList(Arrays.<Integer>asList(0, 2, 1), Arrays.<Integer>asList(1, 0, 3), Arrays.<Integer>asList(2, 0, 8))},
            {new Object[]{Arrays.<List<Integer>>asList(Arrays.<Integer>asList(0, 3, 2, 5, 3), Arrays.<Integer>asList(0, 0, 5, 0, 5), Arrays.<Integer>asList(0, 3, 0, 4, 0), Arrays.<Integer>asList(0, 2, 0, 0, 0), Arrays.<Integer>asList(4, 0, 0, 0, 0)), Arrays.<List<Integer>>asList(Arrays.<Integer>asList(0, 2, 2, 2, 1), Arrays.<Integer>asList(0, 0, 2, 0, 5), Arrays.<Integer>asList(0, 0, 0, 0, 0), Arrays.<Integer>asList(0, 1, 0, 0, 0), Arrays.<Integer>asList(1, 0, 0, 0, 0))}, Arrays.<List<Integer>>asList(Arrays.<Integer>asList(0, 1, 1), Arrays.<Integer>asList(0, 3, 3), Arrays.<Integer>asList(0, 4, 3), Arrays.<Integer>asList(1, 0, 2), Arrays.<Integer>asList(1, 2, 3), Arrays.<Integer>asList(1, 3, 1), Arrays.<Integer>asList(2, 0, 2), Arrays.<Integer>asList(2, 1, 5), Arrays.<Integer>asList(2, 3, 4), Arrays.<Integer>asList(3, 0, 2), Arrays.<Integer>asList(3, 1, 1), Arrays.<Integer>asList(4, 0, 4), Arrays.<Integer>asList(4, 1, 5))},
            {new Object[]{Arrays.<List<Integer>>asList(Arrays.<Integer>asList(0, 0), Arrays.<Integer>asList(1, 0)), Arrays.<List<Integer>>asList(Arrays.<Integer>asList(0, 0), Arrays.<Integer>asList(1, 0))}, Arrays.<List<Integer>>asList(Arrays.<Integer>asList(0, 1, 1))},
            {new Object[]{Arrays.<List<Integer>>asList(Arrays.<Integer>asList(0, 4, 5, 6), Arrays.<Integer>asList(6, 0, 5, 4), Arrays.<Integer>asList(0, 0, 0, 2), Arrays.<Integer>asList(2, 2, 1, 0)), Arrays.<List<Integer>>asList(Arrays.<Integer>asList(0, 4, 0, 6), Arrays.<Integer>asList(5, 0, 1, 0), Arrays.<Integer>asList(0, 0, 0, 2), Arrays.<Integer>asList(2, 1, 1, 0))}, Arrays.<List<Integer>>asList(Arrays.<Integer>asList(0, 1, 5), Arrays.<Integer>asList(0, 2, 5), Arrays.<Integer>asList(0, 3, 2), Arrays.<Integer>asList(1, 0, 5), Arrays.<Integer>asList(1, 2, 4), Arrays.<Integer>asList(1, 3, 5), Arrays.<Integer>asList(2, 1, 1), Arrays.<Integer>asList(2, 3, 1), Arrays.<Integer>asList(3, 0, 6), Arrays.<Integer>asList(3, 1, 1), Arrays.<Integer>asList(3, 2, 2))},
            {new Object[]{Arrays.<List<Integer>>asList(Arrays.<Integer>asList(0, 2, 0), Arrays.<Integer>asList(5, 0, 0), Arrays.<Integer>asList(3, 0, 0)), Arrays.<List<Integer>>asList(Arrays.<Integer>asList(0, 1, 0), Arrays.<Integer>asList(0, 0, 0), Arrays.<Integer>asList(0, 0, 0))}, Arrays.<List<Integer>>asList(Arrays.<Integer>asList(0, 1, 1), Arrays.<Integer>asList(1, 0, 6), Arrays.<Integer>asList(2, 0, 3))},
            {new Object[]{Arrays.<List<Integer>>asList(Arrays.<Integer>asList(0, 6), Arrays.<Integer>asList(6, 0)), Arrays.<List<Integer>>asList(Arrays.<Integer>asList(0, 3), Arrays.<Integer>asList(4, 0))}, Arrays.<List<Integer>>asList(Arrays.<Integer>asList(0, 1, 7), Arrays.<Integer>asList(1, 0, 5))},
            {new Object[]{Arrays.<List<Integer>>asList(Arrays.<Integer>asList(0, 2, 0), Arrays.<Integer>asList(6, 0, 2), Arrays.<Integer>asList(0, 0, 0)), Arrays.<List<Integer>>asList(Arrays.<Integer>asList(0, 1, 0), Arrays.<Integer>asList(1, 0, 2), Arrays.<Integer>asList(0, 0, 0))}, Arrays.<List<Integer>>asList(Arrays.<Integer>asList(0, 1, 2), Arrays.<Integer>asList(1, 0, 6), Arrays.<Integer>asList(2, 1, 2))},
            {new Object[]{Arrays.<List<Integer>>asList(Arrays.<Integer>asList(0, 1, 0, 0, 6), Arrays.<Integer>asList(0, 0, 0, 0, 0), Arrays.<Integer>asList(6, 6, 0, 6, 0), Arrays.<Integer>asList(6, 3, 0, 0, 2), Arrays.<Integer>asList(0, 5, 6, 5, 0)), Arrays.<List<Integer>>asList(Arrays.<Integer>asList(0, 1, 0, 0, 3), Arrays.<Integer>asList(0, 0, 0, 0, 0), Arrays.<Integer>asList(0, 4, 0, 1, 0), Arrays.<Integer>asList(5, 0, 0, 0, 0), Arrays.<Integer>asList(0, 4, 4, 1, 0))}, Arrays.<List<Integer>>asList(Arrays.<Integer>asList(0, 3, 5), Arrays.<Integer>asList(0, 4, 3), Arrays.<Integer>asList(1, 0, 1), Arrays.<Integer>asList(1, 2, 4), Arrays.<Integer>asList(1, 4, 4), Arrays.<Integer>asList(2, 0, 6), Arrays.<Integer>asList(2, 1, 2), Arrays.<Integer>asList(2, 3, 5), Arrays.<Integer>asList(2, 4, 4), Arrays.<Integer>asList(3, 0, 1), Arrays.<Integer>asList(3, 1, 3), Arrays.<Integer>asList(3, 2, 1), Arrays.<Integer>asList(3, 4, 3), Arrays.<Integer>asList(4, 0, 3), Arrays.<Integer>asList(4, 1, 1), Arrays.<Integer>asList(4, 2, 2), Arrays.<Integer>asList(4, 3, 4))}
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
