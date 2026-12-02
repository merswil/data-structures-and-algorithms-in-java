import java.util.*;


/**
 * DSA II exercise: Disk time for a set of blocks
 * Run with:  java Task.java      (JDK 11 or newer, no extra libraries needed)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    // Disk time for a set of blocks.  Cost: Θ(1)
    static int diskTime(int blocks, int consecutive) {
        // nothing to read
        if (blocks == 0) {
            return 0;
        }
        // one seek (9000), then 40 per block
        if (consecutive != 0) {
            return 9000 + blocks * 40;
        }
        // every block needs its own seek
        return blocks * (9000 + 40);
    }
    // ===== YOUR CODE ENDS HERE =====


    static Object run(Object[] a) {
        return diskTime((int) a[0], (int) a[1]);
    }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{100, 0}, 904000},
            {new Object[]{100, 1}, 13000},
            {new Object[]{0, 1}, 0},
            {new Object[]{465, 0}, 4203600},
            {new Object[]{305, 0}, 2757200},
            {new Object[]{357, 0}, 3227280},
            {new Object[]{328, 0}, 2965120},
            {new Object[]{406, 1}, 25240},
            {new Object[]{373, 0}, 3371920},
            {new Object[]{430, 0}, 3887200},
            {new Object[]{249, 1}, 18960}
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
