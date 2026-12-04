import java.util.*;


/**
 * DSA II exercise: Count the splits during B-tree insertions
 * Run with:  java Task.java      (JDK 11 or newer, no extra libraries needed)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    // Count the splits during B-tree insertions.  Cost: O(log n)
    static int btreeSplits(int t, List<Integer> keys) {
        Node root = new Node();
        int splits = 0;
        // insert the keys one by one
        for (int key : keys) {
            List<Node> pathNodes = new ArrayList<>();
            List<Integer> pathIdx = new ArrayList<>();
            Node x = root;
            while (!x.kids.isEmpty()) {
                int i = 0;
                while (i < x.keys.size() && key > x.keys.get(i)) {
                    i++;
                }
                pathNodes.add(x);
                pathIdx.add(i);
                x = x.kids.get(i);
            }
            int i = 0;
            while (i < x.keys.size() && key > x.keys.get(i)) {
                i++;
            }
            x.keys.add(i, key);
            while (x.keys.size() >= 2 * t - 1) {
                // a node with 2t - 1 keys splits
                splits++;
                int mid = t - 1;
                int up = x.keys.get(mid);
                Node right = new Node();
                right.keys.addAll(x.keys.subList(mid + 1, x.keys.size()));
                if (!x.kids.isEmpty()) {
                    right.kids.addAll(x.kids.subList(mid + 1, x.kids.size()));
                }
                x.keys = new ArrayList<>(x.keys.subList(0, mid));
                if (!x.kids.isEmpty()) {
                    x.kids = new ArrayList<>(x.kids.subList(0, mid + 1));
                }
                if (pathNodes.isEmpty()) {
                    Node nr = new Node();
                    nr.keys.add(up);
                    nr.kids.add(x);
                    nr.kids.add(right);
                    root = nr;
                    break;
                }
                Node parent = pathNodes.remove(pathNodes.size() - 1);
                int pi = pathIdx.remove(pathIdx.size() - 1);
                parent.keys.add(pi, up);
                parent.kids.add(pi + 1, right);
                x = parent;
            }
        }
        return splits;
    }
    // a B-tree node: sorted keys and children (no children in a leaf)
    static class Node {
        List<Integer> keys = new ArrayList<>();
        List<Node> kids = new ArrayList<>();
    }
    // ===== YOUR CODE ENDS HERE =====


    static Object run(Object[] a) {
        return btreeSplits((int) a[0], (List<Integer>) a[1]);
    }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{2, Arrays.<Integer>asList(5, 8, 11, 3, 14, 20)}, 2},
            {new Object[]{2, Arrays.<Integer>asList(1)}, 0},
            {new Object[]{3, Arrays.<Integer>asList(1, 2, 3, 4, 5, 6, 7, 8, 9, 10)}, 2},
            {new Object[]{3, Arrays.<Integer>asList(16, 5, 60, 26)}, 0},
            {new Object[]{2, Arrays.<Integer>asList(23, 60)}, 0},
            {new Object[]{3, Arrays.<Integer>asList(27, 7, 21, 13, 28, 2, 15, 16, 55, 46, 8, 12, 48, 9)}, 4},
            {new Object[]{3, Arrays.<Integer>asList(42, 28, 33, 13, 27, 29, 55)}, 1},
            {new Object[]{2, Arrays.<Integer>asList(60, 32, 36, 35, 8, 11, 24, 27, 7, 39, 9)}, 5},
            {new Object[]{2, Arrays.<Integer>asList(5, 10, 16, 20, 31, 58, 12, 55, 29, 46)}, 5},
            {new Object[]{3, Arrays.<Integer>asList(28, 57)}, 0},
            {new Object[]{3, Arrays.<Integer>asList(1, 54, 59, 49)}, 0},
            {new Object[]{3, Arrays.<Integer>asList(59, 12, 7, 35, 42, 60, 47, 36, 55, 17, 4, 37)}, 2}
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
