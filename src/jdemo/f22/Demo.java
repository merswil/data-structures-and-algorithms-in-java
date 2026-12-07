import java.util.*;

/**
 * 2.2  Graph vocabulary and the two storage forms, on the graph A-B (4), B-C (3), A-C (7), A-D (2).
 * Vertices are numbered 0..3 = A..D. An edge {u,v} of an undirected graph is stored in both directions.
 */
public class Demo {
    static final int N = 4;
    static final String NAMES = "ABCD";
    static final int NONE = -1;  // "no edge" marker in the matrix

    public static void main(String[] args) {
        int[][] edges = {{0, 1, 4}, {1, 2, 3}, {0, 2, 7}, {0, 3, 2}};  // {u, v, weight}

        // 1) Adjacency LIST: for each vertex only its real neighbours. Memory Θ(V + E).
        List<List<int[]>> adj = new LinkedList<>();
        for (int i = 0; i < N; i++)
            adj.add(new LinkedList<>());
        for (int[] e : edges) {
            adj.get(e[0]).add(new int[] {e[1], e[2]});
            adj.get(e[1]).add(new int[] {e[0], e[2]});
        }

        // 2) Adjacency MATRIX: a V x V table. Memory Θ(V²) whatever the number of edges.
        int[][] m = new int[N][N];
        for (int[] row : m)
            Arrays.fill(row, NONE);
        for (int i = 0; i < N; i++)
            m[i][i] = 0;
        for (int[] e : edges) {
            m[e[0]][e[1]] = e[2];
            m[e[1]][e[0]] = e[2];
        }

        System.out.println("adjacency list (memory about V + 2E = " + (N + 2 * edges.length) + " entries):");
        for (int v = 0; v < N; v++) {
            StringBuilder sb = new StringBuilder(NAMES.charAt(v) + " ->");
            for (int[] x : adj.get(v))
                sb.append(' ').append(NAMES.charAt(x[0])).append('(').append(x[1]).append(')');
            System.out.println("  " + sb);
        }
        System.out.println("adjacency matrix (memory V*V = " + N * N + " entries, '.' = no edge):");
        for (int v = 0; v < N; v++) {
            StringBuilder sb = new StringBuilder("  " + NAMES.charAt(v) + ":");
            for (int w = 0; w < N; w++)
                sb.append(String.format("%3s", m[v][w] == NONE ? "." : String.valueOf(m[v][w])));
            System.out.println(sb);
        }

        // Operations: edge test and neighbour listing
        System.out.println("\nIs there an edge A-D?  matrix: one look m[0][3] = " + m[0][3] + "   list: scan A's list of " + adj.get(0).size() + " entries");
        System.out.println("degree(A) = " + adj.get(0).size() + " = length of A's list");
        // path D-A-B-C and its length, cycle A-B-C-A
        System.out.println("path D-A-B-C has length " + (m[3][0] + m[0][1] + m[1][2]) + ";  cycle A-B-C-A has length " + (m[0][1] + m[1][2] + m[2][0]));
        System.out.println("\nSparse graph or traversal -> lists (DFS/BFS cost Θ(V+E)). Dense graph or many edge tests -> matrix (DFS costs Θ(V²)).");
    }
}
