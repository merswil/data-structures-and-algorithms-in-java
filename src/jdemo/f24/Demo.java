import java.util.*;

/**
 * 2.4  Strongly connected components (SCCs) with the two-pass algorithm of Kosaraju.
 * Pass 1: DFS on G, remember the vertices in order of finishing.
 * Pass 2: DFS on the REVERSED graph, starting from the vertex that finished last; each tree is one SCC.
 * Digraph: a->b, b->c, c->a, b->d, d->e, e->d, e->f   (a..f = 0..5)
 */
public class Demo {
    static final String NAMES = "abcdef";

    static void dfs1(List<List<Integer>> g, int v, boolean[] seen, Deque<Integer> finished) {
        seen[v] = true;
        for (int w : g.get(v))
            if (!seen[w])
                dfs1(g, w, seen, finished);
        finished.push(v);  // v finishes: the most recently finished vertex is on top
    }

    static void dfs2(List<List<Integer>> gr, int v, boolean[] seen, List<Integer> comp) {
        seen[v] = true;
        comp.add(v);
        for (int w : gr.get(v))
            if (!seen[w])
                dfs2(gr, w, seen, comp);
    }

    public static void main(String[] args) {
        int n = 6;
        int[][] edges = {{0, 1}, {1, 2}, {2, 0}, {1, 3}, {3, 4}, {4, 3}, {4, 5}};
        List<List<Integer>> g = new LinkedList<>(), gr = new LinkedList<>();
        for (int i = 0; i < n; i++) {
            g.add(new LinkedList<>());
            gr.add(new LinkedList<>());
        }
        for (int[] e : edges) {
            g.get(e[0]).add(e[1]);
            gr.get(e[1]).add(e[0]);
        }  // gr = all edges reversed

        Deque<Integer> finished = new LinkedList<>();
        boolean[] seen = new boolean[n];
        for (int v = 0; v < n; v++)
            if (!seen[v])
                dfs1(g, v, seen, finished);
        StringBuilder order = new StringBuilder();
        for (int v : finished)
            order.append(NAMES.charAt(v)).append(' ');
        System.out.println("pass 1: vertices by DECREASING finishing time: " + order);

        Arrays.fill(seen, false);
        int count = 0;
        for (int v : finished) {  // iterating a stack from the top = decreasing finishing time
            if (seen[v])
                continue;
            List<Integer> comp = new LinkedList<>();
            dfs2(gr, v, seen, comp);
            StringBuilder sb = new StringBuilder();
            for (int x : comp)
                sb.append(NAMES.charAt(x)).append(' ');
            System.out.println("pass 2: SCC " + (++count) + " = { " + sb + "}");
        }
        System.out.println("Contracting each SCC to one vertex gives a graph without cycles (a DAG). Total time Θ(V + E).");
    }
}
