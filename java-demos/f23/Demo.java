import java.util.*;

/**
 * 2.3  Depth-first search with the three colours, entry/exit times and edge classification.
 * Digraph: A->B, B->C, C->A, A->D   (A=0, B=1, C=2, D=3)
 */
public class Demo {
    static final int WHITE = 0, GRAY = 1, BLACK = 2;
    static final String NAMES = "ABCD";
    static String pad(int n) {
        StringBuilder s = new StringBuilder();
        for (int i = 0; i < n; i++)
            s.append("  ");
        return s.toString();
    }
    static int[][] adj = {{1, 3}, {2}, {0}, {}};
    static int[] color = new int[4], tin = new int[4], tout = new int[4];
    static int clock = 0;
    static boolean cycle = false;

    static void dfs(int v, int depth) {
        color[v] = GRAY;  // entered, not finished: v is on the current path
        tin[v] = ++clock;
        System.out.println(pad(depth) + "enter " + NAMES.charAt(v) + "  (now GRAY)");
        for (int w : adj[v]) {
            String type;
            if (color[w] == WHITE)
                type = "tree edge";
            else if (color[w] == GRAY) {
                type = "BACK edge -> cycle!";
                cycle = true;
            }  // target is on the current path
            else
                type = tin[v] < tin[w] ? "forward edge" : "cross edge";  // target already BLACK
            System.out.println(pad(depth) + NAMES.charAt(v) + "->" + NAMES.charAt(w) + " is a " + type + "  (target colour " + new String[] {"WHITE", "GRAY", "BLACK"}[color[w]] + ")");
            if (color[w] == WHITE)
                dfs(w, depth + 1);
        }
        color[v] = BLACK;  // finished
        tout[v] = ++clock;
        System.out.println(pad(depth) + "leave " + NAMES.charAt(v) + "  (now BLACK)");
    }

    public static void main(String[] args) {
        dfs(0, 0);
        System.out.println("\nentry..exit times:");
        for (int v = 0; v < 4; v++)
            System.out.println("  " + NAMES.charAt(v) + ": " + tin[v] + ".." + tout[v]);
        System.out.println("cycle found: " + cycle + "   (an edge to a GRAY vertex closes a cycle; an edge to a BLACK vertex is harmless)");
        System.out.println("Cost: every vertex entered once, every adjacency entry read once -> Θ(V + E).");
    }
}
