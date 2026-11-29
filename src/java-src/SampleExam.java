import fi.uef.cs.tra.*;
import java.util.*;

public class SampleExam {

    // <<countWithin
    static int countWithin(DiGraph G, Vertex start, int k)
    {
        Map<Vertex, Integer> level = new HashMap<>();
        Queue<Vertex> queue = new LinkedQueue<>();

        for (Vertex v : G.vertices())
        {
            v.setColor(DiGraph.WHITE);
        }

        start.setColor(DiGraph.GRAY);
        level.put(start, 0);
        queue.offer(start);

        int count = 0;

        while (!queue.isEmpty())
        {
            Vertex v = queue.poll();
            int d = level.get(v);

            if (d == k)
            {
                continue;
            }

            for (Vertex w : v.neighbors())
            {
                if (w.getColor() == DiGraph.WHITE)
                {
                    w.setColor(DiGraph.GRAY);
                    level.put(w, d + 1);
                    queue.offer(w);
                    count++;
                }
            }
        }

        return count;
    }
    // >>

    // <<isFreeTree
    static boolean isFreeTree(Graph G)
    {
        int vertices = G.vertexCount();

        if (vertices == 0)
        {
            return false;
        }

        int degreeSum = 0;
        for (Vertex v : G.vertices())
        {
            v.setColor(Graph.WHITE);
            for (Edge e : v.edges())
            {
                degreeSum++;
            }
        }

        int edges = degreeSum / 2;

        if (edges != vertices - 1)
        {
            return false;
        }

        Vertex first = G.vertices().iterator().next();
        return reachCount(first) == vertices;
    }

    static int reachCount(Vertex v)
    {
        v.setColor(Graph.GRAY);
        int count = 1;

        for (Vertex w : v.neighbors())
        {
            if (w.getColor() == Graph.WHITE)
            {
                count += reachCount(w);
            }
        }

        return count;
    }
    // >>

    // <<cycleUndirected
    static boolean hasCycleUndirected(Graph G)
    {
        for (Vertex v : G.vertices())
        {
            v.setColor(Graph.WHITE);
        }

        for (Vertex v : G.vertices())
        {
            if (v.getColor() == Graph.WHITE && cycleFrom(v, null))
            {
                return true;
            }
        }

        return false;
    }

    static boolean cycleFrom(Vertex v, Vertex parent)
    {
        v.setColor(Graph.GRAY);

        for (Vertex w : v.neighbors())
        {
            if (w == parent)
            {
                continue;
            }

            if (w.getColor() != Graph.WHITE)
            {
                return true;
            }

            if (cycleFrom(w, v))
            {
                return true;
            }
        }

        v.setColor(Graph.BLACK);
        return false;
    }
    // >>

    // <<findSink
    static Vertex findSink(DiGraph G)
    {
        Map<Vertex, Integer> indegree = new HashMap<>();
        int n = G.vertexCount();

        for (Vertex v : G.vertices())
        {
            indegree.put(v, 0);
        }

        for (Vertex v : G.vertices())
        {
            for (Vertex w : v.neighbors())
            {
                indegree.put(w, indegree.get(w) + 1);
            }
        }

        for (Vertex v : G.vertices())
        {
            boolean noOutgoing = !v.neighbors().iterator().hasNext();

            if (noOutgoing && indegree.get(v) == n - 1)
            {
                return v;
            }
        }

        return null;
    }
    // >>

    // ---------------- tests ----------------
    static DiGraph di(int n, int[][] es)
    {
        DiGraph g = new DiGraph();
        List<Vertex> vs = new ArrayList<>();
        for (int i = 0; i < n; i++) vs.add(g.addVertex(i));
        for (int[] e : es) vs.get(e[0]).addEdge(vs.get(e[1]), 1f);
        return g;
    }
    static Graph un(int n, int[][] es)
    {
        Graph g = new Graph();
        List<Vertex> vs = new ArrayList<>();
        for (int i = 0; i < n; i++) vs.add(g.addVertex(i));
        for (int[] e : es) vs.get(e[0]).addEdge(vs.get(e[1]), 1f);
        return g;
    }
    static Vertex vx(AbstractGraph g, int i) { for (Vertex v : g.vertices()) if (v.getIndex() == i) return v; return null; }
    static int ok = 0, bad = 0;
    static void check(String name, Object got, Object want)
    {
        boolean good = String.valueOf(got).equals(String.valueOf(want));
        if (good) ok++; else bad++;
        System.out.println((good ? "OK   " : "FAIL ") + name + " -> " + got + (good ? "" : " (wanted " + want + ")"));
    }

