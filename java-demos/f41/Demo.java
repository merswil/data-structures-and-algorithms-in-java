import java.util.*;

/**
 * 4.1  Maximum bipartite matching with AUGMENTING PATHS.
 * Left side X = {x1,x2,x3}, right side Y = {y1,y2,y3}.
 * Edges: x1-y1, x1-y3, x2-y2, x3-y1.
 * A matching is a set of edges with no shared vertex. An augmenting path starts at a free X vertex,
 * ends at a free Y vertex and alternates "non-matching, matching, non-matching, ...".
 * Flipping the edges along it makes the matching one edge bigger.
 */
public class Demo {
    static List<List<Integer>> adj = new LinkedList<>();
    static int[] matchY = {-1, -1, -1};  // matchY[y] = the x currently matched to y, or -1 if y is free

    /**
     * Try to find an augmenting path starting at x. The 'seen' array stops us visiting a y twice.
     */
    static boolean augment(int x, boolean[] seen, String indent) {
        for (int y : adj.get(x)) {
            if (seen[y])
                continue;
            seen[y] = true;
            System.out.println(indent + "x" + (x + 1) + " tries y" + (y + 1) + (matchY[y] == -1 ? " (free)" : " (matched to x" + (matchY[y] + 1) + ")"));
            // y is free, or the x that owns y can be re-routed to another y: then we can take y.
            if (matchY[y] == -1 || augment(matchY[y], seen, indent + "    ")) {
                matchY[y] = x;
                return true;
            }
        }
        return false;
    }

    public static void main(String[] args) {
        for (int i = 0; i < 3; i++)
            adj.add(new LinkedList<>());
        adj.get(0).add(0);
        adj.get(0).add(2);  // x1 - y1, x1 - y3
        adj.get(1).add(1);  // x2 - y2
        adj.get(2).add(0);  // x3 - y1
        int size = 0;
        for (int x = 0; x < 3; x++) {
            System.out.println("search an augmenting path from x" + (x + 1));
            if (augment(x, new boolean[3], "   ")) {
                size++;
                System.out.println("   -> matching grows to " + size);
            } else
                System.out.println("   -> none, x" + (x + 1) + " stays free for now");
        }
        for (int y = 0; y < 3; y++)
            if (matchY[y] != -1)
                System.out.println("matched: x" + (matchY[y] + 1) + " - y" + (y + 1));
        System.out.println("maximum matching size = " + size + ". Cost: at most |X| searches of O(E) each -> O(V * E).");
    }
}
