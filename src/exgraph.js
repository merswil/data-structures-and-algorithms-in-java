/* Graph exercises written with the course library (fi.uef.cs.tra: DiGraph, Graph, Vertex, Edge).
   SPEC: how the graph reaches the method.  g: 'D' = DiGraph, 'U' = Graph.  k: how the old test data describes it
   ('adj' lists, 'edges' [u,v,w], 'bip' bipartite lists).  vs: names of the int parameters that become Vertex parameters.
   Vertices are created in the order 0 .. n-1; v.getIndex() is the vertex number, v.getLabel() the same as text. */
var SPEC = {
reach: {g:'D', k:'adj', vs:['start']}, cyc: {g:'D', k:'adj'}, bip: {g:'U', k:'adj'}, bfs: {g:'D', k:'adj', vs:['start']},
topo: {g:'D', k:'adj'}, comp: {g:'U', k:'adj'}, art: {g:'U', k:'adj'}, dij: {g:'D', k:'edges', vs:['src']},
close: {g:'D', k:'edges', vs:['v']}, mst: {g:'U', k:'edges'}, flow: {g:'D', k:'edges', vs:['s','t']}, match: {g:'U', k:'bip'},
tomat: {g:'D', k:'adj'}, indeg: {g:'D', k:'adj'}, istree: {g:'U', k:'adj'}, dfspre: {g:'D', k:'adj', vs:['start']},
path: {g:'D', k:'adj', vs:['s','t']}, fin: {g:'D', k:'adj'}, rev: {g:'D', k:'adj', ret:'DiGraph'}, scc: {g:'D', k:'adj'},
bell: {g:'D', k:'edges', vs:['src']}, within: {g:'D', k:'edges', vs:['src']}, floyd: {g:'D', k:'edges'}, clos: {g:'D', k:'adj'},
cut: {g:'U', k:'edges'}, lvl: {g:'D', k:'adj', vs:['start']}, bridge: {g:'U', k:'adj'}, bicon: {g:'U', k:'adj'},
perf: {g:'U', k:'perf'}, disj: {g:'D', k:'edges', vs:['s','t']},
apaths: {g:'D', k:'adj', vs:['s','t']}, conn: {g:'U', k:'adj'}, npaths: {g:'D', k:'adj', vs:['s','t']}, sconn: {g:'D', k:'adj'}, sdist: {g:'D', k:'edges', vs:['s','t']},
ccirc: {g:'D', k:'edges', vs:['v']}, isart: {g:'U', k:'adj', vs:['v']}
};
var SOL = {
reach: `static int reachableCount(DiGraph G, Vertex start) {
    for (Vertex v : G.vertices())
        v.setColor(DiGraph.WHITE);
    return visit(start);
}
static int visit(Vertex v) {
    v.setColor(DiGraph.GRAY);
    int count = 1;
    for (Vertex w : v.neighbors())
        if (w.getColor() == DiGraph.WHITE)
            count += visit(w);
    return count;
}`,
cyc: `static boolean hasCycle(DiGraph G) {
    for (Vertex v : G.vertices())
        v.setColor(DiGraph.WHITE);
    for (Vertex v : G.vertices())
        if (v.getColor() == DiGraph.WHITE && visit(v))
            return true;
    return false;
}
static boolean visit(Vertex v) {
    v.setColor(DiGraph.GRAY);  // on the recursion stack
    for (Vertex w : v.neighbors()) {
        if (w.getColor() == DiGraph.GRAY)
            return true;  // back edge: a cycle
        if (w.getColor() == DiGraph.WHITE && visit(w))
            return true;
    }
    v.setColor(DiGraph.BLACK);  // finished
    return false;
}`,
bip: `static boolean isBipartite(Graph G) {
    for (Vertex v : G.vertices())
        v.setColor(Graph.WHITE);
    for (Vertex s : G.vertices()) {
        if (s.getColor() != Graph.WHITE)
            continue;
        s.setColor(Graph.RED);
        ArrayDeque<Vertex> queue = new ArrayDeque<>();
        queue.add(s);
        while (!queue.isEmpty()) {
            Vertex v = queue.remove();
            for (Vertex w : v.neighbors()) {
                if (w.getColor() == Graph.WHITE) {
                    w.setColor(v.getColor() == Graph.RED ? Graph.BLUE : Graph.RED);
                    queue.add(w);
                } else if (w.getColor() == v.getColor())
                    return false;  // both ends in the same group
            }
        }
    }
    return true;
}`,
bfs: `static int[] bfsDistances(DiGraph G, Vertex start) {
    int[] dist = new int[G.size()];
    Arrays.fill(dist, -1);
    dist[start.getIndex()] = 0;
    ArrayDeque<Vertex> queue = new ArrayDeque<>();
    queue.add(start);
    while (!queue.isEmpty()) {
        Vertex v = queue.remove();
        for (Vertex w : v.neighbors())
            if (dist[w.getIndex()] == -1) {
                dist[w.getIndex()] = dist[v.getIndex()] + 1;
                queue.add(w);
            }
    }
    return dist;
}`,
topo: `static int[] topoOrder(DiGraph G) {
    int n = G.size();
    int[] indeg = new int[n];
    for (Edge e : G.edges())
        indeg[e.getEndPoint().getIndex()]++;
    Vertex[] byIndex = new Vertex[n];
    for (Vertex v : G.vertices())
        byIndex[v.getIndex()] = v;
    TreeSet<Integer> ready = new TreeSet<>();  // smallest number first
    for (int i = 0; i < n; i++)
        if (indeg[i] == 0)
            ready.add(i);
    int[] order = new int[n];
    int k = 0;
    while (!ready.isEmpty()) {
        int u = ready.pollFirst();
        order[k++] = u;
        for (Vertex w : byIndex[u].neighbors())
            if (--indeg[w.getIndex()] == 0)
                ready.add(w.getIndex());
    }
    return k == n ? order : new int[0];  // a cycle leaves vertices unprocessed
}`,
comp: `static int countComponents(Graph G) {
    for (Vertex v : G.vertices())
        v.setColor(Graph.WHITE);
    int count = 0;
    for (Vertex v : G.vertices())
        if (v.getColor() == Graph.WHITE) {
            count++;
            visit(v);
        }
    return count;
}
static void visit(Vertex v) {
    v.setColor(Graph.BLACK);
    for (Vertex w : v.neighbors())
        if (w.getColor() == Graph.WHITE)
            visit(w);
}`,
art: `static int[] articulationPoints(Graph G) {
    int n = G.size();
    int[] num = new int[n], low = new int[n], clock = new int[1];
    boolean[] isAp = new boolean[n];
    for (Vertex v : G.vertices())
        if (num[v.getIndex()] == 0)
            dfs(v, null, num, low, clock, isAp);
    List<Integer> out = new ArrayList<>();
    for (int i = 0; i < n; i++)
        if (isAp[i])
            out.add(i);
    int[] r = new int[out.size()];
    for (int i = 0; i < r.length; i++)
        r[i] = out.get(i);
    return r;
}
static void dfs(Vertex v, Vertex parent, int[] num, int[] low, int[] clock, boolean[] isAp) {
    int vi = v.getIndex(), children = 0;
    num[vi] = low[vi] = ++clock[0];
    for (Vertex w : v.neighbors()) {
        int wi = w.getIndex();
        if (w == parent)
            continue;
        if (num[wi] == 0) {
            children++;
            dfs(w, v, num, low, clock, isAp);
            low[vi] = Math.min(low[vi], low[wi]);
            if (parent != null && low[wi] >= num[vi])
                isAp[vi] = true;
        } else
            low[vi] = Math.min(low[vi], num[wi]);
    }
    if (parent == null && children > 1)
        isAp[vi] = true;
}`,
dij: `static int[] dijkstra(DiGraph G, Vertex src) {
    int n = G.size(), INF = Integer.MAX_VALUE;
    int[] dist = new int[n];
    Arrays.fill(dist, INF);
    boolean[] done = new boolean[n];
    Vertex[] byIndex = new Vertex[n];
    for (Vertex v : G.vertices())
        byIndex[v.getIndex()] = v;
    dist[src.getIndex()] = 0;
    for (int round = 0; round < n; round++) {
        int u = -1;
        for (int i = 0; i < n; i++)
            if (!done[i] && dist[i] != INF && (u == -1 || dist[i] < dist[u]))
                u = i;
        if (u == -1)
            break;
        done[u] = true;
        for (Edge e : byIndex[u].edges()) {
            int w = e.getEndPoint().getIndex(), cost = (int) e.getWeight();
            if (dist[u] + cost < dist[w])
                dist[w] = dist[u] + cost;
        }
    }
    for (int i = 0; i < n; i++)
        if (dist[i] == INF)
            dist[i] = -1;
    return dist;
}`,
close: `static int[] closeCircle(DiGraph G, Vertex v, int z) {
    int n = G.size(), INF = Integer.MAX_VALUE;
    int[] dist = new int[n];
    Arrays.fill(dist, INF);
    boolean[] done = new boolean[n];
    Vertex[] byIndex = new Vertex[n];
    for (Vertex x : G.vertices())
        byIndex[x.getIndex()] = x;
    dist[v.getIndex()] = 0;
    for (int round = 0; round < n; round++) {
        int u = -1;
        for (int i = 0; i < n; i++)
            if (!done[i] && dist[i] != INF && (u == -1 || dist[i] < dist[u]))
                u = i;
        if (u == -1)
            break;
        done[u] = true;
        for (Edge e : byIndex[u].edges()) {
            int w = e.getEndPoint().getIndex(), cost = (int) e.getWeight();
            if (dist[u] + cost < dist[w])
                dist[w] = dist[u] + cost;
        }
    }
    List<Integer> out = new ArrayList<>();
    for (int i = 0; i < n; i++)
        if (dist[i] <= z)
            out.add(i);
    int[] r = new int[out.size()];
    for (int i = 0; i < r.length; i++)
        r[i] = out.get(i);
    return r;
}`,
mst: `static int mstWeight(Graph G) {
    int n = G.size();
    List<Edge> edges = new ArrayList<>();
    for (Edge e : G.edges())
        edges.add(e);
    Collections.sort(edges, new Comparator<Edge>() {
        public int compare(Edge a, Edge b) {
            return Float.compare(a.getWeight(), b.getWeight());
        }
    });
    int[] parent = new int[n];
    for (int i = 0; i < n; i++)
        parent[i] = i;
    int total = 0, used = 0;
    for (Edge e : edges) {
        int a = find(parent, e.getStartPoint().getIndex()), b = find(parent, e.getEndPoint().getIndex());
        if (a != b) {
            parent[a] = b;
            total += (int) e.getWeight();
            used++;
        }
    }
    return used == n - 1 ? total : -1;
}
static int find(int[] parent, int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}`,
flow: `static int maxFlow(DiGraph G, Vertex s, Vertex t) {
    int n = G.size();
    int[][] cap = new int[n][n];
    for (Edge e : G.edges())
        cap[e.getStartPoint().getIndex()][e.getEndPoint().getIndex()] += (int) e.getWeight();
    int src = s.getIndex(), snk = t.getIndex(), total = 0;
    while (true) {
        int[] pred = new int[n];
        Arrays.fill(pred, -1);
        pred[src] = src;
        ArrayDeque<Integer> queue = new ArrayDeque<>();
        queue.add(src);
        while (!queue.isEmpty() && pred[snk] == -1) {
            int u = queue.remove();
            for (int v = 0; v < n; v++)
                if (pred[v] == -1 && cap[u][v] > 0) {
                    pred[v] = u;
                    queue.add(v);
                }
        }
        if (pred[snk] == -1)
            return total;
        int push = Integer.MAX_VALUE;
        for (int v = snk; v != src; v = pred[v])
            push = Math.min(push, cap[pred[v]][v]);
        for (int v = snk; v != src; v = pred[v]) {
            cap[pred[v]][v] -= push;
            cap[v][pred[v]] += push;
        }
        total += push;
    }
}`,
match: `static int maxMatching(Graph G, int L) {
    // vertices 0 .. L-1 are the left side, vertices L .. n-1 the right side
    int n = G.size();
    Vertex[] byIndex = new Vertex[n];
    for (Vertex v : G.vertices())
        byIndex[v.getIndex()] = v;
    int[] matchOf = new int[n];  // matchOf[r] = left vertex matched to right vertex r
    Arrays.fill(matchOf, -1);
    int size = 0;
    for (int x = 0; x < L; x++)
        if (augment(byIndex[x], new boolean[n], matchOf, byIndex))
            size++;
    return size;
}
static boolean augment(Vertex x, boolean[] seen, int[] matchOf, Vertex[] byIndex) {
    for (Vertex y : x.neighbors()) {
        int yi = y.getIndex();
        if (seen[yi])
            continue;
        seen[yi] = true;
        if (matchOf[yi] == -1 || augment(byIndex[matchOf[yi]], seen, matchOf, byIndex)) {
            matchOf[yi] = x.getIndex();
            return true;
        }
    }
    return false;
}`,
tomat: `static int[][] toMatrix(DiGraph G) {
    int n = G.size();
    int[][] m = new int[n][n];
    for (Edge e : G.edges())
        m[e.getStartPoint().getIndex()][e.getEndPoint().getIndex()] = 1;
    return m;
}`,
indeg: `static int[][] degrees(DiGraph G) {
    int n = G.size();
    int[] inDeg = new int[n], outDeg = new int[n];
    for (Edge e : G.edges()) {
        outDeg[e.getStartPoint().getIndex()]++;
        inDeg[e.getEndPoint().getIndex()]++;
    }
    return new int[][] {inDeg, outDeg};
}`,
istree: `static boolean isTree(Graph G) {
    int n = G.size(), edges = 0;
    for (Edge e : G.edges())
        edges++;
    if (edges != n - 1)
        return false;
    for (Vertex v : G.vertices())
        v.setColor(Graph.WHITE);
    return visit(G.firstVertex()) == n;
}
static int visit(Vertex v) {
    v.setColor(Graph.BLACK);
    int count = 1;
    for (Vertex w : v.neighbors())
        if (w.getColor() == Graph.WHITE)
            count += visit(w);
    return count;
}`,
dfspre: `static int[] dfsOrder(DiGraph G, Vertex start) {
    for (Vertex v : G.vertices())
        v.setColor(DiGraph.WHITE);
    List<Integer> order = new ArrayList<>();
    visit(start, order);
    int[] r = new int[order.size()];
    for (int i = 0; i < r.length; i++)
        r[i] = order.get(i);
    return r;
}
static void visit(Vertex v, List<Integer> order) {
    v.setColor(DiGraph.GRAY);
    order.add(v.getIndex());  // first visit: pre-order
    for (Vertex w : v.neighbors())
        if (w.getColor() == DiGraph.WHITE)
            visit(w, order);
    v.setColor(DiGraph.BLACK);
}`,
path: `static boolean hasPath(DiGraph G, Vertex s, Vertex t) {
    for (Vertex v : G.vertices())
        v.setColor(DiGraph.WHITE);
    visit(s);
    return t.getColor() != DiGraph.WHITE;
}
static void visit(Vertex v) {
    v.setColor(DiGraph.BLACK);
    for (Vertex w : v.neighbors())
        if (w.getColor() == DiGraph.WHITE)
            visit(w);
}`,
fin: `static int[] finishOrder(DiGraph G) {
    for (Vertex v : G.vertices())
        v.setColor(DiGraph.WHITE);
    List<Integer> out = new ArrayList<>();
    for (Vertex v : G.vertices())
        if (v.getColor() == DiGraph.WHITE)
            visit(v, out);
    int[] r = new int[out.size()];
    for (int i = 0; i < r.length; i++)
        r[i] = out.get(i);
    return r;
}
static void visit(Vertex v, List<Integer> out) {
    v.setColor(DiGraph.GRAY);
    for (Vertex w : v.neighbors())
        if (w.getColor() == DiGraph.WHITE)
            visit(w, out);
    v.setColor(DiGraph.BLACK);
    out.add(v.getIndex());  // finished: all neighbours done
}`,
rev: `static DiGraph reverseGraph(DiGraph G) {
    DiGraph R = new DiGraph();
    Vertex[] copy = new Vertex[G.size()];
    for (Vertex v : G.vertices()) {  // same vertices, same numbering
        Vertex c = R.addVertex(v.getLabel());
        c.setIndex(v.getIndex());
        copy[v.getIndex()] = c;
    }
    for (Edge e : G.edges())  // every edge turned around
        copy[e.getEndPoint().getIndex()].addEdge(copy[e.getStartPoint().getIndex()]);
    return R;
}`,
scc: `static int sccCount(DiGraph G) {
    int n = G.size();
    for (Vertex v : G.vertices())
        v.setColor(DiGraph.WHITE);
    List<Vertex> order = new ArrayList<>();  // pass 1: finishing order
    for (Vertex v : G.vertices())
        if (v.getColor() == DiGraph.WHITE)
            finish(v, order);
    DiGraph R = new DiGraph();  // the reversed graph
    Vertex[] copy = new Vertex[n];
    for (Vertex v : G.vertices()) {
        copy[v.getIndex()] = R.addVertex(v.getLabel());
        copy[v.getIndex()].setIndex(v.getIndex());
    }
    for (Edge e : G.edges())
        copy[e.getEndPoint().getIndex()].addEdge(copy[e.getStartPoint().getIndex()]);
    for (Vertex v : R.vertices())
        v.setColor(DiGraph.WHITE);
    int count = 0;  // pass 2: decreasing finishing time
    for (int i = order.size() - 1; i >= 0; i--) {
        Vertex v = copy[order.get(i).getIndex()];
        if (v.getColor() == DiGraph.WHITE) {
            count++;
            mark(v);
        }
    }
    return count;
}
static void finish(Vertex v, List<Vertex> order) {
    v.setColor(DiGraph.GRAY);
    for (Vertex w : v.neighbors())
        if (w.getColor() == DiGraph.WHITE)
            finish(w, order);
    v.setColor(DiGraph.BLACK);
    order.add(v);
}
static void mark(Vertex v) {
    v.setColor(DiGraph.BLACK);
    for (Vertex w : v.neighbors())
        if (w.getColor() == DiGraph.WHITE)
            mark(w);
}`,
bell: `static Object bellmanFord(DiGraph G, Vertex src) {
    final int INF = Integer.MAX_VALUE;
    int n = G.size();
    int[] dist = new int[n];
    Arrays.fill(dist, INF);
    dist[src.getIndex()] = 0;
    for (int round = 0; round < n - 1; round++)
        for (Edge e : G.edges()) {
            int u = e.getStartPoint().getIndex(), v = e.getEndPoint().getIndex(), w = (int) e.getWeight();
            if (dist[u] != INF && dist[u] + w < dist[v])
                dist[v] = dist[u] + w;
        }
    for (Edge e : G.edges()) {
        int u = e.getStartPoint().getIndex(), v = e.getEndPoint().getIndex(), w = (int) e.getWeight();
        if (dist[u] != INF && dist[u] + w < dist[v])
            return "negative cycle";
    }
    return dist;  // unreachable vertices stay Integer.MAX_VALUE
}`,
within: `static int countWithin(DiGraph G, Vertex src, int limit) {
    int n = G.size();
    long[] dist = new long[n];
    Arrays.fill(dist, Long.MAX_VALUE / 4);
    dist[src.getIndex()] = 0;
    for (int round = 0; round < n; round++)
        for (Edge e : G.edges()) {
            int u = e.getStartPoint().getIndex(), v = e.getEndPoint().getIndex();
            if (dist[u] + (int) e.getWeight() < dist[v])
                dist[v] = dist[u] + (int) e.getWeight();
        }
    int count = 0;
    for (long d : dist)
        if (d <= limit)
            count++;
    return count;
}`,
floyd: `static int[][] floydWarshall(DiGraph G) {
    final int INF = Integer.MAX_VALUE;
    int n = G.size();
    int[][] D = new int[n][n];
    for (int i = 0; i < n; i++) {
        Arrays.fill(D[i], INF);
        D[i][i] = 0;
    }
    for (Edge e : G.edges()) {
        int u = e.getStartPoint().getIndex(), v = e.getEndPoint().getIndex(), w = (int) e.getWeight();
        if (w < D[u][v])
            D[u][v] = w;
    }
    for (int k = 0; k < n; k++)
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++)
                if (D[i][k] != INF && D[k][j] != INF && D[i][k] + D[k][j] < D[i][j])
                    D[i][j] = D[i][k] + D[k][j];
    return D;  // unreachable pairs stay Integer.MAX_VALUE
}`,
clos: `static int[][] transitiveClosure(DiGraph G) {
    int n = G.size();
    int[][] R = new int[n][n];
    for (int i = 0; i < n; i++)
        R[i][i] = 1;
    for (Edge e : G.edges())
        R[e.getStartPoint().getIndex()][e.getEndPoint().getIndex()] = 1;
    for (int k = 0; k < n; k++)
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++)
                if (R[i][k] == 1 && R[k][j] == 1)
                    R[i][j] = 1;
    return R;
}`,
cut: `static int lightestCrossing(Graph G, int[] S) {
    Set<Integer> inS = new HashSet<>();
    for (int v : S)
        inS.add(v);
    int best = -1;
    for (Edge e : G.edges()) {
        boolean a = inS.contains(e.getStartPoint().getIndex()), b = inS.contains(e.getEndPoint().getIndex());
        int w = (int) e.getWeight();
        if (a != b && (best == -1 || w < best))
            best = w;
    }
    return best;
}`,
lvl: `static int[] levelSizes(DiGraph G, Vertex start) {
    int[] dist = new int[G.size()];
    Arrays.fill(dist, -1);
    dist[start.getIndex()] = 0;
    ArrayDeque<Vertex> queue = new ArrayDeque<>();
    queue.add(start);
    int maxD = 0;
    while (!queue.isEmpty()) {
        Vertex v = queue.remove();
        for (Vertex w : v.neighbors())
            if (dist[w.getIndex()] == -1) {
                dist[w.getIndex()] = dist[v.getIndex()] + 1;
                maxD = Math.max(maxD, dist[w.getIndex()]);
                queue.add(w);
            }
    }
    int[] sizes = new int[maxD + 1];
    for (int d : dist)
        if (d >= 0)
            sizes[d]++;
    return sizes;
}`,
bridge: `static int[][] findBridges(Graph G) {
    int n = G.size();
    int[] num = new int[n], low = new int[n], clock = new int[1];
    List<int[]> out = new ArrayList<>();
    for (Vertex v : G.vertices())
        if (num[v.getIndex()] == 0)
            dfs(v, null, num, low, clock, out);
    Collections.sort(out, new Comparator<int[]>() {
        public int compare(int[] a, int[] b) {
            return a[0] != b[0] ? a[0] - b[0] : a[1] - b[1];
        }
    });
    return out.toArray(new int[0][]);
}
static void dfs(Vertex v, Vertex parent, int[] num, int[] low, int[] clock, List<int[]> out) {
    int vi = v.getIndex();
    num[vi] = low[vi] = ++clock[0];
    for (Vertex w : v.neighbors()) {
        int wi = w.getIndex();
        if (w == parent)
            continue;
        if (num[wi] == 0) {
            dfs(w, v, num, low, clock, out);
            low[vi] = Math.min(low[vi], low[wi]);
            if (low[wi] > num[vi])
                out.add(new int[] {Math.min(vi, wi), Math.max(vi, wi)});
        } else
            low[vi] = Math.min(low[vi], num[wi]);
    }
}`,
bicon: `static boolean isBiconnected(Graph G) {
    int n = G.size();
    if (n < 3)
        return false;
    Vertex[] byIndex = new Vertex[n];
    for (Vertex v : G.vertices())
        byIndex[v.getIndex()] = v;
    for (int skip = -1; skip < n; skip++) {  // skip = -1: plain connectivity
        for (Vertex v : G.vertices())
            v.setColor(Graph.WHITE);
        if (skip >= 0)
            byIndex[skip].setColor(Graph.BLACK);  // pretend this vertex is removed
        Vertex start = byIndex[skip == 0 ? 1 : 0];
        int count = reach(start);
        if (count != (skip == -1 ? n : n - 1))
            return false;
    }
    return true;
}
static int reach(Vertex v) {
    v.setColor(Graph.BLACK);
    int count = 1;
    for (Vertex w : v.neighbors())
        if (w.getColor() == Graph.WHITE)
            count += reach(w);
    return count;
}`,
perf: `static boolean hasPerfectMatching(Graph G, int n) {
    // vertices 0 .. n-1 are the left side, n .. 2n-1 the right side
    Vertex[] byIndex = new Vertex[2 * n];
    for (Vertex v : G.vertices())
        byIndex[v.getIndex()] = v;
    int[] matchOf = new int[2 * n];
    Arrays.fill(matchOf, -1);
    for (int x = 0; x < n; x++)
        if (!augment(byIndex[x], new boolean[2 * n], matchOf, byIndex))
            return false;
    return true;
}
static boolean augment(Vertex x, boolean[] seen, int[] matchOf, Vertex[] byIndex) {
    for (Vertex y : x.neighbors()) {
        int yi = y.getIndex();
        if (seen[yi])
            continue;
        seen[yi] = true;
        if (matchOf[yi] == -1 || augment(byIndex[matchOf[yi]], seen, matchOf, byIndex)) {
            matchOf[yi] = x.getIndex();
            return true;
        }
    }
    return false;
}`,
disj: `static int edgeDisjointPaths(DiGraph G, Vertex s, Vertex t) {
    int n = G.size();
    int[][] cap = new int[n][n];  // every edge has capacity 1 (parallel edges add up)
    for (Edge e : G.edges())
        cap[e.getStartPoint().getIndex()][e.getEndPoint().getIndex()]++;
    int src = s.getIndex(), snk = t.getIndex(), flow = 0;
    while (true) {
        int[] pred = new int[n];
        Arrays.fill(pred, -1);
        pred[src] = src;
        ArrayDeque<Integer> queue = new ArrayDeque<>();
        queue.add(src);
        while (!queue.isEmpty() && pred[snk] == -1) {
            int u = queue.remove();
            for (int v = 0; v < n; v++)
                if (pred[v] == -1 && cap[u][v] > 0) {
                    pred[v] = u;
                    queue.add(v);
                }
        }
        if (pred[snk] == -1)
            return flow;
        for (int v = snk; v != src; v = pred[v]) {
            cap[pred[v]][v]--;
            cap[v][pred[v]]++;
        }
        flow++;
    }
}`,
conn: `// Is the undirected graph connected?  Cost: Θ(V + E)
static boolean isConnected(Graph G) {
    // Base colouring: WHITE means "not visited yet"
    for (Vertex v : G.vertices()) {
        v.setColor(Graph.WHITE);
    }
    // One search from the first vertex: connected exactly when it reaches all n vertices
    return visit(G.firstVertex()) == G.size();
}
static int visit(Vertex v) {
    v.setColor(Graph.BLACK);  // visited
    int count = 1;  // this vertex itself
    for (Vertex w : v.neighbors()) {
        if (w.getColor() == Graph.WHITE) {
            count += visit(w);  // add everything reached through w
        }
    }
    return count;
}`,
apaths: `// List all paths in a DAG.  Cost: Θ(number of paths · path length), the answer itself can be that large
static int[][] allPaths(DiGraph G, Vertex s, Vertex t) {
    ArrayList<int[]> result = new ArrayList<int[]>();  // the finished paths
    ArrayList<Integer> path = new ArrayList<Integer>();  // the path we are building now
    path.add(s.getIndex());
    extend(s, t, path, result);
    return result.toArray(new int[0][]);
}
static void extend(Vertex v, Vertex t, ArrayList<Integer> path, ArrayList<int[]> result) {
    if (v == t) {
        // Reached t: copy the current path (the list keeps changing, so we need a copy)
        int[] copy = new int[path.size()];
        for (int i = 0; i < copy.length; i++) {
            copy[i] = path.get(i);
        }
        result.add(copy);
        return;
    }
    for (Vertex w : v.neighbors()) {
        path.add(w.getIndex());  // step to w
        extend(w, t, path, result);
        path.remove(path.size() - 1);  // step back (backtracking), then try the next neighbour
    }
}`,
npaths: `// Count the paths in a DAG.  Cost: Θ(number of paths); Θ(V + E) if each vertex's answer is stored (memoization)
static int countPaths(DiGraph G, Vertex s, Vertex t) {
    // A path from t to t is the path with no edges
    if (s == t) {
        return 1;
    }
    // Every path starts with an edge to some neighbour w, then continues from w to t
    int total = 0;
    for (Vertex w : s.neighbors()) {
        total += countPaths(G, w, t);
    }
    return total;
}`,
sconn: `// Is the directed graph strongly connected?  Cost: Θ(V + E)
static boolean isStronglyConnected(DiGraph G) {
    int n = G.size();
    // Idea: if the first vertex reaches everybody, and everybody reaches the first vertex,
    // then any two vertices are connected through it.
    // Step 1: can the first vertex reach every vertex of G?
    for (Vertex v : G.vertices()) {
        v.setColor(DiGraph.WHITE);
    }
    int first = G.firstVertex().getIndex();
    if (visit(G.firstVertex()) != n) {
        return false;
    }
    // Step 2: build the reversed graph R (every edge turned around)
    DiGraph R = new DiGraph();
    Vertex[] copy = new Vertex[n];
    for (Vertex v : G.vertices()) {
        copy[v.getIndex()] = R.addVertex(v.getLabel());
        copy[v.getIndex()].setIndex(v.getIndex());
    }
    for (Edge e : G.edges()) {
        copy[e.getEndPoint().getIndex()].addEdge(copy[e.getStartPoint().getIndex()]);
    }
    // Step 3: "everybody reaches the first vertex in G" = "the first vertex reaches everybody in R"
    for (Vertex v : R.vertices()) {
        v.setColor(DiGraph.WHITE);
    }
    return visit(copy[first]) == n;
}
static int visit(Vertex v) {
    v.setColor(DiGraph.BLACK);  // visited
    int count = 1;  // this vertex itself
    for (Vertex w : v.neighbors()) {
        if (w.getColor() == DiGraph.WHITE) {
            count += visit(w);
        }
    }
    return count;
}`,
sdist: `// Shortest path between two vertices (Dijkstra).  Cost: Θ(V² + E), Θ((V + E) log V) with a priority queue
static int shortestDistance(DiGraph G, Vertex s, Vertex t) {
    int n = G.size();
    int INF = Integer.MAX_VALUE;  // INF = not reached yet
    int[] dist = new int[n];
    Arrays.fill(dist, INF);
    boolean[] done = new boolean[n];  // done[i]: dist[i] is final
    Vertex[] byIndex = new Vertex[n];
    for (Vertex v : G.vertices()) {
        byIndex[v.getIndex()] = v;
    }
    dist[s.getIndex()] = 0;
    for (int round = 0; round < n; round++) {
        // Find the unfinished vertex with the smallest distance
        int u = -1;
        for (int i = 0; i < n; i++) {
            if (!done[i] && dist[i] != INF && (u == -1 || dist[i] < dist[u])) {
                u = i;
            }
        }
        if (u == -1) {
            break;  // the rest cannot be reached
        }
        done[u] = true;  // its distance is final now
        if (u == t.getIndex()) {
            break;  // no need to go on once the target is final
        }
        // Relax: can we reach the neighbour cheaper through u?
        for (Edge e : byIndex[u].edges()) {
            int w = e.getEndPoint().getIndex();
            int cost = (int) e.getWeight();
            if (dist[u] + cost < dist[w]) {
                dist[w] = dist[u] + cost;
            }
        }
    }
    if (dist[t.getIndex()] == INF) {
        return -1;  // t cannot be reached from s
    }
    return dist[t.getIndex()];
}`,
ccirc: `// Is the whole graph inside the close circle?  Cost: Θ(V² + E), Θ((V + E) log V) with a priority queue
static boolean isCloseCircle(DiGraph G, Vertex v, int z) {
    int n = G.size();
    int INF = Integer.MAX_VALUE;  // INF = not reached yet
    int[] dist = new int[n];
    Arrays.fill(dist, INF);
    boolean[] done = new boolean[n];  // done[i]: dist[i] is final
    Vertex[] byIndex = new Vertex[n];
    for (Vertex x : G.vertices()) {
        byIndex[x.getIndex()] = x;
    }
    dist[v.getIndex()] = 0;
    for (int round = 0; round < n; round++) {
        // Dijkstra: find the unfinished vertex with the smallest distance
        int u = -1;
        for (int i = 0; i < n; i++) {
            if (!done[i] && dist[i] != INF && (u == -1 || dist[i] < dist[u])) {
                u = i;
            }
        }
        if (u == -1 || dist[u] > z) {
            break;  // nothing more within distance z
        }
        done[u] = true;
        for (Edge e : byIndex[u].edges()) {
            int w = e.getEndPoint().getIndex();
            int cost = (int) e.getWeight();
            if (dist[u] + cost < dist[w]) {
                dist[w] = dist[u] + cost;
            }
        }
    }
    // Every vertex must have ended up within distance z
    for (int i = 0; i < n; i++) {
        if (dist[i] > z) {
            return false;
        }
    }
    return true;
}`,
isart: `// Is this vertex an articulation point?  Cost: Θ(V + E) for one vertex
static boolean isArticulation(Graph G, Vertex v) {
    // v is an articulation point when removing it increases the number of components
    return components(G, v) > components(G, null);
}
static int components(Graph G, Vertex removed) {
    // Base colouring: WHITE means "not visited yet"
    for (Vertex x : G.vertices()) {
        x.setColor(Graph.WHITE);
    }
    if (removed != null) {
        removed.setColor(Graph.BLACK);  // pretend this vertex is not there: no search enters it
    }
    int count = 0;
    for (Vertex x : G.vertices()) {
        if (x.getColor() == Graph.WHITE) {
            count++;  // a new unvisited vertex starts a new component
            visit(x);
        }
    }
    return count;
}
static void visit(Vertex v) {
    v.setColor(Graph.BLACK);
    for (Vertex w : v.neighbors()) {
        if (w.getColor() == Graph.WHITE) {
            visit(w);
        }
    }
}`
};
module.exports = { SPEC: SPEC, SOL: SOL };
