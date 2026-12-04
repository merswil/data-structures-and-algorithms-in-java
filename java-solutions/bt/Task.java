import java.util.*;


/**
 * DSA II exercise: B-tree height after insertions
 * Run with:  java Task.java      (JDK 11 or newer, no extra libraries needed)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    // B-tree height after insertions.  Cost: O(log n)
    static class Node {
        ArrayList<Integer> keys = new ArrayList<>();
        ArrayList<Node> kids = new ArrayList<>();
    }
    static int btreeHeight(int t, List<Integer> keys) {
        Node root = new Node();
        for (int key : keys) {
            root = insert(root, key, t);
        }
        int h = 1;
        for (Node x = root; !x.kids.isEmpty(); x = x.kids.get(0)) {
            h++;
        }
        return h;
    }
    static Node insert(Node root, int key, int t) {
        // remember the way down and the child number taken at each node
        ArrayList<Node> path = new ArrayList<>();
        ArrayList<Integer> idx = new ArrayList<>();
        Node x = root;
        while (!x.kids.isEmpty()) {
            int i = 0;
            while (i < x.keys.size() && key > x.keys.get(i)) {
                i++;
            }
            path.add(x);
            idx.add(i);
            x = x.kids.get(i);
        }
        int i = 0;
        while (i < x.keys.size() && key > x.keys.get(i)) {
            i++;
        }
        // the key goes into the leaf
        x.keys.add(i, key);
        // exam rule: a node with 2t - 1 keys splits
        while (x.keys.size() >= 2 * t - 1) {  // exam rule: split at 2t-1 keys
            int mid = t - 1;
            // the middle key moves up to the parent
            int up = x.keys.get(mid);
            Node right = new Node();
            right.keys.addAll(x.keys.subList(mid + 1, x.keys.size()));
            if (!x.kids.isEmpty()) {
                right.kids.addAll(x.kids.subList(mid + 1, x.kids.size()));
            }
            x.keys.subList(mid, x.keys.size()).clear();
            if (!x.kids.isEmpty()) {
                x.kids.subList(mid + 1, x.kids.size()).clear();
            }
            // the root split: the tree grows one level taller
            if (path.isEmpty()) {
                Node nr = new Node();
                nr.keys.add(up);
                nr.kids.add(x);
                nr.kids.add(right);
                return nr;
            }
            // insert the middle key into the parent, which may split next
            Node parent = path.remove(path.size() - 1);
            int pi = idx.remove(idx.size() - 1);
            parent.keys.add(pi, up);
            parent.kids.add(pi + 1, right);
            x = parent;
        }
        return root;
    }
    // ===== YOUR CODE ENDS HERE =====


    static Object run(Object[] a) {
        return btreeHeight((int) a[0], (List<Integer>) a[1]);
    }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{2, Arrays.<Integer>asList(3, 7, 1, 5, 9)}, 2},
            {new Object[]{2, Arrays.<Integer>asList(1)}, 1},
            {new Object[]{3, Arrays.<Integer>asList(1, 2, 3, 4, 5, 6, 7, 8, 9, 10)}, 2},
            {new Object[]{2, Arrays.<Integer>asList(10, 20, 30, 40, 50, 60, 70, 80, 90)}, 3},
            {new Object[]{4, Arrays.<Integer>asList(49, 18, 23, 14, 13, 56, 24, 4, 36, 35, 19, 25, 2, 48, 60, 52, 38, 41, 28, 15)}, 2},
            {new Object[]{2, Arrays.<Integer>asList(28, 31, 37, 1, 4, 6, 49, 57, 50, 19, 30, 54, 22, 45)}, 3},
            {new Object[]{4, Arrays.<Integer>asList(14, 33, 31, 12, 15, 37, 42, 23, 48, 25, 30, 38, 36, 5)}, 2},
            {new Object[]{2, Arrays.<Integer>asList(4, 45, 40, 28, 58, 31, 19, 20, 48, 53, 38, 7, 24, 52)}, 3},
            {new Object[]{2, Arrays.<Integer>asList(49, 40, 22, 36, 52, 14, 31, 33, 7, 51, 43, 54, 60, 39, 53, 2, 27)}, 3},
            {new Object[]{2, Arrays.<Integer>asList(9, 27, 14, 28, 26, 50)}, 2},
            {new Object[]{2, Arrays.<Integer>asList(34, 18, 32, 1, 58, 23, 21, 38, 15, 53, 16, 4, 5)}, 3},
            {new Object[]{4, Arrays.<Integer>asList(32, 44, 46, 52, 58, 50, 56, 42, 30, 49, 4, 35, 8, 20, 2, 15, 31, 43)}, 2},
            {new Object[]{4, Arrays.<Integer>asList(47, 11, 45, 30, 49, 7, 59)}, 2},
            {new Object[]{3, Arrays.<Integer>asList(30, 3, 47, 14, 38, 43, 44, 1, 40, 46, 18, 36, 32, 55, 17, 16, 57, 22, 10)}, 2}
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
