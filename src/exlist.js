/* Solutions written with Lists, Maps and Sets instead of arrays (the title/cost line comes from exsimple.js).
   Per-vertex data lives in a Map<Vertex, ...>, results are Lists. */
module.exports = {
bfs: `static List<Integer> bfsDistances(DiGraph G, Vertex start) {
    // dist = number of edges from start; a vertex that is not in the map is not reached yet
    Map<Vertex, Integer> dist = new HashMap<>();
    dist.put(start, 0);
    // queue of vertices waiting to be processed
    LinkedQueue<Vertex> queue = new LinkedQueue<>();
    queue.add(start);
    while (!queue.isEmpty()) {
        // take the first vertex in the queue
        Vertex v = queue.remove();
        for (Vertex w : v.neighbors()) {
            // w is new: one step further than v
            if (!dist.containsKey(w)) {
                dist.put(w, dist.get(v) + 1);
                queue.add(w);
            }
        }
    }
    // the answer in vertex order, -1 for vertices that were not reached
    List<Integer> result = new ArrayList<>();
    for (Vertex v : G.vertices()) {
        if (dist.containsKey(v)) {
            result.add(dist.get(v));
        } else {
            result.add(-1);
        }
    }
    return result;
}`,
topo: `static List<Integer> topoOrder(DiGraph G) {
    // indeg = number of edges coming into each vertex
    Map<Vertex, Integer> indeg = new HashMap<>();
    for (Vertex v : G.vertices()) {
        indeg.put(v, 0);
    }
    for (Edge e : G.edges()) {
        indeg.put(e.getEndPoint(), indeg.get(e.getEndPoint()) + 1);
    }
    // ready = vertices with no unprocessed incoming edge
    List<Vertex> ready = new ArrayList<>();
    for (Vertex v : G.vertices()) {
        if (indeg.get(v) == 0) {
            ready.add(v);
        }
    }
    List<Integer> order = new ArrayList<>();
    while (!ready.isEmpty()) {
        // take the ready vertex with the smallest number
        Vertex u = ready.get(0);
        for (Vertex x : ready) {
            if (x.getIndex() < u.getIndex()) {
                u = x;
            }
        }
        ready.remove(u);
        order.add(u.getIndex());
        // removing u removes its outgoing edges, so its neighbours may become ready
        for (Vertex w : u.neighbors()) {
            indeg.put(w, indeg.get(w) - 1);
            if (indeg.get(w) == 0) {
                ready.add(w);
            }
        }
    }
    // if some vertices never became ready, there is a cycle
    if (order.size() == G.size()) {
        return order;
    }
    return new ArrayList<Integer>();
}`,
art: `static List<Integer> articulationPoints(Graph G) {
    // num = order of discovery (a vertex not in the map is not found yet)
    Map<Vertex, Integer> num = new HashMap<>();
    // low = the earliest discovery number reachable from the subtree without using the parent edge
    Map<Vertex, Integer> low = new HashMap<>();
    // TreeSet keeps the numbers sorted
    Set<Integer> result = new TreeSet<>();
    // search from every unvisited vertex
    for (Vertex v : G.vertices()) {
        if (!num.containsKey(v)) {
            dfs(v, null, num, low, result);
        }
    }
    return new ArrayList<Integer>(result);
}
static void dfs(Vertex v, Vertex parent, Map<Vertex, Integer> num, Map<Vertex, Integer> low, Set<Integer> result) {
    int children = 0;
    // v is discovered now: its number is the count of vertices found so far + 1
    num.put(v, num.size() + 1);
    low.put(v, num.get(v));
    for (Vertex w : v.neighbors()) {
        // do not walk back along the edge we came from
        if (w == parent) {
            continue;
        }
        if (!num.containsKey(w)) {
            // w is new: it becomes a child of v in the search tree
            children++;
            dfs(w, v, num, low, result);
            // a child that can reach higher up lowers low of v
            low.put(v, Math.min(low.get(v), low.get(w)));
            // the subtree of w cannot get around v: v is an articulation point
            if (parent != null && low.get(w) >= num.get(v)) {
                result.add(v.getIndex());
            }
        } else {
            // back edge to an already found vertex
            low.put(v, Math.min(low.get(v), num.get(w)));
        }
    }
    // the root is an articulation point only with two or more children
    if (parent == null && children > 1) {
        result.add(v.getIndex());
    }
}`,
dij: `static List<Integer> dijkstra(DiGraph G, Vertex src) {
    Map<Vertex, Integer> dist = distances(G, src);
    // the answer in vertex order, -1 for vertices that cannot be reached
    List<Integer> result = new ArrayList<>();
    for (Vertex v : G.vertices()) {
        if (dist.containsKey(v)) {
            result.add(dist.get(v));
        } else {
            result.add(-1);
        }
    }
    return result;
}
// Dijkstra: shortest distance from src to every vertex it can reach
static Map<Vertex, Integer> distances(DiGraph G, Vertex src) {
    // dist holds only the vertices reached so far; done = their distance is final
    Map<Vertex, Integer> dist = new HashMap<>();
    Set<Vertex> done = new HashSet<>();
    dist.put(src, 0);
    while (true) {
        // find the unfinished vertex with the smallest distance
        Vertex u = null;
        for (Vertex x : dist.keySet()) {
            if (!done.contains(x) && (u == null || dist.get(x) < dist.get(u))) {
                u = x;
            }
        }
        // nothing left to finish
        if (u == null) {
            return dist;
        }
        done.add(u);
        // relax: can we reach the neighbour cheaper through u?
        for (Edge e : u.edges()) {
            Vertex w = e.getEndPoint();
            int d = dist.get(u) + (int) e.getWeight();
            if (!dist.containsKey(w) || d < dist.get(w)) {
                dist.put(w, d);
            }
        }
    }
}`,
close: `static List<Integer> closeCircle(DiGraph G, Vertex v, int z) {
    Map<Vertex, Integer> dist = distances(G, v);
    // collect the vertices within distance z
    List<Integer> result = new ArrayList<>();
    for (Vertex x : G.vertices()) {
        if (dist.containsKey(x) && dist.get(x) <= z) {
            result.add(x.getIndex());
        }
    }
    return result;
}
// Dijkstra: shortest distance from src to every vertex it can reach
static Map<Vertex, Integer> distances(DiGraph G, Vertex src) {
    // dist holds only the vertices reached so far; done = their distance is final
    Map<Vertex, Integer> dist = new HashMap<>();
    Set<Vertex> done = new HashSet<>();
    dist.put(src, 0);
    while (true) {
        // find the unfinished vertex with the smallest distance
        Vertex u = null;
        for (Vertex x : dist.keySet()) {
            if (!done.contains(x) && (u == null || dist.get(x) < dist.get(u))) {
                u = x;
            }
        }
        if (u == null) {
            return dist;
        }
        done.add(u);
        // relax: can we reach the neighbour cheaper through u?
        for (Edge e : u.edges()) {
            Vertex w = e.getEndPoint();
            int d = dist.get(u) + (int) e.getWeight();
            if (!dist.containsKey(w) || d < dist.get(w)) {
                dist.put(w, d);
            }
        }
    }
}`,
mst: `static int mstWeight(Graph G) {
    List<Edge> edges = new ArrayList<>();
    for (Edge e : G.edges()) {
        edges.add(e);
    }
    // Kruskal: look at the edges from the lightest to the heaviest
    Collections.sort(edges, new Comparator<Edge>() {
        public int compare(Edge a, Edge b) {
            return Float.compare(a.getWeight(), b.getWeight());
        }
    });
    // union-find: parent leads to the representative of the component of a vertex
    Map<Vertex, Vertex> parent = new HashMap<>();
    for (Vertex v : G.vertices()) {
        parent.put(v, v);
    }
    int total = 0;
    int used = 0;
    for (Edge e : edges) {
        // component representatives of the two ends
        Vertex a = find(parent, e.getStartPoint());
        Vertex b = find(parent, e.getEndPoint());
        // different components: the edge joins them, so take it
        if (a != b) {
            parent.put(a, b);
            total += (int) e.getWeight();
            used++;
        }
    }
    // a spanning tree has n - 1 edges; fewer means the graph is not connected
    if (used == G.size() - 1) {
        return total;
    }
    return -1;
}
// follows parents to the representative; the shortcut keeps the paths short
static Vertex find(Map<Vertex, Vertex> parent, Vertex x) {
    while (parent.get(x) != x) {
        parent.put(x, parent.get(parent.get(x)));
        x = parent.get(x);
    }
    return x;
}`,
flow: `static int maxFlow(DiGraph G, Vertex s, Vertex t) {
    int n = G.size();
    // cap.get(u).get(v) = remaining capacity from u to v (the residual graph)
    List<List<Integer>> cap = new ArrayList<>();
    for (int i = 0; i < n; i++) {
        cap.add(new ArrayList<Integer>(Collections.nCopies(n, 0)));
    }
    for (Edge e : G.edges()) {
        change(cap, e.getStartPoint().getIndex(), e.getEndPoint().getIndex(), (int) e.getWeight());
    }
    int src = s.getIndex();
    int snk = t.getIndex();
    int total = 0;
    // Edmonds-Karp: repeat while an augmenting path exists
    while (true) {
        // BFS from the source; pred.get(v) = the vertex we came from
        Map<Integer, Integer> pred = new HashMap<>();
        pred.put(src, src);
        // queue of vertices waiting to be processed
        LinkedQueue<Integer> queue = new LinkedQueue<>();
        queue.add(src);
        while (!queue.isEmpty() && !pred.containsKey(snk)) {
            int u = queue.remove();
            for (int v = 0; v < n; v++) {
                if (!pred.containsKey(v) && cap.get(u).get(v) > 0) {
                    pred.put(v, u);
                    queue.add(v);
                }
            }
        }
        // no path left to the sink: the flow is maximum
        if (!pred.containsKey(snk)) {
            return total;
        }
        // the bottleneck: the smallest capacity along the path
        int push = Integer.MAX_VALUE;
        for (int v = snk; v != src; v = pred.get(v)) {
            push = Math.min(push, cap.get(pred.get(v)).get(v));
        }
        for (int v = snk; v != src; v = pred.get(v)) {
            // use up capacity forwards, give it back backwards
            change(cap, pred.get(v), v, -push);
            change(cap, v, pred.get(v), push);
        }
        // the path carries push more units
        total += push;
    }
}
// adds x to the capacity from u to v
static void change(List<List<Integer>> cap, int u, int v, int x) {
    cap.get(u).set(v, cap.get(u).get(v) + x);
}`,
match: `static int maxMatching(Graph G, int L) {
    // vertices 0 .. L-1 are the left side, the others the right side
    // matchOf = the left vertex matched to a right vertex (not in the map = free)
    Map<Vertex, Vertex> matchOf = new HashMap<>();
    int size = 0;
    for (Vertex x : G.vertices()) {
        // try to find an augmenting path starting from the left vertex x
        if (x.getIndex() < L && augment(x, new HashSet<Vertex>(), matchOf)) {
            size++;
        }
    }
    return size;
}
// DFS for an augmenting path from x
static boolean augment(Vertex x, Set<Vertex> seen, Map<Vertex, Vertex> matchOf) {
    for (Vertex y : x.neighbors()) {
        // each right vertex is tried once per search
        if (seen.contains(y)) {
            continue;
        }
        seen.add(y);
        // y is free, or its partner can move to another vertex: flip the path
        if (!matchOf.containsKey(y) || augment(matchOf.get(y), seen, matchOf)) {
            matchOf.put(y, x);
            return true;
        }
    }
    return false;
}`,
coin: `static int coinChange(List<Integer> coins, int sum) {
    int INF = Integer.MAX_VALUE;
    // best.get(s) = fewest coins that make the sum s
    List<Integer> best = new ArrayList<>(Collections.nCopies(sum + 1, INF));
    // the sum 0 needs no coins
    best.set(0, 0);
    for (int s = 1; s <= sum; s++) {
        for (int c : coins) {
            // use coin c on top of the best way to make s - c
            if (c <= s && best.get(s - c) != INF && best.get(s - c) + 1 < best.get(s)) {
                best.set(s, best.get(s - c) + 1);
            }
        }
    }
    if (best.get(sum) == INF) {
        return -1;  // the sum cannot be made
    }
    return best.get(sum);
}`,
steps: `static int stepsToOne(int n) {
    // f.get(i) = fewest steps from i to 1
    List<Integer> f = new ArrayList<>(Collections.nCopies(n + 1, 0));
    for (int i = 2; i <= n; i++) {
        int best = f.get(i - 1);
        if (i % 2 == 0) {
            best = Math.min(best, f.get(i / 2));
        }
        if (i % 3 == 0) {
            best = Math.min(best, f.get(i / 3));
        }
        f.set(i, 1 + best);
    }
    return f.get(n);
}`,
part: `static int countPartitions(int n) {
    // f.get(m).get(k) = number of ways to write m as a sum of parts that are all at least k
    List<List<Integer>> f = new ArrayList<>();
    for (int m = 0; m <= n; m++) {
        f.add(new ArrayList<Integer>(Collections.nCopies(n + 2, 0)));
    }
    for (int k = n; k >= 1; k--) {
        for (int m = 1; m <= n; m++) {
            if (k > m) {
                // no part can be that large
                f.get(m).set(k, 0);
            } else if (k == m) {
                // just the single part m
                f.get(m).set(k, 1);
            } else {
                // use a part k (then parts of at least k again) or do not use k (parts of at least k + 1)
                f.get(m).set(k, f.get(m - k).get(k) + f.get(m).get(k + 1));
            }
        }
    }
    return f.get(n).get(1);
}`,
pref: `static List<Integer> prefixFunction(String p) {
    List<Integer> f = new ArrayList<>(Collections.nCopies(p.length(), 0));
    // k = length of the border (prefix that is also a suffix) found so far
    int k = 0;
    for (int i = 1; i < p.length(); i++) {
        while (k > 0 && p.charAt(i) != p.charAt(k)) {
            // fall back to a shorter border
            k = f.get(k - 1);
        }
        if (p.charAt(i) == p.charAt(k)) {
            k++;
        }
        f.set(i, k);
    }
    return f;
}`,
sa: `static List<Integer> suffixArray(final String s) {
    // numbers of all suffixes
    List<Integer> sa = new ArrayList<>();
    for (int i = 0; i < s.length(); i++) {
        sa.add(i);
    }
    // order the suffixes alphabetically
    Collections.sort(sa, new Comparator<Integer>() {
        public int compare(Integer i, Integer j) {
            return s.substring(i).compareTo(s.substring(j));
        }
    });
    return sa;
}`,
edit: `static int editDistance(String a, String b) {
    // d.get(i).get(j) = edit distance between the first i characters of a and the first j of b
    List<List<Integer>> d = new ArrayList<>();
    for (int i = 0; i <= a.length(); i++) {
        d.add(new ArrayList<Integer>(Collections.nCopies(b.length() + 1, 0)));
    }
    for (int i = 0; i <= a.length(); i++) {
        // turning i characters into nothing: i deletions
        d.get(i).set(0, i);
    }
    for (int j = 0; j <= b.length(); j++) {
        // nothing into j characters: j insertions
        d.get(0).set(j, j);
    }
    for (int i = 1; i <= a.length(); i++) {
        for (int j = 1; j <= b.length(); j++) {
            // replacing costs 1, unless the characters already match
            int same = 1;
            if (a.charAt(i - 1) == b.charAt(j - 1)) {
                same = 0;
            }
            // delete, insert or replace, whichever is cheapest
            int delete = d.get(i - 1).get(j) + 1;
            int insert = d.get(i).get(j - 1) + 1;
            int replace = d.get(i - 1).get(j - 1) + same;
            d.get(i).set(j, Math.min(Math.min(delete, insert), replace));
        }
    }
    return d.get(a.length()).get(b.length());
}`,
gsort: `static List<String> sortByGrowth(List<String> names) {
    // the ladder of classes, slowest growth first
    final List<String> ladder = Arrays.asList("1", "log n", "sqrt n", "n", "n log n", "n^2", "n^3", "2^n", "n!");
    // sort a copy, so the input list stays unchanged
    List<String> out = new ArrayList<>(names);
    Collections.sort(out, new Comparator<String>() {
        public int compare(String a, String b) {
            return ladder.indexOf(a) - ladder.indexOf(b);
        }
    });
    return out;
}`,
loops3: `static List<Integer> loopCounts(int n) {
    int a = 0;
    int b = 0;
    int c = 0;
    // outer loop doubles i: about log n rounds, each with n steps
    for (int i = 1; i <= n; i *= 2) {
        for (int j = 0; j < n; j++) {
            a++;
        }
    }
    // inner loop runs i times: n + n/2 + n/4 + ... is about 2n
    for (int i = n; i >= 1; i = i / 2) {
        for (int j = 1; j <= i; j++) {
            b++;
        }
    }
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            c++;
        }
    }
    return Arrays.asList(a, b, c);
}`,
lin: `static int linearSearchCost(List<Integer> arr, int key) {
    int count = 0;
    for (int i = 0; i < arr.size(); i++) {
        // one comparison
        count++;
        if (arr.get(i) == key) {
            return count;
        }
    }
    return count;
}`,
bin: `static int binarySearchCost(List<Integer> arr, int key) {
    int lo = 0;
    int hi = arr.size() - 1;
    int rounds = 0;
    while (lo <= hi) {
        rounds++;
        // look at the middle; each round halves the range
        int mid = (lo + hi) / 2;
        if (arr.get(mid) == key) {
            return rounds;
        }
        if (arr.get(mid) < key) {
            lo = mid + 1;
        } else {
            hi = mid - 1;
        }
    }
    return rounds;
}`,
fibc: `static int fibCalls(int n) {
    // c.get(i) = number of calls fib(i) makes, itself included
    List<Integer> c = new ArrayList<>();
    c.add(1);
    c.add(1);
    for (int i = 2; i <= n; i++) {
        c.add(1 + c.get(i - 1) + c.get(i - 2));
    }
    return c.get(n);
}`,
tomat: `static List<List<Integer>> toMatrix(DiGraph G) {
    int n = G.size();
    // m.get(u).get(v) = 1 when there is an edge from u to v
    List<List<Integer>> m = new ArrayList<>();
    for (int i = 0; i < n; i++) {
        m.add(new ArrayList<Integer>(Collections.nCopies(n, 0)));
    }
    for (Edge e : G.edges()) {
        m.get(e.getStartPoint().getIndex()).set(e.getEndPoint().getIndex(), 1);
    }
    return m;
}`,
indeg: `static List<List<Integer>> degrees(DiGraph G) {
    int n = G.size();
    // inDeg.get(v) = edges coming in, outDeg.get(v) = edges going out
    List<Integer> inDeg = new ArrayList<>(Collections.nCopies(n, 0));
    List<Integer> outDeg = new ArrayList<>(Collections.nCopies(n, 0));
    for (Edge e : G.edges()) {
        int u = e.getStartPoint().getIndex();
        int v = e.getEndPoint().getIndex();
        outDeg.set(u, outDeg.get(u) + 1);
        inDeg.set(v, inDeg.get(v) + 1);
    }
    return Arrays.asList(inDeg, outDeg);
}`,
dfspre: `static List<Integer> dfsOrder(DiGraph G, Vertex start) {
    for (Vertex v : G.vertices()) {
        v.setColor(DiGraph.WHITE);
    }
    List<Integer> order = new ArrayList<>();
    visit(start, order);
    return order;
}
static void visit(Vertex v, List<Integer> order) {
    v.setColor(DiGraph.GRAY);
    // first visit: pre-order
    order.add(v.getIndex());
    for (Vertex w : v.neighbors()) {
        if (w.getColor() == DiGraph.WHITE) {
            visit(w, order);
        }
    }
    v.setColor(DiGraph.BLACK);
}`,
fin: `static List<Integer> finishOrder(DiGraph G) {
    for (Vertex v : G.vertices()) {
        v.setColor(DiGraph.WHITE);
    }
    List<Integer> order = new ArrayList<>();
    for (Vertex v : G.vertices()) {
        if (v.getColor() == DiGraph.WHITE) {
            visit(v, order);
        }
    }
    return order;
}
static void visit(Vertex v, List<Integer> order) {
    v.setColor(DiGraph.GRAY);
    for (Vertex w : v.neighbors()) {
        if (w.getColor() == DiGraph.WHITE) {
            visit(w, order);
        }
    }
    v.setColor(DiGraph.BLACK);
    // finished: all neighbours are done
    order.add(v.getIndex());
}`,
rev: `static DiGraph reverseGraph(DiGraph G) {
    DiGraph R = new DiGraph();
    // copy.get(v) = the vertex of R that matches vertex v of G
    Map<Vertex, Vertex> copy = new HashMap<>();
    // Same vertices, same numbers
    for (Vertex v : G.vertices()) {
        Vertex c = R.addVertex(v.getLabel());
        c.setIndex(v.getIndex());
        copy.put(v, c);
    }
    // Every edge turned around: u -> w in G becomes w -> u in R
    for (Edge e : G.edges()) {
        Vertex u = copy.get(e.getStartPoint());
        Vertex w = copy.get(e.getEndPoint());
        w.addEdge(u);
    }
    return R;
}`,
scc: `static int sccCount(DiGraph G) {
    // PASS 1: depth-first search on G, noting the order in which vertices FINISH
    for (Vertex v : G.vertices()) {
        v.setColor(DiGraph.WHITE);
    }
    List<Vertex> order = new ArrayList<Vertex>();
    for (Vertex v : G.vertices()) {
        if (v.getColor() == DiGraph.WHITE) {
            finish(v, order);
        }
    }
    // PASS 2: depth-first search on the REVERSED graph, starting from the vertex that finished last
    DiGraph R = reverseGraph(G);
    // inR.get(i) = vertex number i of R
    Map<Integer, Vertex> inR = new HashMap<>();
    for (Vertex v : R.vertices()) {
        inR.put(v.getIndex(), v);
        v.setColor(DiGraph.WHITE);
    }
    int count = 0;
    for (int i = order.size() - 1; i >= 0; i--) {
        Vertex v = inR.get(order.get(i).getIndex());
        if (v.getColor() == DiGraph.WHITE) {
            count++;  // an unvisited vertex starts a new component
            mark(v);  // everything this search reaches belongs to that component
        }
    }
    return count;
}
static void finish(Vertex v, List<Vertex> order) {
    v.setColor(DiGraph.BLACK);  // visited
    for (Vertex w : v.neighbors()) {
        if (w.getColor() == DiGraph.WHITE) {
            finish(w, order);
        }
    }
    order.add(v);  // v is finished: all its neighbours are done
}
static void mark(Vertex v) {
    v.setColor(DiGraph.BLACK);
    for (Vertex w : v.neighbors()) {
        if (w.getColor() == DiGraph.WHITE) {
            mark(w);
        }
    }
}
static DiGraph reverseGraph(DiGraph G) {
    DiGraph R = new DiGraph();
    Map<Vertex, Vertex> copy = new HashMap<>();
    for (Vertex v : G.vertices()) {
        Vertex c = R.addVertex(v.getLabel());
        c.setIndex(v.getIndex());
        copy.put(v, c);
    }
    for (Edge e : G.edges()) {
        Vertex u = copy.get(e.getStartPoint());
        Vertex w = copy.get(e.getEndPoint());
        w.addEdge(u);  // the edge turned around
    }
    return R;
}`,
bell: `static Object bellmanFord(DiGraph G, Vertex src) {
    int n = G.size();
    // dist holds only the vertices reached so far
    Map<Vertex, Integer> dist = new HashMap<>();
    dist.put(src, 0);
    // n - 1 rounds: relax every edge each round
    for (int round = 0; round < n - 1; round++) {
        for (Edge e : G.edges()) {
            relax(dist, e);
        }
    }
    // one more round that still improves something: a negative cycle
    for (Edge e : G.edges()) {
        if (relax(dist, e)) {
            return "negative cycle";
        }
    }
    // unreachable vertices get Integer.MAX_VALUE
    List<Integer> result = new ArrayList<>();
    for (Vertex v : G.vertices()) {
        if (dist.containsKey(v)) {
            result.add(dist.get(v));
        } else {
            result.add(Integer.MAX_VALUE);
        }
    }
    return result;
}
// tries to improve the distance of the end of e; true when it got better
static boolean relax(Map<Vertex, Integer> dist, Edge e) {
    Vertex u = e.getStartPoint();
    Vertex v = e.getEndPoint();
    // u is not reached yet: nothing to offer
    if (!dist.containsKey(u)) {
        return false;
    }
    int d = dist.get(u) + (int) e.getWeight();
    if (!dist.containsKey(v) || d < dist.get(v)) {
        dist.put(v, d);
        return true;
    }
    return false;
}`,
within: `static int countWithin(DiGraph G, Vertex src, int limit) {
    int n = G.size();
    // dist holds only the vertices reached so far
    Map<Vertex, Integer> dist = new HashMap<>();
    dist.put(src, 0);
    // relax every edge n times
    for (int round = 0; round < n; round++) {
        for (Edge e : G.edges()) {
            relax(dist, e);
        }
    }
    // count the vertices within the limit
    int count = 0;
    for (int d : dist.values()) {
        if (d <= limit) {
            count++;
        }
    }
    return count;
}
// tries to improve the distance of the end of e
static void relax(Map<Vertex, Integer> dist, Edge e) {
    Vertex u = e.getStartPoint();
    Vertex v = e.getEndPoint();
    if (dist.containsKey(u)) {
        int d = dist.get(u) + (int) e.getWeight();
        if (!dist.containsKey(v) || d < dist.get(v)) {
            dist.put(v, d);
        }
    }
}`,
floyd: `static List<List<Integer>> floydWarshall(DiGraph G) {
    final int INF = Integer.MAX_VALUE;
    int n = G.size();
    // D.get(i).get(j) = shortest known distance from i to j
    List<List<Integer>> D = new ArrayList<>();
    for (int i = 0; i < n; i++) {
        D.add(new ArrayList<Integer>(Collections.nCopies(n, INF)));
        D.get(i).set(i, 0);
    }
    for (Edge e : G.edges()) {
        int u = e.getStartPoint().getIndex();
        int v = e.getEndPoint().getIndex();
        int w = (int) e.getWeight();
        if (w < D.get(u).get(v)) {
            D.get(u).set(v, w);
        }
    }
    // allow k as an intermediate vertex, one k at a time
    for (int k = 0; k < n; k++) {
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                int ik = D.get(i).get(k);
                int kj = D.get(k).get(j);
                if (ik != INF && kj != INF && ik + kj < D.get(i).get(j)) {
                    D.get(i).set(j, ik + kj);
                }
            }
        }
    }
    return D;  // unreachable pairs stay Integer.MAX_VALUE
}`,
clos: `static List<List<Integer>> transitiveClosure(DiGraph G) {
    int n = G.size();
    // R.get(i).get(j) = 1 when j can be reached from i
    List<List<Integer>> R = new ArrayList<>();
    for (int i = 0; i < n; i++) {
        R.add(new ArrayList<Integer>(Collections.nCopies(n, 0)));
        R.get(i).set(i, 1);
    }
    for (Edge e : G.edges()) {
        R.get(e.getStartPoint().getIndex()).set(e.getEndPoint().getIndex(), 1);
    }
    // Warshall: allow k as an intermediate vertex, one k at a time
    for (int k = 0; k < n; k++) {
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                if (R.get(i).get(k) == 1 && R.get(k).get(j) == 1) {
                    R.get(i).set(j, 1);
                }
            }
        }
    }
    return R;
}`,
uf: `static int unionFind(int n, List<List<Integer>> pairs) {
    // parent.get(x) leads to the representative of the group of x
    List<Integer> parent = new ArrayList<>();
    for (int i = 0; i < n; i++) {
        parent.add(i);
    }
    // every vertex starts alone
    int groups = n;
    for (List<Integer> p : pairs) {
        int ra = find(parent, p.get(0));
        int rb = find(parent, p.get(1));
        // different groups: merge them
        if (ra != rb) {
            parent.set(ra, rb);
            groups--;
        }
    }
    return groups;
}
static int find(List<Integer> parent, int x) {
    while (parent.get(x) != x) {
        parent.set(x, parent.get(parent.get(x)));
        x = parent.get(x);
    }
    return x;
}`,
cut: `static int lightestCrossing(Graph G, List<Integer> S) {
    // inS = the vertex numbers on one side of the cut
    Set<Integer> inS = new HashSet<>(S);
    int best = -1;
    for (Edge e : G.edges()) {
        // is each end of the edge inside S?
        boolean a = inS.contains(e.getStartPoint().getIndex());
        boolean b = inS.contains(e.getEndPoint().getIndex());
        int w = (int) e.getWeight();
        // the edge crosses the cut; keep the lightest
        if (a != b && (best == -1 || w < best)) {
            best = w;
        }
    }
    return best;
}`,
maze: `static int mazeSteps(List<String> grid) {
    int R = grid.size();
    int C = grid.get(0).length();
    if (grid.get(0).charAt(0) == '#' || grid.get(R - 1).charAt(C - 1) == '#') {
        return -1;
    }
    // the cell in row r and column c has the number r * C + c
    // dist.get(cell) = steps from the start, -1 = not reached yet
    List<Integer> dist = new ArrayList<>(Collections.nCopies(R * C, -1));
    dist.set(0, 0);
    ArrayDeque<Integer> q = new ArrayDeque<>();
    q.add(0);
    // the four directions: down, up, right, left
    List<Integer> dr = Arrays.asList(1, -1, 0, 0);
    List<Integer> dc = Arrays.asList(0, 0, 1, -1);
    while (!q.isEmpty()) {
        int cur = q.remove();
        int r = cur / C;
        int c = cur % C;
        for (int d = 0; d < 4; d++) {
            int nr = r + dr.get(d);
            int nc = c + dc.get(d);
            // outside the grid, a wall, or already reached: skip
            if (nr < 0 || nc < 0 || nr >= R || nc >= C || grid.get(nr).charAt(nc) == '#' || dist.get(nr * C + nc) != -1) {
                continue;
            }
            dist.set(nr * C + nc, dist.get(cur) + 1);
            q.add(nr * C + nc);
        }
    }
    return dist.get(R * C - 1);
}`,
lvl: `static List<Integer> levelSizes(DiGraph G, Vertex start) {
    // dist = number of edges from start; a vertex that is not in the map is not reached yet
    Map<Vertex, Integer> dist = new HashMap<>();
    dist.put(start, 0);
    LinkedQueue<Vertex> queue = new LinkedQueue<>();
    queue.add(start);
    while (!queue.isEmpty()) {
        Vertex v = queue.remove();
        for (Vertex w : v.neighbors()) {
            if (!dist.containsKey(w)) {
                dist.put(w, dist.get(v) + 1);
                queue.add(w);
            }
        }
    }
    // sizes.get(d) = number of vertices at distance d
    List<Integer> sizes = new ArrayList<>();
    for (int d : dist.values()) {
        // open new levels until level d exists
        while (sizes.size() <= d) {
            sizes.add(0);
        }
        sizes.set(d, sizes.get(d) + 1);
    }
    return sizes;
}`,
bridge: `static List<List<Integer>> findBridges(Graph G) {
    // num = order of discovery, low = earliest vertex reachable from the subtree without the parent edge
    Map<Vertex, Integer> num = new HashMap<>();
    Map<Vertex, Integer> low = new HashMap<>();
    List<List<Integer>> result = new ArrayList<>();
    for (Vertex v : G.vertices()) {
        if (!num.containsKey(v)) {
            dfs(v, null, num, low, result);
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
static void dfs(Vertex v, Vertex parent, Map<Vertex, Integer> num, Map<Vertex, Integer> low, List<List<Integer>> result) {
    num.put(v, num.size() + 1);
    low.put(v, num.get(v));
    for (Vertex w : v.neighbors()) {
        // do not walk back along the edge we came from
        if (w == parent) {
            continue;
        }
        if (!num.containsKey(w)) {
            dfs(w, v, num, low, result);
            low.put(v, Math.min(low.get(v), low.get(w)));
            // nothing below w reaches v or higher up: removing the edge v-w disconnects the graph
            if (low.get(w) > num.get(v)) {
                int a = Math.min(v.getIndex(), w.getIndex());
                int b = Math.max(v.getIndex(), w.getIndex());
                result.add(Arrays.asList(a, b));
            }
        } else {
            low.put(v, Math.min(low.get(v), num.get(w)));
        }
    }
}`,
bicon: `static boolean isBiconnected(Graph G) {
    if (G.size() < 3) {
        return false;
    }
    // first plain connectivity (nothing removed) ...
    if (!connectedWithout(G, null)) {
        return false;
    }
    // ... then connectivity after removing each vertex in turn
    for (Vertex x : G.vertices()) {
        if (!connectedWithout(G, x)) {
            return false;
        }
    }
    return true;
}
// is the graph still connected when the vertex removed is taken away (null = nothing removed)?
static boolean connectedWithout(Graph G, Vertex removed) {
    for (Vertex v : G.vertices()) {
        v.setColor(Graph.WHITE);
    }
    int expected = G.size();
    Vertex start = G.firstVertex();
    if (removed != null) {
        removed.setColor(Graph.BLACK);  // pretend this vertex is removed: no search enters it
        expected = G.size() - 1;
        // do not start the search in the removed vertex
        if (start == removed) {
            for (Vertex v : G.vertices()) {
                if (v != removed) {
                    start = v;
                    break;
                }
            }
        }
    }
    // all remaining vertices must be reached
    return reach(start) == expected;
}
static int reach(Vertex v) {
    v.setColor(Graph.BLACK);
    int count = 1;
    for (Vertex w : v.neighbors()) {
        if (w.getColor() == Graph.WHITE) {
            count += reach(w);
        }
    }
    return count;
}`,
perf: `static boolean hasPerfectMatching(Graph G, int n) {
    // vertices 0 .. n-1 are the left side, n .. 2n-1 the right side
    // matchOf = the left vertex matched to a right vertex (not in the map = free)
    Map<Vertex, Vertex> matchOf = new HashMap<>();
    for (Vertex x : G.vertices()) {
        // a left vertex that cannot be matched: no perfect matching
        if (x.getIndex() < n && !augment(x, new HashSet<Vertex>(), matchOf)) {
            return false;
        }
    }
    return true;
}
static boolean augment(Vertex x, Set<Vertex> seen, Map<Vertex, Vertex> matchOf) {
    for (Vertex y : x.neighbors()) {
        if (seen.contains(y)) {
            continue;
        }
        seen.add(y);
        if (!matchOf.containsKey(y) || augment(matchOf.get(y), seen, matchOf)) {
            matchOf.put(y, x);
            return true;
        }
    }
    return false;
}`,
resid: `static List<List<Integer>> residualEdges(List<List<Integer>> cap, List<List<Integer>> flow) {
    int n = cap.size();
    List<List<Integer>> out = new ArrayList<>();
    for (int u = 0; u < n; u++) {
        for (int v = 0; v < n; v++) {
            // forward capacity left plus the flow that can be cancelled
            int r = cap.get(u).get(v) - flow.get(u).get(v) + flow.get(v).get(u);
            // keep only edges with something left
            if (u != v && r > 0) {
                out.add(Arrays.asList(u, v, r));
            }
        }
    }
    return out;
}`,
disj: `static int edgeDisjointPaths(DiGraph G, Vertex s, Vertex t) {
    int n = G.size();
    // every edge has capacity 1 (parallel edges add up)
    List<List<Integer>> cap = new ArrayList<>();
    for (int i = 0; i < n; i++) {
        cap.add(new ArrayList<Integer>(Collections.nCopies(n, 0)));
    }
    for (Edge e : G.edges()) {
        change(cap, e.getStartPoint().getIndex(), e.getEndPoint().getIndex(), 1);
    }
    int src = s.getIndex();
    int snk = t.getIndex();
    int flow = 0;
    // max flow with augmenting paths found by BFS
    while (true) {
        Map<Integer, Integer> pred = new HashMap<>();
        pred.put(src, src);
        LinkedQueue<Integer> queue = new LinkedQueue<>();
        queue.add(src);
        while (!queue.isEmpty() && !pred.containsKey(snk)) {
            int u = queue.remove();
            for (int v = 0; v < n; v++) {
                if (!pred.containsKey(v) && cap.get(u).get(v) > 0) {
                    pred.put(v, u);
                    queue.add(v);
                }
            }
        }
        // no path left: every extra path would share an edge
        if (!pred.containsKey(snk)) {
            return flow;
        }
        for (int v = snk; v != src; v = pred.get(v)) {
            change(cap, pred.get(v), v, -1);
            change(cap, v, pred.get(v), 1);
        }
        // one more edge-disjoint path
        flow++;
    }
}
// adds x to the capacity from u to v
static void change(List<List<Integer>> cap, int u, int v, int x) {
    cap.get(u).set(v, cap.get(u).get(v) + x);
}`,
knap: `static int knapsack(List<Integer> weights, List<Integer> values, int cap) {
    // best.get(c) = most value with capacity c
    List<Integer> best = new ArrayList<>(Collections.nCopies(cap + 1, 0));
    for (int i = 0; i < weights.size(); i++) {
        int w = weights.get(i);
        // go downwards so each item is used at most once
        for (int c = cap; c >= w; c--) {
            best.set(c, Math.max(best.get(c), best.get(c - w) + values.get(i)));
        }
    }
    return best.get(cap);
}`,
lis: `static int lisLength(List<Integer> arr) {
    // len.get(i) = longest increasing subsequence that ends at position i
    List<Integer> len = new ArrayList<>();
    int best = 0;
    for (int i = 0; i < arr.size(); i++) {
        len.add(1);
        for (int j = 0; j < i; j++) {
            // arr[i] can extend a subsequence that ends at arr[j]
            if (arr.get(j) < arr.get(i)) {
                len.set(i, Math.max(len.get(i), len.get(j) + 1));
            }
        }
        best = Math.max(best, len.get(i));
    }
    return best;
}`,
inv: `static int countInversions(List<Integer> arr) {
    // work on a copy, so the input list stays unchanged
    return sort(new ArrayList<Integer>(arr), 0, arr.size());
}
// merge sort that also counts inversions:
// sorts a[lo..hi) and returns the number of inversions inside it
static int sort(List<Integer> a, int lo, int hi) {
    if (hi - lo < 2) {
        return 0;
    }
    // sort both halves
    int mid = (lo + hi) / 2;
    int inv = sort(a, lo, mid) + sort(a, mid, hi);
    // merge the two sorted halves into a new list
    List<Integer> merged = new ArrayList<>();
    int i = lo;
    int j = mid;
    while (i < mid || j < hi) {
        if (j >= hi || (i < mid && a.get(i) <= a.get(j))) {
            merged.add(a.get(i));
            i++;
        } else {
            merged.add(a.get(j));
            j++;
            // everything left in the left half is larger than this element: that many inversions
            inv += mid - i;
        }
    }
    for (int k = 0; k < merged.size(); k++) {
        a.set(lo + k, merged.get(k));
    }
    return inv;
}`,
kad: `static int maxSubarray(List<Integer> arr) {
    // best sum of a subarray ending at the current position
    int ending = arr.get(0);
    int best = arr.get(0);
    for (int i = 1; i < arr.size(); i++) {
        // extend the previous one, or start again here
        ending = Math.max(arr.get(i), ending + arr.get(i));
        best = Math.max(best, ending);
    }
    return best;
}`,
ways: `static int coinWays(List<Integer> coins, int sum) {
    // ways.get(s) = number of ways to make the sum s
    List<Integer> ways = new ArrayList<>(Collections.nCopies(sum + 1, 0));
    ways.set(0, 1);
    // coins in the outer loop: each combination is counted once
    for (int c : coins) {
        for (int s = c; s <= sum; s++) {
            ways.set(s, ways.get(s) + ways.get(s - c));
        }
    }
    return ways.get(sum);
}`,
kmps: `static List<Integer> kmpSearch(String text, String pat) {
    int m = pat.length();
    // prefix function of the pattern
    List<Integer> f = new ArrayList<>(Collections.nCopies(m, 0));
    int k = 0;
    for (int i = 1; i < m; i++) {
        while (k > 0 && pat.charAt(i) != pat.charAt(k)) {
            k = f.get(k - 1);
        }
        if (pat.charAt(i) == pat.charAt(k)) {
            k++;
        }
        f.set(i, k);
    }
    List<Integer> result = new ArrayList<>();
    k = 0;
    for (int i = 0; i < text.length(); i++) {
        while (k > 0 && text.charAt(i) != pat.charAt(k)) {
            k = f.get(k - 1);
        }
        if (text.charAt(i) == pat.charAt(k)) {
            k++;
        }
        if (k == m) {
            // a full match ends at i
            result.add(i - k + 1);
            k = f.get(k - 1);
        }
    }
    return result;
}`,
per: `static int smallestPeriod(String s) {
    List<Integer> f = new ArrayList<>(Collections.nCopies(s.length(), 0));
    int k = 0;
    for (int i = 1; i < s.length(); i++) {
        while (k > 0 && s.charAt(i) != s.charAt(k)) {
            k = f.get(k - 1);
        }
        if (s.charAt(i) == s.charAt(k)) {
            k++;
        }
        f.set(i, k);
    }
    // the smallest period = length minus the longest border
    return s.length() - f.get(s.length() - 1);
}`,
lcp: `static List<Integer> lcpArray(final String s) {
    int n = s.length();
    // suffix array: suffixes in alphabetical order
    List<Integer> sa = new ArrayList<>();
    for (int i = 0; i < n; i++) {
        sa.add(i);
    }
    Collections.sort(sa, new Comparator<Integer>() {
        public int compare(Integer i, Integer j) {
            return s.substring(i).compareTo(s.substring(j));
        }
    });
    // lcp.get(k) = common prefix length of suffixes sa[k - 1] and sa[k]
    List<Integer> lcp = new ArrayList<>(Collections.nCopies(n, 0));
    for (int k = 1; k < n; k++) {
        int a = sa.get(k - 1);
        int b = sa.get(k);
        int len = 0;
        while (a + len < n && b + len < n && s.charAt(a + len) == s.charAt(b + len)) {
            len++;
        }
        lcp.set(k, len);
    }
    return lcp;
}`,
occ: `static int countOccurrences(final String s, String p) {
    int n = s.length();
    // suffix array: suffixes in alphabetical order
    List<Integer> sa = new ArrayList<>();
    for (int i = 0; i < n; i++) {
        sa.add(i);
    }
    Collections.sort(sa, new Comparator<Integer>() {
        public int compare(Integer i, Integer j) {
            return s.substring(i).compareTo(s.substring(j));
        }
    });
    // binary search for the first suffix that starts with p
    int lo = 0;
    int hi = n;
    while (lo < hi) {
        int m = (lo + hi) / 2;
        if (head(s, sa.get(m), p.length()).compareTo(p) < 0) {
            lo = m + 1;
        } else {
            hi = m;
        }
    }
    // binary search for the end of the suffixes that start with p
    int from = lo;
    hi = n;
    while (lo < hi) {
        int m = (lo + hi) / 2;
        if (head(s, sa.get(m), p.length()).compareTo(p) <= 0) {
            lo = m + 1;
        } else {
            hi = m;
        }
    }
    return lo - from;
}
static String head(String s, int start, int len) {
    return s.substring(start, Math.min(s.length(), start + len));
}`,
lcs: `static int lcsLength(String a, String b) {
    // L.get(i).get(j) = length of the longest common subsequence of the first i and j characters
    List<List<Integer>> L = new ArrayList<>();
    for (int i = 0; i <= a.length(); i++) {
        L.add(new ArrayList<Integer>(Collections.nCopies(b.length() + 1, 0)));
    }
    for (int i = 1; i <= a.length(); i++) {
        for (int j = 1; j <= b.length(); j++) {
            if (a.charAt(i - 1) == b.charAt(j - 1)) {
                L.get(i).set(j, L.get(i - 1).get(j - 1) + 1);
            } else {
                L.get(i).set(j, Math.max(L.get(i - 1).get(j), L.get(i).get(j - 1)));
            }
        }
    }
    return L.get(a.length()).get(b.length());
}`,
trie: `static int trieNodes(List<String> keys) {
    // every different prefix of every key is one node
    Set<String> prefixes = new HashSet<>();
    // the root
    prefixes.add("");
    for (String k : keys) {
        for (int i = 1; i <= k.length(); i++) {
            prefixes.add(k.substring(0, i));
        }
    }
    return prefixes.size();
}`,
aho: `static int countKeyMatches(String text, List<String> keys) {
    int total = 0;
    for (int i = 0; i < text.length(); i++) {
        // try every key at every position
        for (String k : keys) {
            if (text.startsWith(k, i)) {
                total++;
            }
        }
    }
    return total;
}`,
sconn: `static boolean isStronglyConnected(DiGraph G) {
    // Idea: if the first vertex reaches everybody, and everybody reaches the first vertex,
    // then any two vertices are connected through it.
    // Step 1: can the first vertex reach every vertex of G?
    for (Vertex v : G.vertices()) {
        v.setColor(DiGraph.WHITE);
    }
    if (visit(G.firstVertex()) != G.size()) {
        return false;
    }
    // Step 2: "everybody reaches the first vertex" in G means
    // "the first vertex reaches everybody" in the REVERSED graph
    DiGraph R = reverseGraph(G);  // same vertices in the same order, so R.firstVertex() matches
    for (Vertex v : R.vertices()) {
        v.setColor(DiGraph.WHITE);
    }
    return visit(R.firstVertex()) == R.size();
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
}
static DiGraph reverseGraph(DiGraph G) {
    DiGraph R = new DiGraph();
    Map<Vertex, Vertex> copy = new HashMap<>();
    for (Vertex v : G.vertices()) {
        Vertex c = R.addVertex(v.getLabel());
        c.setIndex(v.getIndex());
        copy.put(v, c);
    }
    for (Edge e : G.edges()) {
        Vertex u = copy.get(e.getStartPoint());
        Vertex w = copy.get(e.getEndPoint());
        w.addEdge(u);  // the edge turned around
    }
    return R;
}`,
sdist: `static int shortestDistance(DiGraph G, Vertex s, Vertex t) {
    Map<Vertex, Integer> dist = distances(G, s);
    // t is not in the map: it cannot be reached from s
    if (!dist.containsKey(t)) {
        return -1;
    }
    return dist.get(t);
}
// Dijkstra: shortest distance from src to every vertex it can reach
static Map<Vertex, Integer> distances(DiGraph G, Vertex src) {
    // dist holds only the vertices reached so far; done = their distance is final
    Map<Vertex, Integer> dist = new HashMap<>();
    Set<Vertex> done = new HashSet<>();
    dist.put(src, 0);
    while (true) {
        // find the unfinished vertex with the smallest distance
        Vertex u = null;
        for (Vertex x : dist.keySet()) {
            if (!done.contains(x) && (u == null || dist.get(x) < dist.get(u))) {
                u = x;
            }
        }
        if (u == null) {
            return dist;
        }
        done.add(u);
        // relax: can we reach the neighbour cheaper through u?
        for (Edge e : u.edges()) {
            Vertex w = e.getEndPoint();
            int d = dist.get(u) + (int) e.getWeight();
            if (!dist.containsKey(w) || d < dist.get(w)) {
                dist.put(w, d);
            }
        }
    }
}`,
ccirc: `static boolean isCloseCircle(DiGraph G, Vertex v, int z) {
    Map<Vertex, Integer> dist = distances(G, v);
    // Every vertex must be reached, and within distance z
    for (Vertex x : G.vertices()) {
        if (!dist.containsKey(x) || dist.get(x) > z) {
            return false;
        }
    }
    return true;
}
// Dijkstra: shortest distance from src to every vertex it can reach
static Map<Vertex, Integer> distances(DiGraph G, Vertex src) {
    // dist holds only the vertices reached so far; done = their distance is final
    Map<Vertex, Integer> dist = new HashMap<>();
    Set<Vertex> done = new HashSet<>();
    dist.put(src, 0);
    while (true) {
        // find the unfinished vertex with the smallest distance
        Vertex u = null;
        for (Vertex x : dist.keySet()) {
            if (!done.contains(x) && (u == null || dist.get(x) < dist.get(u))) {
                u = x;
            }
        }
        if (u == null) {
            return dist;
        }
        done.add(u);
        // relax: can we reach the neighbour cheaper through u?
        for (Edge e : u.edges()) {
            Vertex w = e.getEndPoint();
            int d = dist.get(u) + (int) e.getWeight();
            if (!dist.containsKey(w) || d < dist.get(w)) {
                dist.put(w, d);
            }
        }
    }
}`
};
/* the two B-tree solutions only need a different parameter type */
(function () {
  var S = require('./exsimple.js');
  ['bt', 'bsplit'].forEach(function (id) {
    module.exports[id] = S[id].split('\n').slice(1).join('\n').replace('int[] keys', 'List<Integer> keys');
  });
})();
