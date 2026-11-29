import fi.uef.cs.tra.*;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collection;
import java.util.Collections;
import java.util.HashMap;
import java.util.HashSet;
import java.util.LinkedList;
import java.util.List;
import java.util.Map;
import java.util.Queue;
import java.util.Set;
import java.util.TreeSet;

public class Graphs {

    // <<dfsBasic
    static List<Vertex> preOrder = new ArrayList<>();
    static List<Vertex> postOrder = new ArrayList<>();

    static void dfsAll(DiGraph G)
    {
        for (Vertex v : G.vertices())
        {
            v.setColor(DiGraph.WHITE);
        }
        for (Vertex v : G.vertices())
        {
            if (v.getColor() == DiGraph.WHITE)
            {
                dfsVisit(v);
            }
        }
    }

    static void dfsVisit(Vertex v)
    {
        v.setColor(DiGraph.GRAY);
        preOrder.add(v);

        for (Vertex w : v.neighbors())
        {
            if (w.getColor() == DiGraph.WHITE)
            {
                dfsVisit(w);
            }
        }

        v.setColor(DiGraph.BLACK);
        postOrder.add(v);
    }
    // >>

    // <<task11
    static Set<Vertex> setOfFollowers(DiGraph G, Vertex start)
    {
        Set<Vertex> result = new HashSet<>();

        for (Vertex v : G.vertices())
        {
            v.setColor(DiGraph.WHITE);
        }

        collect(start, result);
        return result;
    }

    static void collect(Vertex v, Set<Vertex> result)
    {
        v.setColor(DiGraph.GRAY);

        for (Vertex w : v.neighbors())
        {
            if (w.getColor() == DiGraph.WHITE)
            {
                result.add(w);
                collect(w, result);
            }
        }

        v.setColor(DiGraph.BLACK);
    }
    // >>

    // <<task12
    static List<Vertex> somePath(DiGraph G, Vertex start, Vertex end)
    {
        List<Vertex> path = new LinkedList<>();

        for (Vertex v : G.vertices())
        {
            v.setColor(DiGraph.WHITE);
        }

        findPath(start, end, path);
        return path;
    }

    static void findPath(Vertex v, Vertex end, List<Vertex> path)
    {
        v.setColor(DiGraph.GRAY);
        path.add(v);

        if (v == end)
        {
            return;
        }

        for (Vertex w : v.neighbors())
        {
            if (w.getColor() == DiGraph.WHITE)
            {
                findPath(w, end, path);

                if (path.get(path.size() - 1) == end)
                {
                    return;
                }
            }
        }

        path.remove(path.size() - 1);
        v.setColor(DiGraph.BLACK);
    }
    // >>

    // <<cycle
    static boolean hasCycle(DiGraph G)
    {
        for (Vertex v : G.vertices())
        {
            v.setColor(DiGraph.WHITE);
        }
        for (Vertex v : G.vertices())
        {
            if (v.getColor() == DiGraph.WHITE && cycleFrom(v))
            {
                return true;
            }
        }
        return false;
    }

    static boolean cycleFrom(Vertex v)
    {
        v.setColor(DiGraph.GRAY);

        for (Vertex w : v.neighbors())
        {
            if (w.getColor() == DiGraph.GRAY)
            {
                return true;
            }
            if (w.getColor() == DiGraph.WHITE && cycleFrom(w))
            {
                return true;
            }
        }

        v.setColor(DiGraph.BLACK);
        return false;
    }
    // >>

    // <<topo
    static List<Vertex> topologicalOrder(DiGraph G)
    {
        preOrder.clear();
        postOrder.clear();
        dfsAll(G);

        List<Vertex> order = new ArrayList<>(postOrder);
        Collections.reverse(order);
        return order;
    }
    // >>

    // <<scc
    static boolean stronglyConnected(DiGraph G, DiGraph reversed, Vertex start, Vertex reversedStart)
    {
        return reachesAll(G, start) && reachesAll(reversed, reversedStart);
    }

    static boolean reachesAll(AbstractGraph G, Vertex start)
    {
        for (Vertex v : G.vertices())
        {
            v.setColor(AbstractGraph.WHITE);
        }

        int[] seen = new int[1];
        countReached(start, seen);
        return seen[0] == G.vertexCount();
    }