    public static void main(String[] args)
    {
        // exam example for countWithin: 0->1, 0->2, 1->3, 2->3, 3->4, 4->0
        DiGraph g = di(6, new int[][]{{0,1},{0,2},{1,3},{2,3},{3,4},{4,0}});
        check("within 0 steps", countWithin(g, vx(g, 0), 0), 0);
        check("within 1 step", countWithin(g, vx(g, 0), 1), 2);
        check("within 2 steps", countWithin(g, vx(g, 0), 2), 3);
        check("within 3 steps", countWithin(g, vx(g, 0), 3), 4);
        check("within 9 steps", countWithin(g, vx(g, 0), 9), 4);

        Graph t = un(5, new int[][]{{0,1},{0,2},{2,3},{2,4}});
        check("tree", isFreeTree(t), true);
        Graph c = un(5, new int[][]{{0,1},{1,2},{2,0},{3,4}});
        check("3 edges triangle + separate edge (5 vertices, 4 edges, disconnected)", isFreeTree(c), false);
        Graph p = un(4, new int[][]{{0,1},{1,2}});
        check("too few edges", isFreeTree(p), false);

        check("undirected tree has no cycle", hasCycleUndirected(un(5, new int[][]{{0,1},{0,2},{2,3},{2,4}})), false);
        check("triangle", hasCycleUndirected(un(4, new int[][]{{0,1},{1,2},{2,0}})), true);
        check("cycle in 2nd component", hasCycleUndirected(un(6, new int[][]{{0,1},{2,3},{3,4},{4,2}})), true);
        check("a single edge is not a cycle", hasCycleUndirected(un(2, new int[][]{{0,1}})), false);

        DiGraph s = di(4, new int[][]{{0,3},{1,3},{2,3},{0,1}});
        check("sink found", findSink(s) == null ? null : findSink(s).getIndex(), 3);
        DiGraph ns = di(4, new int[][]{{0,3},{1,3},{3,2}});
        check("no sink", findSink(ns), null);

        // random cross-checks
        Random r = new Random(7);
        int mism = 0;
        for (int round = 0; round < 400; round++)
        {
            int n = 2 + r.nextInt(7);
            List<int[]> es = new ArrayList<>();
            Set<String> seen = new HashSet<>();
            int m = r.nextInt(n + 2);
            for (int i = 0; i < m; i++)
            {
                int a = r.nextInt(n), b = r.nextInt(n);
                if (a == b) continue;
                String key = Math.min(a, b) + "-" + Math.max(a, b);
                if (!seen.add(key)) continue;
                es.add(new int[]{a, b});
            }
            int[][] arr = es.toArray(new int[0][]);
            Graph ug = un(n, arr);
            // union-find reference
            int[] p2 = new int[n]; for (int i = 0; i < n; i++) p2[i] = i;
            boolean cyc = false;
            for (int[] e : arr) { int x = find(p2, e[0]), y = find(p2, e[1]); if (x == y) cyc = true; else p2[x] = y; }
            if (hasCycleUndirected(ug) != cyc) mism++;
            int comps = 0; for (int i = 0; i < n; i++) if (find(p2, i) == i) comps++;
            boolean tree = !cyc && comps == 1;
            if (isFreeTree(un(n, arr)) != tree) mism++;
            // BFS levels reference via Floyd on edges
            DiGraph dg = di(n, arr);
            int[][] d = new int[n][n];
            for (int[] row : d) Arrays.fill(row, 1000);
            for (int i = 0; i < n; i++) d[i][i] = 0;
            for (int[] e : arr) d[e[0]][e[1]] = 1;
            for (int k = 0; k < n; k++) for (int i = 0; i < n; i++) for (int j = 0; j < n; j++) d[i][j] = Math.min(d[i][j], d[i][k] + d[k][j]);
            for (int k = 0; k <= 3; k++)
            {
                int want = 0; for (int j = 1; j < n; j++) if (d[0][j] <= k) want++;
                if (countWithin(dg, vx(dg, 0), k) != want) mism++;
            }
        }
        check("random mismatches (400 rounds)", mism, 0);
        System.out.println("passed " + ok + ", failed " + bad);
    }
    static int find(int[] p, int x) { while (p[x] != x) x = p[x] = p[p[x]]; return x; }
}
