/* node-only: JavaScript twins of the Java demos. The page runs them directly in the code box (a browser cannot run Java).
   Each program uses print(...) for output. build.js runs them once and stores the output. */
module.exports = {
f11: `// 1.1  f(n) = Θ(g(n)): the step count stays inside a band c1*g(n) .. c2*g(n) from some n0 on.
// Here f(n) = n(n-1)/2 (the pairs-loop of exercise 1.3c) and g(n) = n^2. Try c1 = 0.25 and c2 = 0.5.
const c1 = 0.25, c2 = 0.5;
function f(n) { return n * (n - 1) / 2; }
print("n".padStart(6), "f(n)".padStart(10), "f(n)/n^2".padStart(10), "inside the band?");
for (const n of [2, 10, 100, 1000, 100000]) {
  const ratio = f(n) / (n * n);
  print(String(n).padStart(6), String(f(n)).padStart(10), ratio.toFixed(4).padStart(10), c1 <= ratio && ratio <= c2);
}
print("The ratio tends to 0.5 from below, so f(n) = Θ(n²).");
print("Edit c1 above to 0.6 and run again: the band no longer holds, because 0.6 is bigger than the ratio.");`,

f12: `// 1.2  How big the classes really are for n = 50 (number of digits of the step count).
const n = 50;
function fact(k) { let r = 1n; for (let i = 2n; i <= BigInt(k); i++) r *= i; return r; }
const classes = [
  ["log n", BigInt(Math.ceil(Math.log2(n)))], ["n", BigInt(n)], ["n log n", BigInt(Math.round(n * Math.log2(n)))],
  ["n^2", BigInt(n) ** 2n], ["n^3", BigInt(n) ** 3n], ["2^n", 2n ** BigInt(n)], ["n!", fact(n)]
];
for (const [name, v] of classes) print(name.padEnd(8), String(v).length + " digits   " + (String(v).length > 12 ? "(huge)" : String(v)));
print("");
const perSec = 1e9;
print("At 10^9 steps per second and n = 50:");
print("  n^3 steps take", (50 ** 3 / perSec).toFixed(6), "seconds");
print("  2^n steps take", (2 ** 50 / perSec / 86400).toFixed(1), "days");
print("At n = 100, 2^n steps take about", (2 ** 100 / perSec / (365.25 * 86400)).toExponential(1), "years.");`,

f13: `// 1.3  Counting loop iterations for n = 16: simulate the three loop nests.
const n = 16;
let a = 0, b = 0, c = 0;
for (let i = 1; i <= n; i *= 2) for (let j = 0; j < n; j++) a++;                 // (a) rows of n, log2(n)+1 rows
for (let i = n; i >= 1; i = Math.floor(i / 2)) for (let j = 1; j <= i; j++) b++;   // (b) rows 16, 8, 4, 2, 1
for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) c++;                 // (c) rows 15, 14, ..., 0
print("(a) i doubles, j runs n times :", a, "= n*(log2 n + 1) =", n * (Math.log2(n) + 1), " -> Θ(n log n)");
print("(b) j runs up to i, i halves  :", b, "= 2n - 1 =", 2 * n - 1, "-> Θ(n)");
print("(c) j starts after i          :", c, "= n(n-1)/2 =", n * (n - 1) / 2, "-> Θ(n²)");
print("");
print("n".padStart(5), "(a)".padStart(8), "(b)".padStart(6), "(c)".padStart(8));
for (const m of [4, 8, 16, 32, 64]) {
  let x = 0, y = 0, z = 0;
  for (let i = 1; i <= m; i *= 2) for (let j = 0; j < m; j++) x++;
  for (let i = m; i >= 1; i = Math.floor(i / 2)) for (let j = 1; j <= i; j++) y++;
  for (let i = 0; i < m; i++) for (let j = i + 1; j < m; j++) z++;
  print(String(m).padStart(5), String(x).padStart(8), String(y).padStart(6), String(z).padStart(8));
}
print("Doubling n roughly doubles (b), and quadruples (c).");`,

f14: `// 1.4  Predict the exponent from two measurements: time for n and for 2n. ratio = 2^k.
// Here we COUNT steps instead of timing, so the result is exact and repeatable.
function quadratic(n) { let s = 0; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) s++; return s; }
function nlogn(n) { let s = 0; for (let i = 1; i < n; i *= 2) for (let j = 0; j < n; j++) s++; return s; }
function cubic(n) { let s = 0; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) for (let k = 0; k < n; k++) s++; return s; }
function linear(n) { let s = 0; for (let i = 0; i < n; i++) s++; return s; }
print("algorithm".padEnd(10), "steps(n)".padStart(10), "steps(2n)".padStart(10), "ratio".padStart(7), "  k = log2(ratio)");
for (const [name, fn, n] of [["linear", linear, 4096], ["n log n", nlogn, 4096], ["quadratic", quadratic, 512], ["cubic", cubic, 64]]) {
  const t1 = fn(n), t2 = fn(2 * n), ratio = t2 / t1;
  print(name.padEnd(10), String(t1).padStart(10), String(t2).padStart(10), ratio.toFixed(2).padStart(7), "  ", Math.log2(ratio).toFixed(2));
}
print("ratio 2 -> linear (n log n gives a bit more than 2), 4 -> quadratic, 8 -> cubic. Use the RATIO, the constant c cancels.");`,

f15: `// 1.5  Best, worst and average case of linear search in an array of n = 8 cells.
const arr = [7, 3, 9, 1, 8, 2, 6, 4];
function cost(key) { let c = 0; for (const x of arr) { c++; if (x === key) break; } return c; }
print("key".padStart(4), "comparisons");
let sum = 0;
for (const key of arr) { const c = cost(key); sum += c; print(String(key).padStart(4), c); }
print("absent key 99 :", cost(99));
print("best case   =", Math.min(...arr.map(cost)), " (key in the first cell)");
print("worst case  =", cost(99), " (key last or absent)");
print("average     =", sum / arr.length, " = (1 + 2 + ... + 8) / 8 = (n + 1) / 2, still Θ(n)");`,

f21: `// 2.1  Recursion tree of T(n) = 2T(n/2) + n for n = 8: add the work level by level.
function levels(a, b, n, work) {
  const out = [];
  for (let size = n, calls = 1; size >= 1; size = Math.floor(size / b), calls *= a)
    out.push({ calls, size, sum: calls * work(size) });
  return out;
}
function show(title, a, b, n, work) {
  print(title);
  print("  level  calls  size  work/call  level sum");
  let total = 0;
  levels(a, b, n, work).forEach((l, i) => { total += l.sum; print("  " + String(i).padStart(5), String(l.calls).padStart(6), String(l.size).padStart(5), String(work(l.size)).padStart(10), String(l.sum).padStart(10)); });
  print("  total work =", total);
}
show("T(n) = 2T(n/2) + n (merge sort), n = 8  -> every level sums to n, log2(n)+1 levels: Θ(n log n)", 2, 2, 8, s => s);
show("T(n) = 4T(n/2) + n, n = 8  -> sums double, the leaves dominate: Θ(n²)", 4, 2, 8, s => s);
show("T(n) = T(n/2) + n, n = 8  -> sums shrink, the root dominates: Θ(n)", 1, 2, 8, s => s);`,

f22: `// 2.2  One graph stored two ways: adjacency list (Θ(V+E) memory) and adjacency matrix (Θ(V²) memory).
const names = "ABCDE";
const edges = [[0, 1, 4], [0, 2, 1], [2, 1, 2], [1, 3, 5], [3, 4, 3]];     // undirected, weighted
const n = 5;
const list = names.split("").map(() => []);
const matrix = Array.from({ length: n }, () => new Array(n).fill(0));
for (const [u, v, w] of edges) { list[u].push([v, w]); list[v].push([u, w]); matrix[u][v] = matrix[v][u] = w; }
print("adjacency list:");
list.forEach((row, u) => print("  " + names[u] + " -> " + row.map(([v, w]) => names[v] + "(" + w + ")").join(" ")));
print("adjacency matrix (0 = no edge):");
print("     " + names.split("").join("  "));
matrix.forEach((row, u) => print("  " + names[u] + "  " + row.join("  ")));
let entries = 0; for (const r of list) entries += r.length;
print("list entries:", entries, "(2E, E =", edges.length + ") ; matrix cells:", n * n);
print("degree of each vertex:", list.map((r, u) => names[u] + "=" + r.length).join("  "));
print("Is there an edge B-D?  list: scan B's list, cost = degree.   matrix: one lookup,", matrix[1][3] !== 0);`,

f23: `// 2.3  DFS with colours: WHITE (new), GRAY (on the current path), BLACK (finished).
// An edge to a GRAY vertex is a back edge and closes a cycle. Graph: A->B, B->C, C->A, A->D.
const names = "ABCD", adj = [[1, 3], [2], [0], []];
const color = new Array(4).fill("WHITE"), start = [], finish = [];
let clock = 0, cycle = null;
function dfs(u, depth) {
  color[u] = "GRAY"; start[u] = ++clock;
  print("  ".repeat(depth) + "enter " + names[u] + " (GRAY, time " + start[u] + ")");
  for (const w of adj[u]) {
    if (color[w] === "WHITE") dfs(w, depth + 1);
    else if (color[w] === "GRAY") { print("  ".repeat(depth + 1) + "edge " + names[u] + "->" + names[w] + " leads to a GRAY vertex: BACK EDGE, cycle!"); cycle = names[u] + "->" + names[w]; }
    else print("  ".repeat(depth + 1) + "edge " + names[u] + "->" + names[w] + " leads to a BLACK vertex: harmless");
  }
  color[u] = "BLACK"; finish[u] = ++clock;
  print("  ".repeat(depth) + "leave " + names[u] + " (BLACK, time " + finish[u] + ")");
}
for (let u = 0; u < 4; u++) if (color[u] === "WHITE") dfs(u, 0);
print("cycle found via back edge", cycle);
print("start/finish times:", names.split("").map((c, i) => c + "[" + start[i] + "," + finish[i] + "]").join(" "));
print("Cost: Θ(V + E) with adjacency lists, Θ(V²) with an adjacency matrix.");`,

f24: `// 2.4  Strongly connected components (Kosaraju): DFS on G, then DFS on the reversed graph
// in decreasing finishing time. Graph: a->b, b->c, c->a, b->d, d->e, e->d, e->f.
const names = "abcdef", edges = [[0, 1], [1, 2], [2, 0], [1, 3], [3, 4], [4, 3], [4, 5]], n = 6;
const adj = names.split("").map(() => []), rev = names.split("").map(() => []);
for (const [u, v] of edges) { adj[u].push(v); rev[v].push(u); }
const seen = new Array(n).fill(false), order = [];
function dfs1(u) { seen[u] = true; for (const w of adj[u]) if (!seen[w]) dfs1(w); order.push(u); }
for (let u = 0; u < n; u++) if (!seen[u]) dfs1(u);
print("pass 1: vertices by finishing time:", order.map(u => names[u]).join(" "));
const seen2 = new Array(n).fill(false);
let k = 0;
for (let i = n - 1; i >= 0; i--) {
  const s = order[i];
  if (seen2[s]) continue;
  const comp = [];
  (function dfs2(u) { seen2[u] = true; comp.push(names[u]); for (const w of rev[u]) if (!seen2[w]) dfs2(w); })(s);
  print("pass 2: SCC", ++k, "= { " + comp.join(" ") + " }");
}
print("Contract each SCC to one vertex and you always get a DAG. Cost Θ(V + E).");`,

f31: `// 3.1  Dijkstra: relaxation and the settled / queue / unreached zones. Weights must be >= 0.
// Edges: 0->1 (4), 0->2 (1), 2->1 (2), 1->3 (1), 2->3 (5). Source 0.
const n = 4, edges = [[0, 1, 4], [0, 2, 1], [2, 1, 2], [1, 3, 1], [2, 3, 5]];
const adj = Array.from({ length: n }, () => []);
for (const [u, v, w] of edges) adj[u].push([v, w]);
const dist = new Array(n).fill(Infinity), pred = new Array(n).fill(-1), settled = new Array(n).fill(false);
dist[0] = 0;
const queue = [[0, 0]];                                  // [tentative distance, vertex]
while (queue.length) {
  queue.sort((a, b) => a[0] - b[0]);
  const [d, u] = queue.shift();                           // smallest tentative distance first
  if (settled[u]) continue;                               // stale entry
  settled[u] = true;
  print("settle", u, "with distance", d);
  for (const [v, w] of adj[u]) {
    if (d + w < dist[v]) {
      print("   relax " + u + "->" + v + ": " + d + " + " + w + " = " + (d + w) + " < " + dist[v] + "  => dist[" + v + "] = " + (d + w) + ", pred[" + v + "] = " + u);
      dist[v] = d + w; pred[v] = u; queue.push([dist[v], v]);
    } else print("   no gain on " + u + "->" + v + ": " + (d + w) + " >= " + dist[v]);
  }
}
print("distances:", JSON.stringify(dist));
const path = []; for (let v = 3; v !== -1; v = pred[v]) path.unshift(v);
print("shortest path 0 to 3:", path.join(" -> "));`,

f32: `// 3.2  Floyd-Warshall: round k allows vertex k as an intermediate stop. k must be the OUTER loop.
// Digraph: 0->1 (3), 1->2 (4), 0->2 (9), 2->3 (1), 3->0 (2).
const n = 4, INF = Infinity;
const D = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => i === j ? 0 : INF));
D[0][1] = 3; D[1][2] = 4; D[0][2] = 9; D[2][3] = 1; D[3][0] = 2;
const show = t => { print(t); D.forEach(r => print("   " + r.map(x => String(x === INF ? "inf" : x).padStart(4)).join(""))); };
show("initial table:");
for (let k = 0; k < n; k++) {
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++)
    if (D[i][k] + D[k][j] < D[i][j]) { print("  k=" + k + ": D[" + i + "][" + j + "] improves " + D[i][j] + " -> " + (D[i][k] + D[k][j]) + " (via " + k + ")"); D[i][j] = D[i][k] + D[k][j]; }
  show("after round k = " + k + ":");
}
print("Three nested loops -> Θ(V³). A negative number on the diagonal would reveal a negative cycle.");`,

f33: `// 3.3  Minimum spanning tree: Kruskal and Prim on the same graph (a..f = 0..5), plus the cut property.
const names = "abcdef", n = 6;
const edges = [[0, 1, 2], [0, 2, 5], [1, 2, 3], [3, 4, 6], [4, 5, 2], [3, 5, 8], [1, 3, 7], [2, 4, 4], [2, 3, 9]];
const parent = [...Array(n).keys()];
const find = x => parent[x] === x ? x : (parent[x] = find(parent[x]));
let total = 0;
print("Kruskal (sort edges, take an edge if its ends are in different components):");
for (const [u, v, w] of [...edges].sort((p, q) => p[2] - q[2])) {
  const a = find(u), b = find(v);
  if (a !== b) { parent[a] = b; total += w; print("  take   " + names[u] + "-" + names[v] + " (" + w + ")"); }
  else print("  reject " + names[u] + "-" + names[v] + " (" + w + ")  would close a cycle");
}
print("  total weight =", total);
const inTree = new Array(n).fill(false); inTree[0] = true;
let prim = 0;
print("Prim from a (always add the cheapest edge leaving the tree):");
for (let step = 1; step < n; step++) {
  let best = null;
  for (const e of edges) if (inTree[e[0]] !== inTree[e[1]] && (!best || e[2] < best[2])) best = e;
  inTree[best[0]] = inTree[best[1]] = true; prim += best[2];
  print("  add    " + names[best[0]] + "-" + names[best[1]] + " (" + best[2] + ")");
}
print("  total weight =", prim);
const cross = edges.filter(e => (e[0] <= 2) !== (e[1] <= 2)).sort((p, q) => p[2] - q[2])[0];
print("cheapest edge crossing S = {a,b,c}:", names[cross[0]] + "-" + names[cross[1]], "(" + cross[2] + ")  <- it is in the MST");`,

f34: `// 3.4  Breadth-first search: levels, the queue and tree edges.
// Graph: s-a, s-b, s-c, a-d, c-e, d-f, e-g, b-d, b-e, a-b.
const names = "sabcdefg", n = 8;
const edges = [[0, 1], [0, 2], [0, 3], [1, 4], [3, 5], [4, 6], [5, 7], [2, 4], [2, 5], [1, 2]];
const adj = names.split("").map(() => []);
for (const [u, v] of edges) { adj[u].push(v); adj[v].push(u); }
const level = new Array(n).fill(-1), pred = new Array(n).fill(-1);
level[0] = 0;
const queue = [0];
while (queue.length) {
  print("queue [ " + queue.map(x => names[x]).join(" ") + " ]  take " + names[queue[0]] + " (level " + level[queue[0]] + ")");
  const u = queue.shift();
  for (const w of adj[u]) if (level[w] === -1) {          // mark when ENQUEUED so w is never queued twice
    level[w] = level[u] + 1; pred[w] = u; queue.push(w);
    print("      discover " + names[w] + " via " + names[u] + " (level " + level[w] + ")");
  }
}
for (let l = 0; l <= 3; l++) print("level " + l + ":", names.split("").filter((c, v) => level[v] === l).join(" "));
const path = []; for (let v = 6; v !== -1; v = pred[v]) path.unshift(names[v]);
print("fewest-edge path s to f:", path.join(" -> "), "(fewest EDGES, not the smallest weight)");
print("Cost: Θ(V + E).");`,

f35: `// 3.5  Articulation points with num and low. u (non-root) is one if some DFS child w has low[w] >= num[u];
// the root is one only if it has two or more DFS children. Chain r-u-w-x plus ONE extra edge.
const names = "ruwx";
function run(title, extra) {
  const edges = [[0, 1], [1, 2], [2, 3], extra], adj = [[], [], [], []];
  for (const [a, b] of edges) { adj[a].push(b); adj[b].push(a); }
  const num = [0, 0, 0, 0], low = [0, 0, 0, 0], ap = [false, false, false, false];
  let clock = 0;
  function dfs(v, p) {
    num[v] = low[v] = ++clock;
    let kids = 0;
    for (const w of adj[v]) {
      if (w === p) continue;
      if (num[w] === 0) { kids++; dfs(w, v); low[v] = Math.min(low[v], low[w]); if (p !== -1 && low[w] >= num[v]) ap[v] = true; }
      else low[v] = Math.min(low[v], num[w]);                // back edge
    }
    if (p === -1 && kids >= 2) ap[v] = true;
  }
  dfs(0, -1);
  print(title);
  for (let v = 0; v < 4; v++) print("   " + names[v] + ": num = " + num[v] + ", low = " + low[v] + (ap[v] ? "   <- articulation point" : ""));
}
run("Case 1: back edge x-u", [3, 1]);
run("Case 2: back edge x-r (reaches ABOVE u, so u is not an articulation point)", [3, 0]);`,

f41: `// 4.1  Maximum bipartite matching by augmenting paths.
// X = {x1,x2,x3}, Y = {y1,y2,y3}; edges x1-y1, x1-y3, x2-y2, x3-y1.
const adj = [[0, 2], [1], [0]];
const matchY = [-1, -1, -1];                               // matchY[y] = x matched to y, or -1
function augment(x, seen, indent) {
  for (const y of adj[x]) {
    if (seen[y]) continue;
    seen[y] = true;
    print(indent + "x" + (x + 1) + " tries y" + (y + 1) + (matchY[y] === -1 ? " (free)" : " (matched to x" + (matchY[y] + 1) + ")"));
    if (matchY[y] === -1 || augment(matchY[y], seen, indent + "    ")) { matchY[y] = x; return true; }
  }
  return false;
}
let size = 0;
for (let x = 0; x < 3; x++) {
  print("search an augmenting path from x" + (x + 1));
  if (augment(x, [false, false, false], "   ")) { size++; print("   -> matching grows to", size); }
  else print("   -> none");
}
matchY.forEach((x, y) => { if (x !== -1) print("matched: x" + (x + 1) + " - y" + (y + 1)); });
print("maximum matching size =", size, ". Cost O(V * E).");`,

f42: `// 4.2  Maximum flow, Edmonds-Karp. s=0, a=1, b=2, t=3. Capacities: s->a 5, s->b 3, a->b 2, a->t 3, b->t 4.
const names = "sabt", n = 4, s = 0, t = 3;
const edges = [[0, 1, 5], [0, 2, 3], [1, 2, 2], [1, 3, 3], [2, 3, 4]];
const cap = Array.from({ length: n }, () => new Array(n).fill(0)), orig = cap.map(r => r.slice());
for (const [u, v, c] of edges) cap[u][v] = orig[u][v] = c;
let flow = 0;
while (true) {
  const pred = new Array(n).fill(-1); pred[s] = s;
  const q = [s];
  for (let h = 0; h < q.length && pred[t] === -1; h++)
    for (let v = 0; v < n; v++) if (pred[v] === -1 && cap[q[h]][v] > 0) { pred[v] = q[h]; q.push(v); }   // BFS in the residual graph
  if (pred[t] === -1) break;
  let bottleneck = Infinity, path = "s";
  for (let v = t; v !== s; v = pred[v]) bottleneck = Math.min(bottleneck, cap[pred[v]][v]);
  const p = []; for (let v = t; v !== s; v = pred[v]) p.unshift(names[v]);
  for (let v = t; v !== s; v = pred[v]) { cap[pred[v]][v] -= bottleneck; cap[v][pred[v]] += bottleneck; }
  flow += bottleneck;
  print("augmenting path: s -> " + p.join(" -> ") + "   bottleneck = " + bottleneck + "   flow value now " + flow);
}
print("maximum flow =", flow);
for (const [u, v, c] of edges) print("edge " + names[u] + "->" + names[v] + ": flow " + (orig[u][v] - cap[u][v]) + " / capacity " + c);
const reach = new Array(n).fill(false); reach[s] = true;
const q = [s];
for (let h = 0; h < q.length; h++) for (let v = 0; v < n; v++) if (!reach[v] && cap[q[h]][v] > 0) { reach[v] = true; q.push(v); }
print("min cut capacity:", edges.filter(([u, v]) => reach[u] && !reach[v]).reduce((a, e) => a + e[2], 0), "(equals the flow: max-flow = min-cut)");`,

f43: `// 4.3  Divide and conquer versus dynamic programming.
// Fibonacci has OVERLAPPING subproblems, merge sort has DISJOINT ones.
let calls = 0;
function plain(n) { calls++; return n < 2 ? n : plain(n - 1) + plain(n - 2); }
const memo = {};
let memoCalls = 0;
function memoised(n) { memoCalls++; if (n < 2) return n; if (memo[n] !== undefined) return memo[n]; return memo[n] = memoised(n - 1) + memoised(n - 2); }
print("n".padEnd(4), "plain calls".padEnd(13), "memoised calls".padEnd(15), "value");
for (const n of [10, 20, 25]) {
  calls = 0; memoCalls = 0; for (const k in memo) delete memo[k];
  const v = plain(n); memoised(n);
  print(String(n).padEnd(4), String(calls).padEnd(13), String(memoCalls).padEnd(15), v);
}
print("plain recursion: exponential. With a table: about 2n calls, Θ(n).");
let comparisons = 0;
function mergeSort(a) {
  if (a.length < 2) return a;
  const L = mergeSort(a.slice(0, a.length >> 1)), R = mergeSort(a.slice(a.length >> 1)), out = [];
  let i = 0, j = 0;
  while (i < L.length && j < R.length) { comparisons++; out.push(L[i] <= R[j] ? L[i++] : R[j++]); }
  return out.concat(L.slice(i), R.slice(j));
}
for (const n of [1000, 2000]) {
  comparisons = 0;
  mergeSort(Array.from({ length: n }, (_, i) => (i * 7919) % 10007));
  print("merge sort n =", n + ":", comparisons, "comparisons; n*log2(n) =", Math.round(n * Math.log2(n)));
}`,

f51: `// 5.1  KMP: f[i] = length of the longest border (proper prefix that is also a suffix) of pattern[0..i].
function prefixFunction(p) {
  const f = new Array(p.length).fill(0);
  for (let i = 1, k = 0; i < p.length; i++) {
    while (k > 0 && p[i] !== p[k]) k = f[k - 1];            // fall back to a shorter border
    if (p[i] === p[k]) k++;
    f[i] = k;
  }
  return f;
}
const text = "abababc", pat = "ababc", f = prefixFunction(pat);
print("pattern", pat, " prefix function f =", JSON.stringify(f));
print("  (f[3] = 2: the prefix abab has the border ab)");
let k = 0, comparisons = 0;
for (let i = 0; i < text.length; i++) {
  while (k > 0 && text[i] !== pat[k]) {
    comparisons++;
    print("mismatch at text[" + i + "] after " + k + " matched characters: k becomes f[" + (k - 1) + "] = " + f[k - 1] + " (text pointer stays at " + i + ")");
    k = f[k - 1];
  }
  comparisons++;
  if (text[i] === pat[k]) k++;
  if (k === pat.length) { print("FOUND at position", i - k + 1); k = f[k - 1]; }
}
print("comparisons:", comparisons, "(text length " + text.length + "): O(n + m) in total.");`,

f52: `// 5.2  Suffix array of "banana" and pattern search with two binary searches.
const t = "banana";
const sa = [...Array(t.length).keys()].sort((a, b) => (t.slice(a) < t.slice(b) ? -1 : 1));
print("SA =", JSON.stringify(sa));
sa.forEach((p, i) => print("  SA[" + i + "] = " + p + "  suffix " + t.slice(p)));
const pat = "ana";
const head = i => t.slice(sa[i], sa[i] + pat.length);
let lo = 0, hi = sa.length;
while (lo < hi) { const m = (lo + hi) >> 1; if (head(m) < pat) lo = m + 1; else hi = m; }
const from = lo; hi = sa.length;
while (lo < hi) { const m = (lo + hi) >> 1; if (head(m) <= pat) lo = m + 1; else hi = m; }
print("pattern", pat + ": rows", from, "to", lo - 1, "of the sorted list start with it");
print("occurrences at positions", JSON.stringify(sa.slice(from, lo).sort((a, b) => a - b)));
print("Two binary searches: O(m log n).");`,

f53: `// 5.3  Edit distance as dynamic programming: flaw -> lawn.
const a = "flaw", b = "lawn", n = a.length, m = b.length;
const d = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
for (let i = 0; i <= n; i++) d[i][0] = i;                  // i deletions
for (let j = 0; j <= m; j++) d[0][j] = j;                  // j insertions
for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++)
  d[i][j] = Math.min(d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1), d[i - 1][j] + 1, d[i][j - 1] + 1);
print("       " + b.split("").join("  "));
d.forEach((row, i) => print((i ? a[i - 1] : " ") + "  " + row.map(x => String(x).padStart(2)).join(" ")));
print("edit distance =", d[n][m]);
const script = [];
let i = n, j = m;
while (i > 0 || j > 0) {
  if (i > 0 && j > 0 && d[i][j] === d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)) { script.unshift(a[i - 1] === b[j - 1] ? "keep " + a[i - 1] : "replace " + a[i - 1] + " by " + b[j - 1]); i--; j--; }
  else if (i > 0 && d[i][j] === d[i - 1][j] + 1) { script.unshift("delete " + a[i - 1]); i--; }
  else { script.unshift("insert " + b[j - 1]); j--; }
}
print("one cheapest script:", script.join(", "));
print("(n+1)(m+1) cells, O(1) each: Θ(n*m).");`,

f54: `// 5.4  Aho-Corasick: many keys, one pass over the text. Keys: he, she, his, hers.
const keys = ["he", "she", "his", "hers"];
const go = [{}], label = [""], out = [[]];
for (const k of keys) {
  let u = 0;
  for (const c of k) { if (go[u][c] === undefined) { go.push({}); label.push(label[u] + c); out.push([]); go[u][c] = go.length - 1; } u = go[u][c]; }
  out[u].push(k);
}
print("trie has", go.length, "nodes");
const fail = new Array(go.length).fill(0), queue = [];
for (const c in go[0]) queue.push(go[0][c]);
while (queue.length) {
  const u = queue.shift();
  for (const c in go[u]) {
    const v = go[u][c];
    let f = fail[u];
    while (f !== 0 && go[f][c] === undefined) f = fail[f];
    fail[v] = go[f][c] !== undefined && go[f][c] !== v ? go[f][c] : 0;
    out[v] = out[v].concat(out[fail[v]]);                    // inherit outputs through the failure link
    queue.push(v);
  }
}
for (let u = 1; u < go.length; u++) print("  node " + label[u].padEnd(5) + " fail -> " + (label[fail[u]] || "(root)") + (out[u].length ? "   outputs [" + out[u].join(", ") + "]" : ""));
const text = "ushers";
let u = 0;
print('scanning "' + text + '":');
for (let i = 0; i < text.length; i++) {
  while (u !== 0 && go[u][text[i]] === undefined) u = fail[u];
  if (go[u][text[i]] !== undefined) u = go[u][text[i]];
  for (const k of out[u]) print("  position " + (i - k.length + 1) + ": found " + k);
}`,

f61: `// 6.1  Why disk algorithms count block accesses. A random block costs a seek (9 ms) + transfer (0.04 ms);
// the next neighbouring block costs only the transfer. Main memory answers in about 100 ns.
const seek = 9, transfer = 0.04, blocks = 100;
const scattered = blocks * (seek + transfer), consecutive = seek + blocks * transfer;
print("reading", blocks, "scattered blocks   :", scattered.toFixed(1), "ms");
print("reading", blocks, "consecutive blocks:", consecutive.toFixed(1), "ms");
print("consecutive reading is", Math.round(scattered / consecutive), "times faster");
print("one disk seek =", Math.round(seek * 1e6 / 100), "memory accesses");
print("");
print("block reads for one search among 1,000,000,000 keys (a node = one block):");
print("  balanced binary tree (2 children)  : about", Math.ceil(Math.log(1e9) / Math.log(2)), "reads");
for (const k of [10, 100, 500]) print("  node with " + String(k).padEnd(3) + " keys               : about", Math.ceil(Math.log(1e9) / Math.log(k + 1)), "reads");
print("A wide node turns 30 seeks into 3 or 4: that is the idea of the B-tree.");`,

f62: `// 6.2  B-tree, minimum degree t = 2: at most 3 keys per node. Exam rule: split a node as soon as it has 2t-1 = 3 keys.
const T = 2;
const node = () => ({ keys: [], kids: [] });
let root = node();
const show = x => x.kids.length ? "[" + x.keys.join(" ") + "](" + x.kids.map(show).join(" ") + ")" : "[" + x.keys.join(" ") + "]";
const height = x => x.kids.length ? 1 + height(x.kids[0]) : 1;
function split(parent, i) {
  const c = parent.kids[i], mid = T - 1, right = node(), up = c.keys[mid];
  right.keys = c.keys.slice(mid + 1); right.kids = c.kids.slice(mid + 1);
  c.keys = c.keys.slice(0, mid); c.kids = c.kids.slice(0, mid + 1);
  parent.keys.splice(i, 0, up); parent.kids.splice(i + 1, 0, right);
  print("      split: key", up, "moves up");
}
function insert(x, k) {
  let i = 0; while (i < x.keys.length && k > x.keys[i]) i++;
  if (!x.kids.length) { x.keys.splice(i, 0, k); return; }
  insert(x.kids[i], k);
  if (x.kids[i].keys.length === 2 * T - 1) split(x, i);
}
for (const k of [5, 8, 11, 3, 14, 20, 17, 1, 9, 12]) {
  print("insert", k);
  insert(root, k);
  if (root.keys.length === 2 * T - 1) { const nr = node(); nr.kids.push(root); root = nr; split(root, 0); print("      the root was split: height grows"); }
  print("   tree:", show(root), "  height", height(root));
}
function search(x, k, reads) {
  reads.n++;
  let i = 0; while (i < x.keys.length && k > x.keys[i]) i++;
  if (i < x.keys.length && x.keys[i] === k) return true;
  return x.kids.length > 0 && search(x.kids[i], k, reads);
}
for (const k of [14, 4]) { const reads = { n: 0 }; const f = search(root, k, reads); print("search " + k + ":", f ? "found" : "not found", ",", reads.n, "node reads (= block reads)"); }`
};
