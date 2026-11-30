/* Java reference solutions (Java 8 syntax) for the exercises that were first written in JavaScript.
   Convention for "unreachable / infinite": Integer.MAX_VALUE. Merged into the exercise list by exdata.js. */
module.exports = {
gsort: `static String[] sortByGrowth(String[] names) {
    final List<String> ladder = Arrays.asList("1", "log n", "sqrt n", "n", "n log n", "n^2", "n^3", "2^n", "n!");
    String[] out = names.clone();
    Arrays.sort(out, new Comparator<String>() {
        public int compare(String a, String b) {
            return ladder.indexOf(a) - ladder.indexOf(b);
        }
    });
    return out;
}`,
cross: `static int firstCrossover(int c) {
    int last = 0;
    for (int n = 1; n <= 200; n++)
        if (Math.pow(2, n) <= (double) c * n * n * n)
            last = n;
    return last + 1;
}`,
loops3: `static int[] loopCounts(int n) {
    int a = 0, b = 0, c = 0;
    for (int i = 1; i <= n; i *= 2)
        for (int j = 0; j < n; j++)
            a++;
    for (int i = n; i >= 1; i = i / 2)
        for (int j = 1; j <= i; j++)
            b++;
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++)
            c++;
    return new int[] {a, b, c};
}`,
expo: `static int growthExponent(int t1, int t2) {
    return (int) Math.round(Math.log((double) t2 / t1) / Math.log(2));
}`,
lin: `static int linearSearchCost(int[] arr, int key) {
    int count = 0;
    for (int i = 0; i < arr.length; i++) {
        count++;
        if (arr[i] == key)
            return count;
    }
    return count;
}`,
bin: `static int binarySearchCost(int[] arr, int key) {
    int lo = 0, hi = arr.length - 1, rounds = 0;
    while (lo <= hi) {
        rounds++;
        int mid = (lo + hi) / 2;
        if (arr[mid] == key)
            return rounds;
        if (arr[mid] < key)
            lo = mid + 1;
        else
            hi = mid - 1;
    }
    return rounds;
}`,
rcase: `static String dominantLevel(int a, int b, int k) {
    double q = Math.pow(b, k);
    if (a < q)
        return "root";
    if (a == q)
        return "all";
    return "leaves";
}`,
rtot: `static int treeTotal(int a, int b, int h) {
    double n = Math.pow(b, h);
    double total = 0;
    for (int i = 0; i < h; i++)
        total += Math.pow(a, i) * (n / Math.pow(b, i));
    return (int) Math.round(total + Math.pow(a, h));
}`,
fibc: `static int fibCalls(int n) {
    int[] c = new int[Math.max(2, n + 1)];
    c[0] = 1;
    c[1] = 1;
    for (int i = 2; i <= n; i++)
        c[i] = 1 + c[i - 1] + c[i - 2];
    return c[n];
}`,
tomat: `static int[][] toMatrix(int[][] adj) {
    int n = adj.length;
    int[][] m = new int[n][n];
    for (int u = 0; u < n; u++)
        for (int w : adj[u])
            m[u][w] = 1;
    return m;
}`,
indeg: `static int[][] degrees(int[][] adj) {
    int[] inDeg = new int[adj.length], outDeg = new int[adj.length];
    for (int u = 0; u < adj.length; u++) {
        outDeg[u] = adj[u].length;
        for (int w : adj[u])
            inDeg[w]++;
    }
    return new int[][] {inDeg, outDeg};
}`,
istree: `static boolean isTree(int[][] adj) {
    int n = adj.length, edges = 0;
    for (int[] row : adj)
        edges += row.length;
    if (edges / 2 != n - 1)
        return false;
    boolean[] seen = new boolean[n];
    return visit(adj, 0, seen) == n;
}
static int visit(int[][] adj, int v, boolean[] seen) {
    seen[v] = true;
    int count = 1;
    for (int w : adj[v])
        if (!seen[w])
            count += visit(adj, w, seen);
    return count;
}`,
dfspre: `static int[] dfsOrder(int[][] adj, int start) {
    boolean[] seen = new boolean[adj.length];
    List<Integer> order = new ArrayList<>();
    dfs(adj, start, seen, order);
    int[] out = new int[order.size()];
    for (int i = 0; i < out.length; i++)
        out[i] = order.get(i);
    return out;
}
static void dfs(int[][] adj, int v, boolean[] seen, List<Integer> order) {
    seen[v] = true;
    order.add(v);
    for (int w : adj[v])
        if (!seen[w])
            dfs(adj, w, seen, order);
}`,
path: `static boolean hasPath(int[][] adj, int s, int t) {
    boolean[] seen = new boolean[adj.length];
    dfs(adj, s, seen);
    return seen[t];
}
static void dfs(int[][] adj, int v, boolean[] seen) {
    seen[v] = true;
    for (int w : adj[v])
        if (!seen[w])
            dfs(adj, w, seen);
}`,
fin: `static int[] finishOrder(int[][] adj) {
    boolean[] seen = new boolean[adj.length];
    List<Integer> out = new ArrayList<>();
    for (int v = 0; v < adj.length; v++)
        if (!seen[v])
            dfs(adj, v, seen, out);
    int[] r = new int[out.size()];
    for (int i = 0; i < r.length; i++)
        r[i] = out.get(i);
    return r;
}
static void dfs(int[][] adj, int v, boolean[] seen, List<Integer> out) {
    seen[v] = true;
    for (int w : adj[v])
        if (!seen[w])
            dfs(adj, w, seen, out);
    out.add(v);  // finished: all neighbours done
}`,
rev: `static int[][] reverseGraph(int[][] adj) {
    int n = adj.length;
    List<List<Integer>> rev = new ArrayList<>();
    for (int i = 0; i < n; i++)
        rev.add(new ArrayList<Integer>());
    for (int u = 0; u < n; u++)
        for (int w : adj[u])
            rev.get(w).add(u);
    int[][] out = new int[n][];
    for (int i = 0; i < n; i++) {
        out[i] = new int[rev.get(i).size()];
        for (int j = 0; j < out[i].length; j++)
            out[i][j] = rev.get(i).get(j);
    }
    return out;
}`,
scc: `static int sccCount(int[][] adj) {
    int n = adj.length;
    boolean[] seen = new boolean[n];
    List<Integer> order = new ArrayList<>();
    for (int v = 0; v < n; v++)
        if (!seen[v])
            dfs1(adj, v, seen, order);
    List<List<Integer>> rev = new ArrayList<>();
    for (int i = 0; i < n; i++)
        rev.add(new ArrayList<Integer>());
    for (int u = 0; u < n; u++)
        for (int w : adj[u])
            rev.get(w).add(u);
    boolean[] seen2 = new boolean[n];
    int count = 0;
    for (int i = n - 1; i >= 0; i--) {
        int v = order.get(i);
        if (!seen2[v]) {
            count++;
            dfs2(rev, v, seen2);
        }
    }
    return count;
}
static void dfs1(int[][] adj, int v, boolean[] seen, List<Integer> order) {
    seen[v] = true;
    for (int w : adj[v])
        if (!seen[w])
            dfs1(adj, w, seen, order);
    order.add(v);
}
static void dfs2(List<List<Integer>> g, int v, boolean[] seen) {
    seen[v] = true;
    for (int w : g.get(v))
        if (!seen[w])
            dfs2(g, w, seen);
}`,
bell: `static Object bellmanFord(int n, int[][] edges, int src) {
    final int INF = Integer.MAX_VALUE;
    int[] dist = new int[n];
    Arrays.fill(dist, INF);
    dist[src] = 0;
    for (int round = 0; round < n - 1; round++)
        for (int[] e : edges)
            if (dist[e[0]] != INF && dist[e[0]] + e[2] < dist[e[1]])
                dist[e[1]] = dist[e[0]] + e[2];
    for (int[] e : edges)
        if (dist[e[0]] != INF && dist[e[0]] + e[2] < dist[e[1]])
            return "negative cycle";
    return dist;  // unreachable vertices stay Integer.MAX_VALUE
}`,
within: `static int countWithin(int n, int[][] edges, int src, int limit) {
    final long INF = Long.MAX_VALUE / 4;
    long[] dist = new long[n];
    Arrays.fill(dist, INF);
    dist[src] = 0;
    for (int round = 0; round < n; round++)
        for (int[] e : edges)
            if (dist[e[0]] + e[2] < dist[e[1]])
                dist[e[1]] = dist[e[0]] + e[2];
    int count = 0;
    for (long d : dist)
        if (d <= limit)
            count++;
    return count;
}`,
floyd: `static int[][] floydWarshall(int n, int[][] edges) {
    final int INF = Integer.MAX_VALUE;
    int[][] D = new int[n][n];
    for (int i = 0; i < n; i++) {
        Arrays.fill(D[i], INF);
        D[i][i] = 0;
    }
    for (int[] e : edges)
        if (e[2] < D[e[0]][e[1]])
            D[e[0]][e[1]] = e[2];
    for (int k = 0; k < n; k++)
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++)
                if (D[i][k] != INF && D[k][j] != INF && D[i][k] + D[k][j] < D[i][j])
                    D[i][j] = D[i][k] + D[k][j];
    return D;  // unreachable pairs stay Integer.MAX_VALUE
}`,
clos: `static int[][] transitiveClosure(int[][] adj) {
    int n = adj.length;
    int[][] R = new int[n][n];
    for (int i = 0; i < n; i++)
        R[i][i] = 1;
    for (int u = 0; u < n; u++)
        for (int w : adj[u])
            R[u][w] = 1;
    for (int k = 0; k < n; k++)
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++)
                if (R[i][k] == 1 && R[k][j] == 1)
                    R[i][j] = 1;
    return R;
}`,
uf: `static int unionFind(int n, int[][] pairs) {
    int[] parent = new int[n];
    for (int i = 0; i < n; i++)
        parent[i] = i;
    int groups = n;
    for (int[] p : pairs) {
        int ra = find(parent, p[0]), rb = find(parent, p[1]);
        if (ra != rb) {
            parent[ra] = rb;
            groups--;
        }
    }
    return groups;
}
static int find(int[] parent, int x) {
    while (parent[x] != x) {
        parent[x] = parent[parent[x]];
        x = parent[x];
    }
    return x;
}`,
cut: `static int lightestCrossing(int[][] edges, int[] S) {
    Set<Integer> inS = new HashSet<>();
    for (int v : S)
        inS.add(v);
    int best = -1;
    for (int[] e : edges)
        if (inS.contains(e[0]) != inS.contains(e[1]) && (best == -1 || e[2] < best))
            best = e[2];
    return best;
}`,
maze: `static int mazeSteps(String[] grid) {
    int R = grid.length, C = grid[0].length();
    if (grid[0].charAt(0) == '#' || grid[R - 1].charAt(C - 1) == '#')
        return -1;
    int[][] dist = new int[R][C];
    for (int[] row : dist)
        Arrays.fill(row, -1);
    dist[0][0] = 0;
    ArrayDeque<int[]> q = new ArrayDeque<>();
    q.add(new int[] {0, 0});
    int[] dr = {1, -1, 0, 0}, dc = {0, 0, 1, -1};
    while (!q.isEmpty()) {
        int[] cur = q.remove();
        for (int d = 0; d < 4; d++) {
            int nr = cur[0] + dr[d], nc = cur[1] + dc[d];
            if (nr < 0 || nc < 0 || nr >= R || nc >= C || grid[nr].charAt(nc) == '#' || dist[nr][nc] != -1)
                continue;
            dist[nr][nc] = dist[cur[0]][cur[1]] + 1;
            q.add(new int[] {nr, nc});
        }
    }
    return dist[R - 1][C - 1];
}`,
lvl: `static int[] levelSizes(int[][] adj, int start) {
    int[] dist = new int[adj.length];
    Arrays.fill(dist, -1);
    dist[start] = 0;
    ArrayDeque<Integer> q = new ArrayDeque<>();
    q.add(start);
    int maxD = 0;
    while (!q.isEmpty()) {
        int v = q.remove();
        for (int w : adj[v])
            if (dist[w] == -1) {
                dist[w] = dist[v] + 1;
                maxD = Math.max(maxD, dist[w]);
                q.add(w);
            }
    }
    int[] sizes = new int[maxD + 1];
    for (int d : dist)
        if (d >= 0)
            sizes[d]++;
    return sizes;
}`,
bridge: `static int[][] findBridges(int[][] adj) {
    int n = adj.length;
    int[] num = new int[n], low = new int[n], clock = new int[1];
    List<int[]> out = new ArrayList<>();
    for (int v = 0; v < n; v++)
        if (num[v] == 0)
            dfs(adj, v, -1, num, low, clock, out);
    Collections.sort(out, new Comparator<int[]>() {
        public int compare(int[] a, int[] b) {
            return a[0] != b[0] ? a[0] - b[0] : a[1] - b[1];
        }
    });
    return out.toArray(new int[0][]);
}
static void dfs(int[][] adj, int v, int parent, int[] num, int[] low, int[] clock, List<int[]> out) {
    num[v] = low[v] = ++clock[0];
    for (int w : adj[v]) {
        if (w == parent)
            continue;
        if (num[w] == 0) {
            dfs(adj, w, v, num, low, clock, out);
            low[v] = Math.min(low[v], low[w]);
            if (low[w] > num[v])
                out.add(new int[] {Math.min(v, w), Math.max(v, w)});
        } else
            low[v] = Math.min(low[v], num[w]);
    }
}`,
bicon: `static boolean isBiconnected(int[][] adj) {
    int n = adj.length;
    if (n < 3)
        return false;
    for (int skip = -1; skip < n; skip++) {  // skip = -1 checks plain connectivity
        boolean[] seen = new boolean[n];
        int start = skip == 0 ? 1 : 0;
        int count = reach(adj, start, skip, seen);
        if (count != (skip == -1 ? n : n - 1))
            return false;
    }
    return true;
}
static int reach(int[][] adj, int v, int skip, boolean[] seen) {
    seen[v] = true;
    int count = 1;
    for (int w : adj[v])
        if (w != skip && !seen[w])
            count += reach(adj, w, skip, seen);
    return count;
}`,
perf: `static boolean hasPerfectMatching(int[][] adj) {
    int n = adj.length;
    int[] matchRight = new int[n];
    Arrays.fill(matchRight, -1);
    for (int x = 0; x < n; x++)
        if (!augment(adj, x, new boolean[n], matchRight))
            return false;
    return true;
}
static boolean augment(int[][] adj, int x, boolean[] seen, int[] matchRight) {
    for (int y : adj[x]) {
        if (seen[y])
            continue;
        seen[y] = true;
        if (matchRight[y] == -1 || augment(adj, matchRight[y], seen, matchRight)) {
            matchRight[y] = x;
            return true;
        }
    }
    return false;
}`,
resid: `static int[][] residualEdges(int[][] cap, int[][] flow) {
    int n = cap.length;
    List<int[]> out = new ArrayList<>();
    for (int u = 0; u < n; u++)
        for (int v = 0; v < n; v++) {
            int r = cap[u][v] - flow[u][v] + flow[v][u];
            if (u != v && r > 0)
                out.add(new int[] {u, v, r});
        }
    return out.toArray(new int[0][]);
}`,
disj: `static int edgeDisjointPaths(int n, int[][] edges, int s, int t) {
    int[][] cap = new int[n][n];
    for (int[] e : edges)
        cap[e[0]][e[1]]++;
    int flow = 0;
    while (true) {
        int[] pred = new int[n];
        Arrays.fill(pred, -1);
        pred[s] = s;
        ArrayDeque<Integer> q = new ArrayDeque<>();
        q.add(s);
        while (!q.isEmpty() && pred[t] == -1) {
            int u = q.remove();
            for (int v = 0; v < n; v++)
                if (pred[v] == -1 && cap[u][v] > 0) {
                    pred[v] = u;
                    q.add(v);
                }
        }
        if (pred[t] == -1)
            return flow;
        for (int v = t; v != s; v = pred[v]) {
            cap[pred[v]][v]--;
            cap[v][pred[v]]++;
        }
        flow++;
    }
}`,
knap: `static int knapsack(int[] weights, int[] values, int cap) {
    int[] best = new int[cap + 1];
    for (int i = 0; i < weights.length; i++)
        for (int c = cap; c >= weights[i]; c--)
            best[c] = Math.max(best[c], best[c - weights[i]] + values[i]);
    return best[cap];
}`,
lis: `static int lisLength(int[] arr) {
    int[] len = new int[arr.length];
    int best = 0;
    for (int i = 0; i < arr.length; i++) {
        len[i] = 1;
        for (int j = 0; j < i; j++)
            if (arr[j] < arr[i])
                len[i] = Math.max(len[i], len[j] + 1);
        best = Math.max(best, len[i]);
    }
    return best;
}`,
inv: `static int countInversions(int[] arr) {
    return sort(arr.clone(), new int[arr.length], 0, arr.length);
}
/**
 * sorts a[lo..hi) and returns the number of inversions inside it
 */
static int sort(int[] a, int[] tmp, int lo, int hi) {
    if (hi - lo < 2)
        return 0;
    int mid = (lo + hi) / 2;
    int inv = sort(a, tmp, lo, mid) + sort(a, tmp, mid, hi);
    int i = lo, j = mid, k = lo;
    while (i < mid || j < hi) {
        if (j >= hi || (i < mid && a[i] <= a[j]))
            tmp[k++] = a[i++];
        else {
            tmp[k++] = a[j++];
            inv += mid - i;
        }
    }
    for (k = lo; k < hi; k++)
        a[k] = tmp[k];
    return inv;
}`,
kad: `static int maxSubarray(int[] arr) {
    int ending = arr[0], best = arr[0];
    for (int i = 1; i < arr.length; i++) {
        ending = Math.max(arr[i], ending + arr[i]);
        best = Math.max(best, ending);
    }
    return best;
}`,
ways: `static int coinWays(int[] coins, int sum) {
    int[] ways = new int[sum + 1];
    ways[0] = 1;
    for (int c : coins)
        for (int s = c; s <= sum; s++)
            ways[s] += ways[s - c];
    return ways[sum];
}`,
kmps: `static int[] kmpSearch(String text, String pat) {
    int m = pat.length();
    int[] f = new int[m];
    for (int i = 1, k = 0; i < m; i++) {
        while (k > 0 && pat.charAt(i) != pat.charAt(k))
            k = f[k - 1];
        if (pat.charAt(i) == pat.charAt(k))
            k++;
        f[i] = k;
    }
    List<Integer> out = new ArrayList<>();
    for (int i = 0, k = 0; i < text.length(); i++) {
        while (k > 0 && text.charAt(i) != pat.charAt(k))
            k = f[k - 1];
        if (text.charAt(i) == pat.charAt(k))
            k++;
        if (k == m) {
            out.add(i - k + 1);
            k = f[k - 1];
        }
    }
    int[] r = new int[out.size()];
    for (int i = 0; i < r.length; i++)
        r[i] = out.get(i);
    return r;
}`,
per: `static int smallestPeriod(String s) {
    int[] f = new int[s.length()];
    for (int i = 1, k = 0; i < s.length(); i++) {
        while (k > 0 && s.charAt(i) != s.charAt(k))
            k = f[k - 1];
        if (s.charAt(i) == s.charAt(k))
            k++;
        f[i] = k;
    }
    return s.length() - f[s.length() - 1];
}`,
lcp: `static int[] lcpArray(final String s) {
    int n = s.length();
    if (n == 0)
        return new int[0];
    Integer[] sa = new Integer[n];
    for (int i = 0; i < n; i++)
        sa[i] = i;
    Arrays.sort(sa, new Comparator<Integer>() {
        public int compare(Integer i, Integer j) {
            return s.substring(i).compareTo(s.substring(j));
        }
    });
    int[] lcp = new int[n];
    for (int k = 1; k < n; k++) {
        int a = sa[k - 1], b = sa[k], len = 0;
        while (a + len < n && b + len < n && s.charAt(a + len) == s.charAt(b + len))
            len++;
        lcp[k] = len;
    }
    return lcp;
}`,
occ: `static int countOccurrences(final String s, String p) {
    int n = s.length();
    Integer[] sa = new Integer[n];
    for (int i = 0; i < n; i++)
        sa[i] = i;
    Arrays.sort(sa, new Comparator<Integer>() {
        public int compare(Integer i, Integer j) {
            return s.substring(i).compareTo(s.substring(j));
        }
    });
    int lo = 0, hi = n;
    while (lo < hi) {
        int m = (lo + hi) / 2;
        if (head(s, sa[m], p.length()).compareTo(p) < 0)
            lo = m + 1;
        else
            hi = m;
    }
    int from = lo;
    hi = n;
    while (lo < hi) {
        int m = (lo + hi) / 2;
        if (head(s, sa[m], p.length()).compareTo(p) <= 0)
            lo = m + 1;
        else
            hi = m;
    }
    return lo - from;
}
static String head(String s, int start, int len) {
    return s.substring(start, Math.min(s.length(), start + len));
}`,
lcs: `static int lcsLength(String a, String b) {
    int[][] L = new int[a.length() + 1][b.length() + 1];
    for (int i = 1; i <= a.length(); i++)
        for (int j = 1; j <= b.length(); j++)
            L[i][j] = a.charAt(i - 1) == b.charAt(j - 1) ? L[i - 1][j - 1] + 1 : Math.max(L[i - 1][j], L[i][j - 1]);
    return L[a.length()][b.length()];
}`,
edit1: `static boolean oneEditApart(String a, String b) {
    if (Math.abs(a.length() - b.length()) > 1 || a.equals(b))
        return false;
    int i = 0;
    while (i < a.length() && i < b.length() && a.charAt(i) == b.charAt(i))
        i++;
    if (a.length() == b.length())
        return a.substring(i + 1).equals(b.substring(i + 1));
    if (a.length() < b.length())
        return a.substring(i).equals(b.substring(i + 1));
    return a.substring(i + 1).equals(b.substring(i));
}`,
trie: `static int trieNodes(String[] keys) {
    Set<String> prefixes = new HashSet<>();
    prefixes.add("");
    for (String k : keys)
        for (int i = 1; i <= k.length(); i++)
            prefixes.add(k.substring(0, i));
    return prefixes.size();
}`,
aho: `static int countKeyMatches(String text, String[] keys) {
    int total = 0;
    for (int i = 0; i < text.length(); i++)
        for (String k : keys)
            if (text.startsWith(k, i))
                total++;
    return total;
}`,
disk: `static int diskTime(int blocks, int consecutive) {
    if (blocks == 0)
        return 0;
    return consecutive != 0 ? 9000 + blocks * 40 : blocks * (9000 + 40);
}`,
xsort: `static int externalSortIO(int N, int M) {
    int runs = (N + M - 1) / M, passes = 0;
    while (runs > 1) {
        runs = (runs + (M - 1) - 1) / (M - 1);
        passes++;
    }
    return 2 * N * (1 + passes);
}`,
bmax: `static int btreeMaxKeys(int t, int h) {
    return (int) Math.round(Math.pow(2 * t, h)) - 1;
}`,
bsplit: `static int btreeSplits(int t, int[] keys) {
    Node root = new Node();
    int splits = 0;
    for (int key : keys) {
        List<Node> pathNodes = new ArrayList<>();
        List<Integer> pathIdx = new ArrayList<>();
        Node x = root;
        while (!x.kids.isEmpty()) {
            int i = 0;
            while (i < x.keys.size() && key > x.keys.get(i))
                i++;
            pathNodes.add(x);
            pathIdx.add(i);
            x = x.kids.get(i);
        }
        int i = 0;
        while (i < x.keys.size() && key > x.keys.get(i))
            i++;
        x.keys.add(i, key);
        while (x.keys.size() >= 2 * t - 1) {
            splits++;
            int mid = t - 1, up = x.keys.get(mid);
            Node right = new Node();
            right.keys.addAll(x.keys.subList(mid + 1, x.keys.size()));
            if (!x.kids.isEmpty())
                right.kids.addAll(x.kids.subList(mid + 1, x.kids.size()));
            x.keys = new ArrayList<>(x.keys.subList(0, mid));
            if (!x.kids.isEmpty())
                x.kids = new ArrayList<>(x.kids.subList(0, mid + 1));
            if (pathNodes.isEmpty()) {
                Node nr = new Node();
                nr.keys.add(up);
                nr.kids.add(x);
                nr.kids.add(right);
                root = nr;
                break;
            }
            Node parent = pathNodes.remove(pathNodes.size() - 1);
            int pi = pathIdx.remove(pathIdx.size() - 1);
            parent.keys.add(pi, up);
            parent.kids.add(pi + 1, right);
            x = parent;
        }
    }
    return splits;
}
static class Node {
    List<Integer> keys = new ArrayList<>();
    List<Node> kids = new ArrayList<>();
}`
};