    static void countReached(Vertex v, int[] seen)
    {
        v.setColor(AbstractGraph.GRAY);
        seen[0]++;

        for (Vertex w : v.neighbors())
        {
            if (w.getColor() == AbstractGraph.WHITE)
            {
                countReached(w, seen);
            }
        }
    }
    // >>

    // <<x4
    static int countTreeComponents(DiGraph G)
    {
        Map<Vertex, Integer> indegree = new HashMap<>();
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
            v.setColor(DiGraph.WHITE);
        }

        int trees = 0;
        for (Vertex root : G.vertices())
        {
            if (indegree.get(root) == 0)
            {
                boolean[] ok = new boolean[] { true };
                visitTree(root, indegree, ok);
                if (ok[0])
                {
                    trees++;
                }
            }
        }
        return trees;
    }

    static void visitTree(Vertex v, Map<Vertex, Integer> indegree, boolean[] ok)
    {
        v.setColor(DiGraph.GRAY);

        for (Vertex w : v.neighbors())
        {
            if (indegree.get(w) != 1)
            {
                ok[0] = false;
            }

            if (w.getColor() == DiGraph.WHITE)
            {
                visitTree(w, indegree, ok);
            }
        }
    }
    // >>

    // <<task15
    static Set<Vertex> nearVertices(DiGraph G, Vertex start, float k)
    {
        Map<Vertex, Float> bestBudget = new HashMap<>();
        searchNear(start, k, bestBudget);

        Set<Vertex> result = new HashSet<>(bestBudget.keySet());
        result.remove(start);
        return result;
    }

    static void searchNear(Vertex v, float budget, Map<Vertex, Float> bestBudget)
    {
        Float known = bestBudget.get(v);
        if (known != null && known >= budget)
        {
            return;
        }
        bestBudget.put(v, budget);

        for (Edge e : v.edges())
        {
            Vertex w = e.getEndPoint(v);
            float left = budget - e.getWeight();

            if (left >= 0)
            {
                searchNear(w, left, bestBudget);
            }
        }
    }
    // >>

    // <<nearDijkstra
    static Set<Vertex> nearViaDijkstra(DiGraph G, Vertex start, float k)
    {
        dijkstra(G, start);

        Set<Vertex> result = new HashSet<>();
        for (Vertex v : G.vertices())
        {
            if (v != start && v.getWeight() <= k)
            {
                result.add(v);
            }
        }
        return result;
    }
    // >>

    // <<task16
    static void connectGraph(Graph G)
    {
        for (Vertex v : G.vertices())
        {
            v.setColor(Graph.WHITE);
        }

        List<Vertex> representatives = new ArrayList<>();
        for (Vertex v : G.vertices())
        {
            if (v.getColor() == Graph.WHITE)
            {
                representatives.add(v);
                markComponent(v);
            }
        }

        for (int i = 0; i + 1 < representatives.size(); i++)
        {
            Vertex a = representatives.get(i);
            Vertex b = representatives.get(i + 1);
            a.addEdge(b, 1f);
        }
    }

    static void markComponent(Vertex v)
    {
        v.setColor(Graph.GRAY);

        for (Vertex w : v.neighbors())
        {
            if (w.getColor() == Graph.WHITE)
            {
                markComponent(w);
            }
        }
    }
    // >>

    // <<x5
    static List<List<Vertex>> pathsWithinWeight(DiGraph G, Vertex start, float p)
    {
        List<List<Vertex>> all = new ArrayList<>();
        List<Vertex> path = new ArrayList<>();

        for (Vertex v : G.vertices())
        {
            v.setColor(DiGraph.WHITE);
        }

        start.setColor(DiGraph.GRAY);
        path.add(start);
        extend(start, p, path, all);
        return all;
    }

    static void extend(Vertex last, float budget, List<Vertex> path, List<List<Vertex>> all)
    {
        for (Edge e : last.edges())
        {
            Vertex w = e.getEndPoint(last);

            if (w.getColor() == DiGraph.WHITE && e.getWeight() <= budget)
            {
                w.setColor(DiGraph.GRAY);
                path.add(w);
                all.add(new ArrayList<>(path));

                extend(w, budget - e.getWeight(), path, all);

                path.remove(path.size() - 1);
                w.setColor(DiGraph.WHITE);
            }
        }
    }
    // >>

    // <<task20
    static boolean isBipartite(Graph G)
    {
        Map<Vertex, Integer> side = new HashMap<>();

        for (Vertex v : G.vertices())
        {
            if (!side.containsKey(v))
            {
                side.put(v, 0);
                if (!paint(v, side))
                {
                    return false;
                }
            }
        }
        return true;
    }

    static boolean paint(Vertex v, Map<Vertex, Integer> side)
    {
        for (Vertex w : v.neighbors())
        {
            if (!side.containsKey(w))
            {
                side.put(w, 1 - side.get(v));
                if (!paint(w, side))
                {
                    return false;
                }
            }
            else if (side.get(w).equals(side.get(v)))
            {
                return false;
            }
        }
        return true;
    }
    // >>

    // <<bfs
    static List<Vertex> shortestByEdges(DiGraph G, Vertex start, Vertex end)
    {
        Map<Vertex, Vertex> parent = new HashMap<>();
        Queue<Vertex> queue = new LinkedQueue<>();

        for (Vertex v : G.vertices())
        {
            v.setColor(DiGraph.WHITE);
        }

        start.setColor(DiGraph.GRAY);
        queue.offer(start);

        while (!queue.isEmpty())
        {
            Vertex v = queue.poll();

            for (Vertex w : v.neighbors())
            {
                if (w.getColor() == DiGraph.WHITE)
                {
                    w.setColor(DiGraph.GRAY);
                    parent.put(w, v);
                    queue.offer(w);
                }
            }
            v.setColor(DiGraph.BLACK);
        }

        List<Vertex> path = new LinkedList<>();
        if (end != start && !parent.containsKey(end))
        {
            return path;
        }

        for (Vertex v = end; v != null; v = parent.get(v))
        {
            path.add(0, v);
        }
        return path;
    }
    // >>

    // <<dijkstra
    static Map<Vertex, Vertex> dijkstra(DiGraph G, Vertex start)
    {
        Map<Vertex, Vertex> parent = new HashMap<>();
        Map<Vertex, BTreeNode<Vertex>> place = new HashMap<>();
        AdjustablePriorityQueue<Vertex> queue = new AdjustablePriorityQueue<>();

        for (Vertex v : G.vertices())
        {
            v.setWeight(Float.POSITIVE_INFINITY);
            v.setColor(DiGraph.WHITE);
        }
        start.setWeight(0);

        for (Vertex v : G.vertices())
        {
            place.put(v, queue.offer(v));
        }

        while (!queue.isEmpty())
        {
            Vertex v = queue.poll();
            v.setColor(DiGraph.BLACK);

            for (Edge e : v.edges())
            {
                Vertex w = e.getEndPoint(v);
                float candidate = v.getWeight() + e.getWeight();

                if (w.getColor() != DiGraph.BLACK && candidate < w.getWeight())
                {
                    w.setWeight(candidate);
                    parent.put(w, v);
                    queue.improvePriority(place.get(w));
                }
            }
        }
        return parent;
    }
    // >>

    // <<bellman
    static void bellmanFord(DiGraph G, Vertex start)
    {
        for (Vertex v : G.vertices())
        {
            v.setWeight(Float.POSITIVE_INFINITY);
        }
        start.setWeight(0);

        int rounds = G.vertexCount() - 1;
        for (int round = 0; round < rounds; round++)
        {
            for (Vertex v : G.vertices())
            {
                if (v.getWeight() == Float.POSITIVE_INFINITY)
                {
                    continue;
                }

                for (Edge e : v.edges())
                {
                    Vertex w = e.getEndPoint(v);
                    float candidate = v.getWeight() + e.getWeight();

                    if (candidate < w.getWeight())
                    {
                        w.setWeight(candidate);
                    }
                }
            }
        }
    }
    // >>

    // <<floyd
    static float[][] floydWarshall(DiGraph G)
    {
        int n = G.vertexCount();
        float[][] d = new float[n][n];

        int number = 0;
        for (Vertex v : G.vertices())
        {
            v.setIndex(number);
            number++;
        }

        for (int i = 0; i < n; i++)
        {
            for (int j = 0; j < n; j++)
            {
                d[i][j] = (i == j) ? 0 : Float.POSITIVE_INFINITY;
            }
        }

        for (Vertex v : G.vertices())
        {
            for (Edge e : v.edges())
            {
                int from = v.getIndex();
                int to = e.getEndPoint(v).getIndex();

                if (e.getWeight() < d[from][to])
                {
                    d[from][to] = e.getWeight();
                }
            }
        }

        for (int k = 0; k < n; k++)
        {
            for (int i = 0; i < n; i++)
            {
                for (int j = 0; j < n; j++)
                {
                    if (d[i][k] + d[k][j] < d[i][j])
                    {
                        d[i][j] = d[i][k] + d[k][j];
                    }
                }
            }
        }
        return d;
    }
    // >>

    // <<kruskal
    static Map<Vertex, Vertex> leader = new HashMap<>();

    static Vertex find(Vertex v)
    {
        while (leader.get(v) != v)
        {
            leader.put(v, leader.get(leader.get(v)));
            v = leader.get(v);
        }
        return v;
    }

    static List<Edge> kruskal(Graph G)
    {
        List<Edge> all = new ArrayList<>();
        for (Edge e : G.edges())
        {
            all.add(e);
        }
        all.sort((a, b) -> Float.compare(a.getWeight(), b.getWeight()));

        leader.clear();
        for (Vertex v : G.vertices())
        {
            leader.put(v, v);
        }

        List<Edge> tree = new ArrayList<>();
        for (Edge e : all)
        {
            Vertex a = find(e.getStartPoint());
            Vertex b = find(e.getEndPoint());

            if (a != b)
            {
                leader.put(a, b);
                tree.add(e);
            }
        }
        return tree;
    }
    // >>

    // <<prim
    static List<Edge> prim(Graph G, Vertex start)
    {
        List<Edge> tree = new ArrayList<>();
        Map<Vertex, Edge> cheapest = new HashMap<>();
        Map<Vertex, BTreeNode<Vertex>> place = new HashMap<>();
        AdjustablePriorityQueue<Vertex> queue = new AdjustablePriorityQueue<>();

        for (Vertex v : G.vertices())
        {
            v.setWeight(Float.POSITIVE_INFINITY);
            v.setColor(Graph.WHITE);
        }
        start.setWeight(0);

        for (Vertex v : G.vertices())
        {
            place.put(v, queue.offer(v));
        }

        while (!queue.isEmpty())
        {
            Vertex v = queue.poll();
            v.setColor(Graph.BLACK);

            if (cheapest.containsKey(v))
            {
                tree.add(cheapest.get(v));
            }

            for (Edge e : v.edges())
            {
                Vertex w = e.getEndPoint(v);

                if (w.getColor() != Graph.BLACK && e.getWeight() < w.getWeight())
                {
                    w.setWeight(e.getWeight());
                    cheapest.put(w, e);
                    queue.improvePriority(place.get(w));
                }
            }
        }
        return tree;
    }
    // >>

    // <<articulation
    static int counter;
    static Map<Vertex, Integer> number = new HashMap<>();
    static Map<Vertex, Integer> low = new HashMap<>();
    static Set<Vertex> cuts = new HashSet<>();

    static Set<Vertex> articulationPoints(Graph G, Vertex root)
    {
        number.clear();
        low.clear();
        cuts.clear();
        counter = 0;

        int rootChildren = 0;
        counter++;
        number.put(root, counter);
        low.put(root, number.get(root));

        for (Vertex w : root.neighbors())
        {
            if (!number.containsKey(w))
            {
                rootChildren++;
                cutDfs(w, root);
            }
        }

        if (rootChildren >= 2)
        {
            cuts.add(root);
        }
        return cuts;
    }

    static void cutDfs(Vertex v, Vertex parent)
    {
        counter++;
        number.put(v, counter);
        low.put(v, number.get(v));

        for (Vertex w : v.neighbors())
        {
            if (w == parent)
            {
                continue;
            }

            if (!number.containsKey(w))
            {
                cutDfs(w, v);
                low.put(v, Math.min(low.get(v), low.get(w)));

                if (low.get(w) >= number.get(v) && number.get(v) != 1)
                {
                    cuts.add(v);
                }
            }
            else
            {
                low.put(v, Math.min(low.get(v), number.get(w)));
            }
        }
    }
    // >>

    // <<matching
    static Map<Vertex, Vertex> partner = new HashMap<>();

    static int maximumMatching(Collection<Vertex> left)
    {
        partner.clear();
        int size = 0;

        for (Vertex u : left)
        {
            Set<Vertex> visited = new HashSet<>();
            if (augment(u, visited))
            {
                size++;
            }
        }
        return size;
    }

    static boolean augment(Vertex u, Set<Vertex> visited)
    {
        for (Vertex r : u.neighbors())
        {
            if (!visited.add(r))
            {
                continue;
            }

            if (!partner.containsKey(r) || augment(partner.get(r), visited))
            {
                partner.put(r, u);
                return true;
            }
        }
        return false;
    }
    // >>

    // <<maxflow
    static int maxFlow(DiGraph G, Vertex source, Vertex sink)
    {
        int n = G.vertexCount();
        int[][] residual = new int[n][n];

        int number = 0;
        for (Vertex v : G.vertices())
        {
            v.setIndex(number);
            number++;
        }

        for (Vertex v : G.vertices())
        {
            for (Edge e : v.edges())
            {
                residual[v.getIndex()][e.getEndPoint().getIndex()] += (int) e.getWeight();
            }
        }

        int flow = 0;
        int s = source.getIndex();
        int t = sink.getIndex();

        while (true)
        {
            int[] parent = new int[n];
            Arrays.fill(parent, -1);
            parent[s] = s;

            Queue<Integer> queue = new LinkedQueue<>();
            queue.offer(s);

            while (!queue.isEmpty() && parent[t] == -1)
            {
                int u = queue.poll();

                for (int w = 0; w < n; w++)
                {
                    if (parent[w] == -1 && residual[u][w] > 0)
                    {
                        parent[w] = u;
                        queue.offer(w);
                    }
                }
            }

            if (parent[t] == -1)
            {
                return flow;
            }

            int bottleneck = Integer.MAX_VALUE;
            for (int v = t; v != s; v = parent[v])
            {
                bottleneck = Math.min(bottleneck, residual[parent[v]][v]);
            }

            for (int v = t; v != s; v = parent[v])
            {
                residual[parent[v]][v] -= bottleneck;
                residual[v][parent[v]] += bottleneck;
            }

            flow += bottleneck;
        }
    }
    // >>

    // ---------- tests (run against the real tra2017.jar) ----------
    static int made;
    static DiGraph buildDi(int n, float[][] es)
    {
        DiGraph g = new DiGraph();
        List<Vertex> vs = new ArrayList<>();
        for (int i = 0; i < n; i++) vs.add(g.addVertex(i));
        for (float[] e : es) vs.get((int) e[0]).addEdge(vs.get((int) e[1]), e.length > 2 ? e[2] : 1f);
        return g;
    }
    static Graph buildUn(int n, float[][] es)
    {
        Graph g = new Graph();
        List<Vertex> vs = new ArrayList<>();
        for (int i = 0; i < n; i++) vs.add(g.addVertex(i));
        for (float[] e : es) vs.get((int) e[0]).addEdge(vs.get((int) e[1]), e.length > 2 ? e[2] : 1f);
        return g;
    }
    static Vertex vx(AbstractGraph g, int i) { for (Vertex v : g.vertices()) if (v.getIndex() == i) return v; return null; }
    static List<Vertex> vl(AbstractGraph g) { List<Vertex> r = new ArrayList<>(); for (Vertex v : g.vertices()) r.add(v); return r; }
    static int fails = 0, oks = 0;
    static void check(String name, Object got, Object want)
    {
        String g = String.valueOf(got), w = String.valueOf(want);
        boolean ok = g.equals(w);
        if (ok) oks++; else fails++;
        System.out.println((ok ? "OK   " : "FAIL ") + name + " -> " + g + (ok ? "" : "   (wanted " + w + ")"));
    }
    static List<Integer> idx(Collection<Vertex> c)
    {
        List<Integer> r = new ArrayList<>();
        for (Vertex v : c) r.add(v.getIndex());
        Collections.sort(r);
        return r;
    }
    static List<Integer> seq(Collection<Vertex> c)
    {
        List<Integer> r = new ArrayList<>();
        for (Vertex v : c) r.add(v.getIndex());
        return r;
    }


    static void fuzz()
    {
        java.util.Random r = new java.util.Random(7);
        int bad = 0;
        for (int round = 0; round < 300; round++)
        {
            int n = 2 + r.nextInt(9);
            int m = r.nextInt(n * 3);
            float[][] es = new float[m][];
            for (int i = 0; i < m; i++)
            {
                int a = r.nextInt(n), b = r.nextInt(n);
                if (a == b) b = (b + 1) % n;
                es[i] = new float[]{a, b, 1 + r.nextInt(9)};
            }
            DiGraph g = buildDi(n, es);
            dijkstra(g, vx(g, 0));
            float[] dj = new float[n]; for (int i = 0; i < n; i++) dj[i] = vx(g, i).getWeight();
            bellmanFord(g, vx(g, 0));
            float[] bf = new float[n]; for (int i = 0; i < n; i++) bf[i] = vx(g, i).getWeight();
            float[][] fw = floydWarshall(g);
            for (int i = 0; i < n; i++) if (dj[i] != bf[i] || dj[i] != fw[0][i]) { bad++; System.out.println("shortest path mismatch round " + round); break; }

            // undirected connected graph for MST: chain plus random extras
            java.util.List<float[]> ue = new ArrayList<>();
            for (int i = 1; i < n; i++) ue.add(new float[]{i - 1, i, 1 + r.nextInt(20)});
            java.util.Set<String> seen = new HashSet<>();
            for (int i = 1; i < n; i++) seen.add((i - 1) + "-" + i);
            for (int i = 0; i < n; i++)
            {
                int a = r.nextInt(n), b = r.nextInt(n);
                if (a == b || seen.contains(Math.min(a, b) + "-" + Math.max(a, b)) || seen.contains(Math.max(a, b) + "-" + Math.min(a, b))) continue;
                seen.add(Math.min(a, b) + "-" + Math.max(a, b));
                ue.add(new float[]{a, b, 1 + r.nextInt(20)});
            }
            Graph un = buildUn(n, ue.toArray(new float[0][]));
            float kw = 0; for (Edge e : kruskal(un)) kw += e.getWeight();
            float pw = 0; java.util.List<Edge> pt = prim(un, vx(un, 0)); for (Edge e : pt) pw += e.getWeight();
            if (kw != pw || pt.size() != n - 1) { bad++; System.out.println("MST mismatch round " + round + " kruskal " + kw + " prim " + pw); }

            // articulation points by brute force: remove a vertex, test connectivity of the rest
            Set<Vertex> got = new HashSet<>(articulationPoints(un, vx(un, 0)));
            for (int skip = 0; skip < n; skip++)
            {
                java.util.List<float[]> rest = new ArrayList<>();
                for (float[] e : ue) if ((int) e[0] != skip && (int) e[1] != skip) rest.add(e);
                Graph h = buildUn(n, rest.toArray(new float[0][]));
                int start = (skip == 0) ? 1 : 0;
                if (n < 3) continue;
                int seenCount = 0;
                for (Vertex v : h.vertices()) v.setColor(Graph.WHITE);
                int[] cnt = new int[1];
                countReached(vx(h, start), cnt);
                boolean brute = cnt[0] < n - 1;
                boolean fast = got.contains(vx(un, skip));
                if (brute != fast) { bad++; System.out.println("articulation mismatch round " + round + " vertex " + skip); }
            }

            // matching versus max flow on a random bipartite graph
            int L = 1 + r.nextInt(5), R = 1 + r.nextInt(5);
            java.util.List<float[]> be = new ArrayList<>();
            for (int a = 0; a < L; a++) for (int b = 0; b < R; b++) if (r.nextInt(3) == 0) be.add(new float[]{a, L + b});
            DiGraph bg = buildDi(L + R, be.toArray(new float[0][]));
            int mm = maximumMatching(vl(bg).subList(0, L));
            DiGraph fg = new DiGraph();
            java.util.List<Vertex> fv = new ArrayList<>();
            for (int i = 0; i < L + R + 2; i++) fv.add(fg.addVertex(i));
            for (int a = 0; a < L; a++) fv.get(L + R).addEdge(fv.get(a), 1f);
            for (float[] e : be) fv.get((int) e[0]).addEdge(fv.get((int) e[1]), 1f);
            for (int b = 0; b < R; b++) fv.get(L + b).addEdge(fv.get(L + R + 1), 1f);
            int mf = maxFlow(fg, fv.get(L + R), fv.get(L + R + 1));
            if (mm != mf) { bad++; System.out.println("matching " + mm + " vs flow " + mf + " round " + round); }

            // cycle detection versus topological order validity
            if (!hasCycle(g))
            {
                java.util.List<Vertex> order = topologicalOrder(g);
                Map<Vertex, Integer> pos = new HashMap<>();
                for (int i = 0; i < order.size(); i++) pos.put(order.get(i), i);
                for (Vertex v : g.vertices()) for (Vertex x : v.neighbors()) if (pos.get(v) >= pos.get(x)) { bad++; System.out.println("topological order broken round " + round); }
            }
        }
        System.out.println("FUZZ: 300 random rounds, mismatches = " + bad);
    }

    public static void main(String[] args)
    {
        DiGraph g = buildDi(5, new float[][]{{0,1},{1,2},{0,3},{3,4},{4,3}});
        List<Vertex> V = vl(g);
        preOrder.clear(); postOrder.clear(); dfsAll(g);
        check("dfs pre", seq(preOrder), "[0, 1, 2, 3, 4]");
        check("dfs post", seq(postOrder), "[2, 1, 4, 3, 0]");
        check("task11 from 0", idx(setOfFollowers(g, V.get(0))), "[1, 2, 3, 4]");
        check("task11 from 2", idx(setOfFollowers(g, V.get(2))), "[]");
        check("task11 from 3", idx(setOfFollowers(g, V.get(3))), "[4]");
        check("task12 0->4", seq(somePath(g, V.get(0), V.get(4))), "[0, 3, 4]");
        check("task12 0->2", seq(somePath(g, V.get(0), V.get(2))), "[0, 1, 2]");
        check("task12 2->0 none", seq(somePath(g, V.get(2), V.get(0))), "[]");
        DiGraph d = buildDi(4, new float[][]{{0,1},{0,2},{2,3}});
        check("task12 dead end first", seq(somePath(d, vx(d,0), vx(d,3))), "[0, 2, 3]");
        check("task12 start=end", seq(somePath(d, vx(d,0), vx(d,0))), "[0]");

        check("cycle with 3<->4", hasCycle(g), true);
        DiGraph dag = buildDi(3, new float[][]{{0,1},{1,2},{0,2}});
        check("cycle in DAG", hasCycle(dag), false);
        check("topological", seq(topologicalOrder(dag)), "[0, 1, 2]");

        DiGraph ring = buildDi(3, new float[][]{{0,1},{1,2},{2,0}});
        DiGraph ringRev = buildDi(3, new float[][]{{1,0},{2,1},{0,2}});
        check("strongly connected ring", stronglyConnected(ring, ringRev, vx(ring,0), vx(ringRev,0)), true);
        DiGraph line = buildDi(3, new float[][]{{0,1},{1,2}});
        DiGraph lineRev = buildDi(3, new float[][]{{1,0},{2,1}});
        check("strongly connected line", stronglyConnected(line, lineRev, vx(line,0), vx(lineRev,0)), false);

        DiGraph f = buildDi(10, new float[][]{{0,1},{0,2},{3,4},{5,6},{7,6},{8,9},{9,8}});
        check("X4 tree components", countTreeComponents(f), 2);

        DiGraph w = buildDi(4, new float[][]{{0,2,5},{0,1,2},{1,2,2},{2,3,1}});
        check("task15 k=4", idx(nearVertices(w, vx(w,0), 4)), "[1, 2]");
        check("task15 k=5", idx(nearVertices(w, vx(w,0), 5)), "[1, 2, 3]");
        check("task15 dijkstra k=4", idx(nearViaDijkstra(w, vx(w,0), 4)), "[1, 2]");
        check("task15 dijkstra k=5", idx(nearViaDijkstra(w, vx(w,0), 5)), "[1, 2, 3]");
        check("task15 k=1", idx(nearVertices(w, vx(w,0), 1)), "[]");

        Graph u = buildUn(6, new float[][]{{0,1},{2,3}});
        connectGraph(u);
        int ec = 0; for (Edge e : u.edges()) ec++;
        check("task16 edges after", ec, 2 + 3);
        check("task16 now connected", reachesAll(u, vx(u,0)), true);

        DiGraph p = buildDi(3, new float[][]{{0,1,1},{0,2,2},{1,2,1},{2,0,1}});
        List<List<Integer>> ps = new ArrayList<>();
        for (List<Vertex> x : pathsWithinWeight(p, vx(p,0), 3)) ps.add(seq(x));
        check("X5 p=3", ps, "[[0, 1], [0, 1, 2], [0, 2]]");
        ps.clear();
        for (List<Vertex> x : pathsWithinWeight(p, vx(p,0), 1)) ps.add(seq(x));
        check("X5 p=1", ps, "[[0, 1]]");

        Graph c4 = buildUn(4, new float[][]{{0,1},{1,2},{2,3},{3,0}});
        Graph c3 = buildUn(3, new float[][]{{0,1},{1,2},{2,0}});
        Graph mix = buildUn(7, new float[][]{{0,1},{2,3},{3,4},{4,2}});
        check("bipartite 4-cycle", isBipartite(c4), true);
        check("bipartite triangle", isBipartite(c3), false);
        check("bipartite second component odd", isBipartite(mix), false);

        check("bfs 0->4", seq(shortestByEdges(g, V.get(0), V.get(4))), "[0, 3, 4]");

        DiGraph dj = buildDi(4, new float[][]{{0,1,4},{0,2,1},{2,1,2},{1,3,1},{2,3,5}});
        Map<Vertex, Vertex> par = dijkstra(dj, vx(dj,0));
        List<Float> dd = new ArrayList<>();
        for (Vertex v : dj.vertices()) dd.add(v.getWeight());
        check("dijkstra distances (vertex weights)", dd, "[0.0, 3.0, 1.0, 4.0]");
        check("dijkstra parent of 1, 3", par.get(vx(dj,1)).getIndex() + "," + par.get(vx(dj,3)).getIndex(), "2,1");
        bellmanFord(dj, vx(dj,0));
        dd.clear(); for (Vertex v : dj.vertices()) dd.add(v.getWeight());
        check("bellman-ford", dd, "[0.0, 3.0, 1.0, 4.0]");
        DiGraph neg = buildDi(3, new float[][]{{0,1,4},{0,2,5},{2,1,-3}});
        bellmanFord(neg, vx(neg,0));
        check("bellman-ford negative edge", vx(neg,1).getWeight(), 2.0f);
        check("floyd row 0", Arrays.toString(floydWarshall(dj)[0]), "[0.0, 3.0, 1.0, 4.0]");

        Graph mst = buildUn(4, new float[][]{{0,1,1},{1,2,2},{0,2,3},{2,3,4},{1,3,5}});
        float kw = 0; for (Edge e : kruskal(mst)) kw += e.getWeight();
        float pw = 0; for (Edge e : prim(mst, vx(mst,0))) pw += e.getWeight();
        check("kruskal weight", kw, 7.0f);
        check("prim weight", pw, 7.0f);
        check("prim edge count", prim(mst, vx(mst,0)).size(), 3);

        Graph art = buildUn(5, new float[][]{{0,1},{1,2},{2,0},{1,3},{3,4}});
        check("articulation", new TreeSet<>(idx(articulationPoints(art, vx(art,0)))), "[1, 3]");
        Graph star = buildUn(3, new float[][]{{0,1},{0,2}});
        check("articulation root", idx(articulationPoints(star, vx(star,0))), "[0]");
        Graph cyc = buildUn(4, new float[][]{{0,1},{1,2},{2,3},{3,0}});
        check("articulation none", idx(articulationPoints(cyc, vx(cyc,0))), "[]");

        DiGraph bp = buildDi(6, new float[][]{{0,3},{0,4},{1,3},{2,4}});
        List<Vertex> left = vl(bp).subList(0, 3);
        check("matching 2", maximumMatching(left), 2);
        vx(bp,0).addEdge(vx(bp,5), 1f);
        check("matching 3", maximumMatching(left), 3);

        DiGraph fl = buildDi(4, new float[][]{{0,1,3},{0,2,2},{1,2,1},{1,3,2},{2,3,3}});
        check("max flow", maxFlow(fl, vx(fl,0), vx(fl,3)), 5);

        fuzz();
        System.out.println("RESULT: " + oks + " passed, " + fails + " failed");
    }
}
