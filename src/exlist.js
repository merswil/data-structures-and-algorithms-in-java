/* Solutions that follow the data structures of the lecture material (the title/cost line comes from exsimple.js):
   colours, LinkedQueue for BFS, the tra PriorityQueue for Dijkstra, AssignablePriorityQueue and a merge-find set for Kruskal,
   LinkedList for result lists, the weight of a vertex for data that belongs to a vertex, arrays for tables. */
module.exports = {
bfs: `static List<Integer> bfsDistances(DiGraph G, Vertex start) {
    // WHITE = not reached yet; the weight of a vertex holds its distance from start
    for (Vertex v : G.vertices()) {
        v.setColor(DiGraph.WHITE);
    }
    LinkedQueue<Vertex> vQ = new LinkedQueue<Vertex>();
    vQ.add(start);
    start.setColor(DiGraph.GRAY);  // GRAY = added to the queue
    start.setWeight(0);
    while (!vQ.isEmpty()) {
        Vertex v = vQ.remove();
        for (Vertex w : v.neighbors()) {
            // an unprocessed neighbour is one step further than v
            if (w.getColor() != DiGraph.GRAY) {
                w.setColor(DiGraph.GRAY);
                w.setWeight(v.getWeight() + 1);
                vQ.add(w);
            }
        }
    }
    // the answer in vertex order, -1 for vertices that were not reached
    LinkedList<Integer> result = new LinkedList<Integer>();
    for (Vertex v : G.vertices()) {
        if (v.getColor() == DiGraph.GRAY) {
            result.add((int) v.getWeight());
        } else {
            result.add(-1);
        }
    }
    return result;
}`,
lvl: `static List<Integer> levelSizes(DiGraph G, Vertex start) {
    // BFS: the weight of a vertex holds its distance (= level) from start
    for (Vertex v : G.vertices()) {
        v.setColor(DiGraph.WHITE);
    }
    LinkedQueue<Vertex> vQ = new LinkedQueue<Vertex>();
    vQ.add(start);
    start.setColor(DiGraph.GRAY);
    start.setWeight(0);
    while (!vQ.isEmpty()) {
        Vertex v = vQ.remove();
        for (Vertex w : v.neighbors()) {
            if (w.getColor() != DiGraph.GRAY) {
                w.setColor(DiGraph.GRAY);
                w.setWeight(v.getWeight() + 1);
                vQ.add(w);
            }
        }
    }
    // sizes.get(d) = number of vertices at level d
    LinkedList<Integer> sizes = new LinkedList<Integer>();
    for (Vertex v : G.vertices()) {
        if (v.getColor() == DiGraph.GRAY) {
            int d = (int) v.getWeight();
            // open new levels until level d exists
            while (sizes.size() <= d) {
                sizes.add(0);
            }
            sizes.set(d, sizes.get(d) + 1);
        }
    }
    return sizes;
}`,
topo: `static List<Integer> topoOrder(DiGraph G) {
    // the weight of a vertex counts the edges that still come into it
    for (Vertex v : G.vertices()) {
        v.setWeight(0);
    }
    for (Edge e : G.edges()) {
        e.getEndPoint().setWeight(e.getEndPoint().getWeight() + 1);
    }
    // ready = vertices with no unprocessed incoming edge
    LinkedList<Vertex> ready = new LinkedList<Vertex>();
    for (Vertex v : G.vertices()) {
        if (v.getWeight() == 0) {
            ready.add(v);
        }
    }
    LinkedList<Integer> order = new LinkedList<Integer>();
    while (!ready.isEmpty()) {
        // take the ready vertex with the smallest number
        Vertex u = ready.getFirst();
        for (Vertex x : ready) {
            if (x.getIndex() < u.getIndex()) {
                u = x;
            }
        }
        ready.remove(u);
        order.add(u.getIndex());
        // removing u removes its outgoing edges, so its neighbours may become ready
        for (Vertex w : u.neighbors()) {
            w.setWeight(w.getWeight() - 1);
            if (w.getWeight() == 0) {
                ready.add(w);
            }
        }
    }
    // if some vertices never became ready, there is a cycle
    if (order.size() == G.size()) {
        return order;
    }
    return new LinkedList<Integer>();
}`,
art: `static List<Integer> articulationPoints(Graph G) {
    int n = G.size();
    // dfnumber = order of discovery (0 = not found yet), low = see the lecture
    int[] dfnumber = new int[n];
    int[] low = new int[n];
    int[] clock = new int[1];
    boolean[] isCut = new boolean[n];
    // search from every unvisited vertex
    for (Vertex v : G.vertices()) {
        if (dfnumber[v.getIndex()] == 0) {
            dfs(v, null, dfnumber, low, clock, isCut);
        }
    }
    LinkedList<Integer> result = new LinkedList<Integer>();
    for (int i = 0; i < n; i++) {
        if (isCut[i]) {
            result.add(i);
        }
    }
    return result;
}
static void dfs(Vertex v, Vertex parent, int[] dfnumber, int[] low, int[] clock, boolean[] isCut) {
    int vi = v.getIndex();
    int children = 0;
    clock[0]++;
    dfnumber[vi] = clock[0];
    low[vi] = clock[0];
    for (Vertex w : v.neighbors()) {
        int wi = w.getIndex();
        // do not walk back along the edge we came from
        if (w == parent) {
            continue;
        }
        if (dfnumber[wi] == 0) {
            // w is new: it becomes a child of v in the search tree
            children++;
            dfs(w, v, dfnumber, low, clock, isCut);
            low[vi] = Math.min(low[vi], low[wi]);
            // v (not the root) is a cut vertex if a child w has low[w] >= dfnumber[v]
            if (parent != null && low[wi] >= dfnumber[vi]) {
                isCut[vi] = true;
            }
        } else {
            // back edge to an already found vertex
            low[vi] = Math.min(low[vi], dfnumber[wi]);
        }
    }
    // the root is a cut vertex if and only if it has at least two children
    if (parent == null && children > 1) {
        isCut[vi] = true;
    }
}`,
dij: `static List<Integer> dijkstra(DiGraph G, Vertex src) {
    shortest(G, src);
    // the answer in vertex order, -1 for vertices that cannot be reached
    LinkedList<Integer> result = new LinkedList<Integer>();
    for (Vertex v : G.vertices()) {
        if (v.getWeight() == Float.MAX_VALUE) {
            result.add(-1);
        } else {
            result.add((int) v.getWeight());
        }
    }
    return result;
}
// Dijkstra: afterwards the weight of every vertex holds its distance from src (Float.MAX_VALUE = not reachable)
static void shortest(DiGraph G, Vertex src) {
    for (Vertex v : G.vertices()) {
        v.setWeight(Float.MAX_VALUE);
    }
    src.setWeight(0);
    // Q = the vertices that are not final yet, the nearest first (priority = weight of the vertex)
    fi.uef.cs.tra.PriorityQueue<Vertex> Q = new fi.uef.cs.tra.PriorityQueue<Vertex>(G.size() + 1, new Comparator<Vertex>() {
        public int compare(Vertex a, Vertex b) {
            return Float.compare(a.getWeight(), b.getWeight());
        }
    });
    for (Vertex v : G.vertices()) {
        Q.add(v);
    }
    while (!Q.isEmpty()) {
        Vertex v = Q.poll();  // nearest remaining vertex
        // the rest cannot be reached
        if (v.getWeight() == Float.MAX_VALUE) {
            break;
        }
        for (Edge e : v.edges()) {
            Vertex w = e.getEndPoint();
            float d = v.getWeight() + e.getWeight();
            // a shorter route to w via v: the priority of w changes, so take it out and put it back
            if (d < w.getWeight()) {
                Q.remove(w);
                w.setWeight(d);
                Q.add(w);
            }
        }
    }
}`,
close: `static List<Integer> closeCircle(DiGraph G, Vertex v, int z) {
    shortest(G, v);
    // collect the vertices within distance z
    LinkedList<Integer> result = new LinkedList<Integer>();
    for (Vertex x : G.vertices()) {
        if (x.getWeight() <= z) {
            result.add(x.getIndex());
        }
    }
    return result;
}
// Dijkstra: afterwards the weight of every vertex holds its distance from src (Float.MAX_VALUE = not reachable)
static void shortest(DiGraph G, Vertex src) {
    for (Vertex v : G.vertices()) {
        v.setWeight(Float.MAX_VALUE);
    }
    src.setWeight(0);
    // Q = the vertices that are not final yet, the nearest first (priority = weight of the vertex)
    fi.uef.cs.tra.PriorityQueue<Vertex> Q = new fi.uef.cs.tra.PriorityQueue<Vertex>(G.size() + 1, new Comparator<Vertex>() {
        public int compare(Vertex a, Vertex b) {
            return Float.compare(a.getWeight(), b.getWeight());
        }
    });
    for (Vertex v : G.vertices()) {
        Q.add(v);
    }
    while (!Q.isEmpty()) {
        Vertex v = Q.poll();
        if (v.getWeight() == Float.MAX_VALUE) {
            break;
        }
        for (Edge e : v.edges()) {
            Vertex w = e.getEndPoint();
            float d = v.getWeight() + e.getWeight();
            if (d < w.getWeight()) {
                Q.remove(w);
                w.setWeight(d);
                Q.add(w);
            }
        }
    }
}`,
sdist: `static int shortestDistance(DiGraph G, Vertex s, Vertex t) {
    shortest(G, s);
    // t was never reached
    if (t.getWeight() == Float.MAX_VALUE) {
        return -1;
    }
    return (int) t.getWeight();
}
// Dijkstra: afterwards the weight of every vertex holds its distance from src (Float.MAX_VALUE = not reachable)
static void shortest(DiGraph G, Vertex src) {
    for (Vertex v : G.vertices()) {
        v.setWeight(Float.MAX_VALUE);
    }
    src.setWeight(0);
    // Q = the vertices that are not final yet, the nearest first (priority = weight of the vertex)
    fi.uef.cs.tra.PriorityQueue<Vertex> Q = new fi.uef.cs.tra.PriorityQueue<Vertex>(G.size() + 1, new Comparator<Vertex>() {
        public int compare(Vertex a, Vertex b) {
            return Float.compare(a.getWeight(), b.getWeight());
        }
    });
    for (Vertex v : G.vertices()) {
        Q.add(v);
    }
    while (!Q.isEmpty()) {
        Vertex v = Q.poll();
        if (v.getWeight() == Float.MAX_VALUE) {
            break;
        }
        for (Edge e : v.edges()) {
            Vertex w = e.getEndPoint();
            float d = v.getWeight() + e.getWeight();
            if (d < w.getWeight()) {
                Q.remove(w);
                w.setWeight(d);
                Q.add(w);
            }
        }
    }
}`,
ccirc: `static boolean isCloseCircle(DiGraph G, Vertex v, int z) {
    shortest(G, v);
    // every vertex must be reached, and within distance z (an unreached vertex has the weight Float.MAX_VALUE)
    for (Vertex x : G.vertices()) {
        if (x.getWeight() > z) {
            return false;
        }
    }
    return true;
}
// Dijkstra: afterwards the weight of every vertex holds its distance from src (Float.MAX_VALUE = not reachable)
static void shortest(DiGraph G, Vertex src) {
    for (Vertex v : G.vertices()) {
        v.setWeight(Float.MAX_VALUE);
    }
    src.setWeight(0);
    // Q = the vertices that are not final yet, the nearest first (priority = weight of the vertex)
    fi.uef.cs.tra.PriorityQueue<Vertex> Q = new fi.uef.cs.tra.PriorityQueue<Vertex>(G.size() + 1, new Comparator<Vertex>() {
        public int compare(Vertex a, Vertex b) {
            return Float.compare(a.getWeight(), b.getWeight());
        }
    });
    for (Vertex v : G.vertices()) {
        Q.add(v);
    }
    while (!Q.isEmpty()) {
        Vertex v = Q.poll();
        if (v.getWeight() == Float.MAX_VALUE) {
            break;
        }
        for (Edge e : v.edges()) {
            Vertex w = e.getEndPoint();
            float d = v.getWeight() + e.getWeight();
            if (d < w.getWeight()) {
                Q.remove(w);
                w.setWeight(d);
                Q.add(w);
            }
        }
    }
}`,
mst: `static int mstWeight(Graph G) {
    LinkedList<Edge> mst = new LinkedList<Edge>();  // result: the edges of the tree
    AssignablePriorityQueue<Edge> Q = new AssignablePriorityQueue<Edge>();
    for (Edge e : G.edges()) {
        Q.add(e, e.getWeight());  // all edges to the priority queue (lightest first)
    }
    MfSet M = new MfSet();
    for (Vertex v : G.vertices()) {
        M.add(v);  // every vertex in its own set
    }
    int i = G.size();  // number of sets
    while (i > 1 && Q.size() > 0) {
        Edge e = Q.poll();  // lightest remaining edge
        Set<Vertex> s1 = M.find(e.getStartPoint());
        Set<Vertex> s2 = M.find(e.getEndPoint());
        // the ends are in different sets: the edge belongs to the tree
        if (s1 != s2) {
            M.merge(s1, s2);
            mst.add(e);
            i--;
        }
    }
    // one set left = all vertices connected; otherwise there is no spanning tree
    if (i > 1) {
        return -1;
    }
    int total = 0;
    for (Edge e : mst) {
        total += (int) e.getWeight();
    }
    return total;
}
// The course's MfSet (merge-find set) is not in the jar. This small class has the same three operations.
static class MfSet {
    HashMap<Vertex, Set<Vertex>> setOf = new HashMap<Vertex, Set<Vertex>>();
    void add(Vertex v) {
        Set<Vertex> s = new HashSet<Vertex>();
        s.add(v);
        setOf.put(v, s);
    }
    Set<Vertex> find(Vertex v) {
        return setOf.get(v);
    }
    void merge(Set<Vertex> a, Set<Vertex> b) {
        a.addAll(b);
        for (Vertex v : b) {
            setOf.put(v, a);
        }
    }
}`,
bell: `static Object bellmanFord(DiGraph G, Vertex src) {
    final int INF = Integer.MAX_VALUE;
    int n = G.size();
    int[] dist = new int[n];
    Arrays.fill(dist, INF);
    dist[src.getIndex()] = 0;
    // n - 1 rounds: relax every edge each round
    for (int round = 0; round < n - 1; round++) {
        for (Edge e : G.edges()) {
            int u = e.getStartPoint().getIndex();
            int v = e.getEndPoint().getIndex();
            int w = (int) e.getWeight();
            if (dist[u] != INF && dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
            }
        }
    }
    // one more round that still improves something: a negative cycle
    for (Edge e : G.edges()) {
        int u = e.getStartPoint().getIndex();
        int v = e.getEndPoint().getIndex();
        int w = (int) e.getWeight();
        if (dist[u] != INF && dist[u] + w < dist[v]) {
            return "negative cycle";
        }
    }
    // unreachable vertices keep Integer.MAX_VALUE
    LinkedList<Integer> result = new LinkedList<Integer>();
    for (int i = 0; i < n; i++) {
        result.add(dist[i]);
    }
    return result;
}`,
dfspre: `static List<Integer> dfsOrder(DiGraph G, Vertex start) {
    for (Vertex v : G.vertices()) {
        v.setColor(DiGraph.WHITE);
    }
    LinkedList<Integer> order = new LinkedList<Integer>();
    dfs(start, order);
    return order;
}
static void dfs(Vertex v, LinkedList<Integer> order) {
    v.setColor(DiGraph.GRAY);
    // first visit: pre-order
    order.add(v.getIndex());
    for (Vertex w : v.neighbors()) {
        if (w.getColor() == DiGraph.WHITE) {
            dfs(w, order);
        }
    }
    v.setColor(DiGraph.BLACK);
}`,
fin: `static List<Integer> finishOrder(DiGraph G) {
    for (Vertex v : G.vertices()) {
        v.setColor(DiGraph.WHITE);
    }
    LinkedList<Integer> order = new LinkedList<Integer>();
    for (Vertex v : G.vertices()) {
        if (v.getColor() == DiGraph.WHITE) {
            dfs(v, order);
        }
    }
    return order;
}
static void dfs(Vertex v, LinkedList<Integer> order) {
    v.setColor(DiGraph.GRAY);
    for (Vertex w : v.neighbors()) {
        if (w.getColor() == DiGraph.WHITE) {
            dfs(w, order);
        }
    }
    v.setColor(DiGraph.BLACK);
    // post-order: v is finished, all its neighbours are done
    order.add(v.getIndex());
}`,
kmps: `static List<Integer> kmpSearch(String text, String pat) {
    int m = pat.length();
    // prefix function of the pattern
    int[] f = new int[m];
    int k = 0;
    for (int i = 1; i < m; i++) {
        while (k > 0 && pat.charAt(i) != pat.charAt(k)) {
            k = f[k - 1];
        }
        if (pat.charAt(i) == pat.charAt(k)) {
            k++;
        }
        f[i] = k;
    }
    LinkedList<Integer> L = new LinkedList<Integer>();  // collect the results
    k = 0;
    for (int i = 0; i < text.length(); i++) {
        while (k > 0 && text.charAt(i) != pat.charAt(k)) {
            k = f[k - 1];
        }
        if (text.charAt(i) == pat.charAt(k)) {
            k++;
        }
        if (k == m) {
            // a full match ends at i
            L.add(i - k + 1);
            k = f[k - 1];
        }
    }
    return L;
}`,
bridge: `static List<List<Integer>> findBridges(Graph G) {
    int n = G.size();
    // num = order of discovery, low = earliest vertex reachable from the subtree without the parent edge
    int[] num = new int[n];
    int[] low = new int[n];
    int[] clock = new int[1];
    LinkedList<List<Integer>> result = new LinkedList<List<Integer>>();
    for (Vertex v : G.vertices()) {
        if (num[v.getIndex()] == 0) {
            dfs(v, null, num, low, clock, result);
        }
    }
    // smallest bridge first
    Collections.sort(result, new Comparator<List<Integer>>() {
        public int compare(List<Integer> a, List<Integer> b) {
            if (!a.get(0).equals(b.get(0))) {
                return a.get(0) - b.get(0);
            }
            return a.get(1) - b.get(1);
        }
    });
    return result;
}
static void dfs(Vertex v, Vertex parent, int[] num, int[] low, int[] clock, LinkedList<List<Integer>> result) {
    int vi = v.getIndex();
    clock[0]++;
    num[vi] = clock[0];
    low[vi] = clock[0];
    for (Vertex w : v.neighbors()) {
        int wi = w.getIndex();
        // do not walk back along the edge we came from
        if (w == parent) {
            continue;
        }
        if (num[wi] == 0) {
            dfs(w, v, num, low, clock, result);
            low[vi] = Math.min(low[vi], low[wi]);
            // nothing below w reaches v or higher up: removing the edge v-w disconnects the graph
            if (low[wi] > num[vi]) {
                LinkedList<Integer> bridge = new LinkedList<Integer>();
                bridge.add(Math.min(vi, wi));
                bridge.add(Math.max(vi, wi));
                result.add(bridge);
            }
        } else {
            low[vi] = Math.min(low[vi], num[wi]);
        }
    }
}`,
apaths: `static List<List<Integer>> allPaths(DiGraph G, Vertex s, Vertex t) {
    LinkedList<List<Integer>> result = new LinkedList<List<Integer>>();  // the finished paths
    LinkedList<Integer> path = new LinkedList<Integer>();  // the path we are building now
    path.add(s.getIndex());
    extend(s, t, path, result);
    return result;
}
static void extend(Vertex v, Vertex t, LinkedList<Integer> path, LinkedList<List<Integer>> result) {
    if (v == t) {
        // Reached t: store a COPY of the path (the list keeps changing afterwards)
        result.add(new LinkedList<Integer>(path));
        return;
    }
    for (Vertex w : v.neighbors()) {
        path.add(w.getIndex());  // step to w
        extend(w, t, path, result);
        path.removeLast();  // step back (backtracking), then try the next neighbour
    }
}`,
maze: `static int mazeSteps(String[] grid) {
    int R = grid.length;
    int C = grid[0].length();
    if (grid[0].charAt(0) == '#' || grid[R - 1].charAt(C - 1) == '#') {
        return -1;
    }
    // dist = steps from the start, -1 = not reached yet
    int[][] dist = new int[R][C];
    for (int[] row : dist) {
        Arrays.fill(row, -1);
    }
    dist[0][0] = 0;
    // queue of cells waiting to be processed
    LinkedList<int[]> q = new LinkedList<int[]>();
    q.add(new int[] {0, 0});
    // the four directions: down, up, right, left
    int[] dr = {1, -1, 0, 0};
    int[] dc = {0, 0, 1, -1};
    while (!q.isEmpty()) {
        int[] cur = q.remove();
        for (int d = 0; d < 4; d++) {
            int nr = cur[0] + dr[d];
            int nc = cur[1] + dc[d];
            // outside the grid, a wall, or already reached: skip
            if (nr < 0 || nc < 0 || nr >= R || nc >= C || grid[nr].charAt(nc) == '#' || dist[nr][nc] != -1) {
                continue;
            }
            dist[nr][nc] = dist[cur[0]][cur[1]] + 1;
            q.add(new int[] {nr, nc});
        }
    }
    return dist[R - 1][C - 1];
}`
};
