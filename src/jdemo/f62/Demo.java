import java.util.*;

/**
 * 6.2  B-tree with minimum degree t = 2: every node holds at most 3 keys (2t-1) and a node with k keys has k+1 children.
 * Exam rule used here: insert into a leaf, and SPLIT a node as soon as it has 2t-1 = 3 keys.
 * The middle key moves up into the parent. Only a split of the root makes the tree taller.
 */
public class Demo {
    static final int T = 2;
    static class Node {
        List<Integer> keys = new LinkedList<>();
        List<Node> kids = new LinkedList<>();
        boolean leaf() {
            return kids.isEmpty();
        }
        public String toString() {
            if (leaf())
                return keys.toString();
            StringBuilder sb = new StringBuilder(keys.toString() + "(");
            for (int i = 0; i < kids.size(); i++)
                sb.append(i > 0 ? " " : "").append(kids.get(i));
            return sb.append(")").toString();
        }
    }
    static Node root = new Node();

    /**
     * Inserts into the subtree of x. After a child comes back full (3 keys), x splits it.
     */
    static void insert(Node x, int k) {
        int i = 0;
        while (i < x.keys.size() && k > x.keys.get(i))
            i++;
        if (x.leaf()) {
            x.keys.add(i, k);
            return;
        }
        Node c = x.kids.get(i);
        insert(c, k);
        if (c.keys.size() == 2 * T - 1)
            split(x, i);
    }

    static void split(Node parent, int i) {
        Node c = parent.kids.get(i);
        int mid = T - 1;  // index of the middle key
        Node right = new Node();
        right.keys.addAll(c.keys.subList(mid + 1, c.keys.size()));
        if (!c.leaf())
            right.kids.addAll(c.kids.subList(mid + 1, c.kids.size()));
        int up = c.keys.get(mid);
        c.keys = new LinkedList<>(c.keys.subList(0, mid));
        if (!c.leaf())
            c.kids = new LinkedList<>(c.kids.subList(0, mid + 1));
        parent.keys.add(i, up);
        parent.kids.add(i + 1, right);
        System.out.println("      split: key " + up + " moves up");
    }

    static int height(Node x) {
        return x.leaf() ? 1 : 1 + height(x.kids.get(0));
    }

    static int reads;
    static boolean search(Node x, int k) {
        reads++;  // reading one node = reading one disk block
        int i = 0;
        while (i < x.keys.size() && k > x.keys.get(i))
            i++;
        if (i < x.keys.size() && x.keys.get(i) == k)
            return true;
        return !x.leaf() && search(x.kids.get(i), k);
    }

    public static void main(String[] args) {
        for (int k : new int[] {5, 8, 11, 3, 14, 20, 17, 1, 9, 12}) {
            System.out.println("insert " + k);
            insert(root, k);
            if (root.keys.size() == 2 * T - 1) {  // the root itself is full: new root above it, tree grows by one level
                Node nr = new Node();
                nr.kids.add(root);
                root = nr;
                split(root, 0);
                System.out.println("      the root was split: height grows");
            }
            System.out.println("   tree: " + root + "   height " + height(root));
        }
        for (int k : new int[] {14, 4}) {
            reads = 0;
            boolean f = search(root, k);
            System.out.println("search " + k + ": " + (f ? "found" : "not found") + ", " + reads + " node reads (= block reads)");
        }
        System.out.println("Height is O(log_t n), so insert and search cost O(t * log_t n) time and O(log_t n) block reads.");
    }
}
