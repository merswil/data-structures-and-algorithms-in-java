/* node-only: more exercises (JavaScript only, run in the browser). Loaded by exdata.js. Each entry gets its tests from the reference solution. */
module.exports = function (h) {
  var ri = h.ri, many = h.many, dirAdj = h.dirAdj, undAdj = h.undAdj, dagAdj = h.dagAdj, wEdges = h.wEdges, rstr = h.rstr;
  var L = [];
  function X(id, topic, lvl, title, name, sig, ret, statement, example, hints, solJS, cx, tests) {
    L.push({ id: id, topic: topic, lvl: lvl, title: title, name: name, params: sig.split(',').map(function (s) { s = s.trim().split(':'); return { n: s[0], t: s[1] }; }), ret: ret, statement: '<p>' + statement + '</p>', example: example, hints: hints, solJS: solJS, cx: cx, tests: tests, jsOnly: true });
  }
  var NAMES = ['1', 'log n', 'sqrt n', 'n', 'n log n', 'n^2', 'n^3', '2^n', 'n!'];
  function pick(r, k) { var a = NAMES.slice(), o = []; while (o.length < k) o.push(a.splice(ri(r, 0, a.length - 1), 1)[0]); return o; }
  function intArr(r, n, lo, hi) { return many(n, function () { return ri(r, lo, hi); }); }
  function distinct(r, n, hi) { var a = []; while (a.length < n) { var v = ri(r, 1, hi); if (a.indexOf(v) < 0) a.push(v); } return a; }

  /* ---------------- complexity ---------------- */
  X('gsort', 'f12', 1, 'Sort the classes by growth', 'sortByGrowth', 'names:String[]', 'String[]',
    'The array holds some of these class names: <code>"1"</code>, <code>"log n"</code>, <code>"sqrt n"</code>, <code>"n"</code>, <code>"n log n"</code>, <code>"n^2"</code>, <code>"n^3"</code>, <code>"2^n"</code>, <code>"n!"</code>. Return them sorted from the slowest growing to the fastest growing (the ladder of classes).',
    'sortByGrowth(["n^2","1","2^n","n"])  →  ["1","n","n^2","2^n"]',
    ['Write the ladder once, as an array, in the correct order.', 'Sort by the position of each name in that array.'],
    'function sortByGrowth(names) {\n  const ladder = ["1", "log n", "sqrt n", "n", "n log n", "n^2", "n^3", "2^n", "n!"];\n  return names.slice().sort((a, b) => ladder.indexOf(a) - ladder.indexOf(b));\n}',
    'Θ(k log k)', function (r) { return [[['n^2', '1', '2^n', 'n']]].concat(many(9, function () { return [pick(r, ri(r, 3, 9))]; })); });

  X('cross', 'f11', 2, 'Where does 2ⁿ overtake c·n³?', 'firstCrossover', 'c:int', 'int',
    'Exponential growth always wins in the end. Return the smallest integer n ≥ 1 such that 2ⁿ &gt; c·n³ and stays larger for every bigger n (for the values of c used here it is enough to find the last n with 2ⁿ ≤ c·n³ and add one).',
    'firstCrossover(1)  →  10      (2⁹ = 512 ≤ 729 = 9³, but 2¹⁰ = 1024 > 1000 = 10³)',
    ['Loop n from 1 to 200 and remember the last n for which 2**n <= c*n**3.', 'The answer is that n plus one.'],
    'function firstCrossover(c) {\n  let last = 0;\n  for (let n = 1; n <= 200; n++) if (Math.pow(2, n) <= c * n * n * n) last = n;\n  return last + 1;\n}',
    'Θ(1)', function () { return [[1], [2], [5], [10], [50], [100], [500]]; });

  X('loops3', 'f13', 2, 'Count the iterations of three loop nests', 'loopCounts', 'n:int', 'int[]',
    'Return <code>[a, b, c]</code>, the number of times the inner statement runs for<br>(a) <code>for (i = 1; i &lt;= n; i *= 2) for (j = 0; j &lt; n; j++)</code><br>(b) <code>for (i = n; i &gt;= 1; i /= 2) for (j = 1; j &lt;= i; j++)</code> (integer division)<br>(c) <code>for (i = 0; i &lt; n; i++) for (j = i + 1; j &lt; n; j++)</code>',
    'loopCounts(16)  →  [80, 31, 120]',
    ['You may simply simulate the loops. Then compare your numbers with n·(log₂n + 1), 2n − 1 and n(n−1)/2.', 'Class: (a) Θ(n log n), (b) Θ(n), (c) Θ(n²).'],
    'function loopCounts(n) {\n  let a = 0, b = 0, c = 0;\n  for (let i = 1; i <= n; i *= 2) for (let j = 0; j < n; j++) a++;\n  for (let i = n; i >= 1; i = Math.floor(i / 2)) for (let j = 1; j <= i; j++) b++;\n  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) c++;\n  return [a, b, c];\n}',
    'simulation Θ(n²); closed forms Θ(1)', function () { return [[16], [1], [2], [7], [8], [10], [33], [64], [100]]; });

  X('expo', 'f14', 1, 'Exponent from two measurements', 'growthExponent', 't1:int, t2:int', 'int',
    'A program needs t1 milliseconds for input size n and t2 milliseconds for size 2n. If its time follows c·nᵏ then t2 / t1 ≈ 2ᵏ. Return k rounded to the nearest integer (use <code>Math.log2</code>).',
    'growthExponent(100, 405)  →  2      (ratio 4.05 ≈ 2²: quadratic)',
    ['Divide: ratio = t2 / t1.', 'k = Math.round(Math.log2(ratio)).'],
    'function growthExponent(t1, t2) {\n  return Math.round(Math.log2(t2 / t1));\n}',
    'Θ(1)', function (r) { return [[100, 405], [50, 100], [10, 83]].concat(many(10, function () { var k = ri(r, 0, 4), t1 = ri(r, 20, 900); return [t1, Math.round(t1 * Math.pow(2, k) * (0.93 + r() * 0.14))]; })); });

  X('lin', 'f15', 1, 'Comparisons of linear search', 'linearSearchCost', 'arr:int[], key:int', 'int',
    'Return how many comparisons <code>arr[i] == key</code> a linear search from left to right makes before it stops (it stops at the first match; if the key is absent it compares with all n cells).',
    'linearSearchCost([4,8,15,16], 15)  →  3      linearSearchCost([4,8,15,16], 99)  →  4',
    ['Count one comparison for every cell you look at.', 'Stop as soon as the key is found.'],
    'function linearSearchCost(arr, key) {\n  let count = 0;\n  for (let i = 0; i < arr.length; i++) {\n    count++;\n    if (arr[i] === key) return count;\n  }\n  return count;\n}',
    'best Θ(1), worst Θ(n)', function (r) { return [[[4, 8, 15, 16], 15], [[4, 8, 15, 16], 99], [[], 1], [[7], 7]].concat(many(10, function () { var a = intArr(r, ri(r, 1, 10), 1, 20); return [a, r() < 0.7 ? a[ri(r, 0, a.length - 1)] : 99]; })); });

  X('bin', 'f15', 2, 'Comparisons of binary search', 'binarySearchCost', 'arr:int[], key:int', 'int',
    'The array is sorted. Binary search keeps lo = 0, hi = n − 1 and repeats: mid = floor((lo+hi)/2); this round counts as <b>one</b> comparison; if arr[mid] == key stop, if arr[mid] &lt; key then lo = mid + 1, else hi = mid − 1. Return the number of rounds executed (0 for an empty array).',
    'binarySearchCost([1,3,5,7,9,11,13], 13)  →  3      binarySearchCost([1,3,5,7,9,11,13], 4)  →  3',
    ['Write the loop exactly as described and count the rounds.', 'Worst case is about log₂(n) + 1 rounds.'],
    'function binarySearchCost(arr, key) {\n  let lo = 0, hi = arr.length - 1, rounds = 0;\n  while (lo <= hi) {\n    rounds++;\n    const mid = Math.floor((lo + hi) / 2);\n    if (arr[mid] === key) return rounds;\n    if (arr[mid] < key) lo = mid + 1; else hi = mid - 1;\n  }\n  return rounds;\n}',
    'Θ(log n)', function (r) { return [[[1, 3, 5, 7, 9, 11, 13], 13], [[1, 3, 5, 7, 9, 11, 13], 4], [[], 5]].concat(many(10, function () { var a = distinct(r, ri(r, 1, 15), 60).sort(function (x, y) { return x - y; }); return [a, r() < 0.6 ? a[ri(r, 0, a.length - 1)] : ri(r, 1, 60)]; })); });

  /* ---------------- recursion trees ---------------- */
  X('rcase', 'f21', 1, 'Which level dominates?', 'dominantLevel', 'a:int, b:int, k:int', 'String',
    'For T(n) = a·T(n/b) + nᵏ with a ≥ 1, b ≥ 2, k ≥ 0 the level sums form a geometric series. Return <code>"root"</code> if the first level dominates (a &lt; bᵏ), <code>"all"</code> if all levels are equal (a = bᵏ, answer Θ(nᵏ log n)), or <code>"leaves"</code> if the last level dominates (a &gt; bᵏ).',
    'dominantLevel(2, 2, 1)  →  "all"      dominantLevel(4, 2, 1)  →  "leaves"      dominantLevel(1, 2, 1)  →  "root"',
    ['Level i has aⁱ calls of size n/bⁱ, so its work is aⁱ·(n/bⁱ)ᵏ = nᵏ·(a/bᵏ)ⁱ.', 'Compare a with Math.pow(b, k).'],
    'function dominantLevel(a, b, k) {\n  const q = Math.pow(b, k);\n  if (a < q) return "root";\n  if (a === q) return "all";\n  return "leaves";\n}',
    'Θ(1)', function (r) { return [[2, 2, 1], [4, 2, 1], [1, 2, 1], [3, 3, 1], [1, 2, 0], [2, 2, 2]].concat(many(8, function () { return [ri(r, 1, 9), ri(r, 2, 4), ri(r, 0, 3)]; })); });

  X('rtot', 'f21', 2, 'Total work from the level sums', 'treeTotal', 'a:int, b:int, h:int', 'int',
    'Take T(n) = a·T(n/b) + n with n = bʰ and T(1) = 1 (a leaf costs 1). Build the recursion tree level by level and return the total work: level i (0 ≤ i &lt; h) has aⁱ calls each costing n/bⁱ; the last level h has aʰ leaves each costing 1.',
    'treeTotal(2, 2, 3)  →  32      (n = 8: levels 8 + 8 + 8 + leaves 8)',
    ['Loop i from 0 to h − 1 and add a**i * (n / b**i); finally add a**h.', 'n = b**h.'],
    'function treeTotal(a, b, h) {\n  const n = Math.pow(b, h);\n  let total = 0;\n  for (let i = 0; i < h; i++) total += Math.pow(a, i) * (n / Math.pow(b, i));\n  return total + Math.pow(a, h);\n}',
    'Θ(h)', function (r) { return [[2, 2, 3], [1, 2, 4], [4, 2, 3]].concat(many(9, function () { return [ri(r, 1, 4), ri(r, 2, 3), ri(r, 1, 5)]; })); });

  X('fibc', 'f21', 2, 'How many calls does naive Fibonacci make?', 'fibCalls', 'n:int', 'int',
    'The function <code>fib(n) { if (n &lt; 2) return n; return fib(n−1) + fib(n−2); }</code> calls itself recursively. Return the total number of calls (including the first one) made by <code>fib(n)</code>. Do not simulate for big n: use the recurrence calls(n) = 1 + calls(n−1) + calls(n−2).',
    'fibCalls(5)  →  15      fibCalls(10)  →  177',
    ['calls(0) = calls(1) = 1.', 'Fill an array bottom-up: it is exactly the idea of dynamic programming.'],
    'function fibCalls(n) {\n  const c = [1, 1];\n  for (let i = 2; i <= n; i++) c.push(1 + c[i - 1] + c[i - 2]);\n  return c[n];\n}',
    'Θ(n) (the answer itself grows exponentially)', function () { return [[0], [1], [2], [5], [10], [20], [30]]; });

  /* ---------------- graph vocabulary ---------------- */
  X('tomat', 'f22', 1, 'Adjacency list to adjacency matrix', 'toMatrix', 'adj:int[][]', 'int[][]',
    'Convert a directed graph given as adjacency lists into an adjacency matrix: <code>m[u][v] = 1</code> if there is an edge u → v, otherwise 0.',
    'toMatrix([[1,2],[2],[]])  →  [[0,1,1],[0,0,1],[0,0,0]]',
    ['Create an n × n array of zeros.', 'For every u and every w in adj[u] set m[u][w] = 1.'],
    'function toMatrix(adj) {\n  const n = adj.length;\n  const m = Array.from({ length: n }, () => new Array(n).fill(0));\n  for (let u = 0; u < n; u++) for (const w of adj[u]) m[u][w] = 1;\n  return m;\n}',
    'Θ(V²)', function (r) { return [[[[1, 2], [2], []]], [[[]]]].concat(many(10, function () { return [dirAdj(r, ri(r, 1, 7), 0.3)]; })); });

  X('indeg', 'f22', 1, 'In-degrees and out-degrees', 'degrees', 'adj:int[][]', 'int[][]',
    'Return <code>[inDeg, outDeg]</code>: two arrays where <code>inDeg[v]</code> is the number of edges that end in v and <code>outDeg[v]</code> the number of edges that start in v (directed graph).',
    'degrees([[1,2],[2],[]])  →  [[0,1,2],[2,1,0]]',
    ['outDeg[v] is just adj[v].length.', 'Count in-degrees by looking at every edge once.'],
    'function degrees(adj) {\n  const inDeg = new Array(adj.length).fill(0);\n  for (const row of adj) for (const w of row) inDeg[w]++;\n  return [inDeg, adj.map(row => row.length)];\n}',
    'Θ(V + E)', function (r) { return [[[[1, 2], [2], []]]].concat(many(10, function () { return [dirAdj(r, ri(r, 1, 8), 0.3)]; })); });

  X('istree', 'f22', 2, 'Is the undirected graph a tree?', 'isTree', 'adj:int[][]', 'boolean',
    'A tree is a connected graph without cycles. For an undirected graph with n ≥ 1 vertices (both directions stored) this holds exactly when it is connected and has n − 1 edges. Return <code>true</code> or <code>false</code>.',
    'isTree([[1],[0,2],[1]])  →  true      isTree([[1,2],[0,2],[0,1]])  →  false',
    ['The number of edges is the sum of all list lengths divided by 2.', 'Check connectivity with one DFS from vertex 0.'],
    'function isTree(adj) {\n  const n = adj.length;\n  let edges = 0;\n  for (const row of adj) edges += row.length;\n  if (edges / 2 !== n - 1) return false;\n  const seen = new Array(n).fill(false);\n  let count = 0;\n  (function dfs(v) { seen[v] = true; count++; for (const w of adj[v]) if (!seen[w]) dfs(w); })(0);\n  return count === n;\n}',
    'Θ(V + E)', function (r) { return [[[[1], [0, 2], [1]]], [[[1, 2], [0, 2], [0, 1]]], [[[]]]].concat(many(10, function () { return [undAdj(r, ri(r, 2, 8), 0.3)]; })).concat(many(4, function () { var n = ri(r, 3, 8), a = many(n, function () { return []; }); for (var v = 1; v < n; v++) { var p = ri(r, 0, v - 1); a[v].push(p); a[p].push(v); } a.forEach(function (x) { x.sort(function (p, q) { return p - q; }); }); return [a]; })); });

  /* ---------------- DFS ---------------- */
  X('dfspre', 'f23', 1, 'DFS visiting order', 'dfsOrder', 'adj:int[][], start:int', 'int[]',
    'Run a depth-first search from <code>start</code>, always taking the neighbours in the order they are listed. Return the vertices in the order in which they are first visited (pre-order). Unreachable vertices are not included.',
    'dfsOrder([[1,2],[3],[3],[]], 0)  →  [0, 1, 3, 2]',
    ['Recursive DFS: mark v, push v to the result, then recurse into every unvisited neighbour.', 'Mark before recursing, otherwise cycles never end.'],
    'function dfsOrder(adj, start) {\n  const seen = new Array(adj.length).fill(false), order = [];\n  function dfs(v) {\n    seen[v] = true; order.push(v);\n    for (const w of adj[v]) if (!seen[w]) dfs(w);\n  }\n  dfs(start);\n  return order;\n}',
    'Θ(V + E)', function (r) { return [[[[1, 2], [3], [3], []], 0]].concat(many(11, function () { var n = ri(r, 2, 9); return [dirAdj(r, n, 0.2), ri(r, 0, n - 1)]; })); });

  X('path', 'f23', 1, 'Is there a path from s to t?', 'hasPath', 'adj:int[][], s:int, t:int', 'boolean',
    'Directed graph as adjacency lists. Return <code>true</code> if t can be reached from s (every vertex reaches itself).',
    'hasPath([[1],[2],[],[0]], 0, 2)  →  true      hasPath([[1],[2],[],[0]], 0, 3)  →  false',
    ['Run a DFS or BFS from s with a seen array.', 'Return seen[t].'],
    'function hasPath(adj, s, t) {\n  const seen = new Array(adj.length).fill(false);\n  (function dfs(v) { seen[v] = true; for (const w of adj[v]) if (!seen[w]) dfs(w); })(s);\n  return seen[t];\n}',
    'Θ(V + E)', function (r) { return [[[[1], [2], [], [0]], 0, 2], [[[1], [2], [], [0]], 0, 3]].concat(many(11, function () { var n = ri(r, 2, 9); return [dirAdj(r, n, 0.18), ri(r, 0, n - 1), ri(r, 0, n - 1)]; })); });

  X('fin', 'f23', 2, 'Finishing order of a full DFS', 'finishOrder', 'adj:int[][]', 'int[]',
    'Run DFS from vertex 0, then from the next unvisited vertex in index order, and so on, always taking neighbours in the listed order. Return the vertices in the order in which they <b>finish</b> (post-order, when the recursive call returns). This order is used by the SCC algorithm and for topological sorting.',
    'finishOrder([[1,2],[3],[3],[]])  →  [3, 1, 2, 0]',
    ['Push v to the result after the loop over the neighbours.', 'Start a new DFS from every unvisited vertex.'],
    'function finishOrder(adj) {\n  const seen = new Array(adj.length).fill(false), out = [];\n  function dfs(v) {\n    seen[v] = true;\n    for (const w of adj[v]) if (!seen[w]) dfs(w);\n    out.push(v);                 // finished: all neighbours done\n  }\n  for (let v = 0; v < adj.length; v++) if (!seen[v]) dfs(v);\n  return out;\n}',
    'Θ(V + E)', function (r) { return [[[[1, 2], [3], [3], []]]].concat(many(11, function () { return [dirAdj(r, ri(r, 1, 9), 0.2)]; })); });

  /* ---------------- SCC ---------------- */
  X('rev', 'f24', 1, 'Reverse a directed graph', 'reverseGraph', 'adj:int[][]', 'int[][]',
    'Return the graph with every edge turned around: if u → v is an edge of the input then v → u is an edge of the output. Every list of the result must be sorted in increasing order. (The SCC algorithm runs its second DFS on this graph.)',
    'reverseGraph([[1,2],[2],[]])  →  [[],[0],[0,1]]',
    ['Create n empty lists, then for every u and w in adj[u] push u to rev[w].', 'Looping u upwards already gives sorted lists.'],
    'function reverseGraph(adj) {\n  const rev = adj.map(() => []);\n  for (let u = 0; u < adj.length; u++) for (const w of adj[u]) rev[w].push(u);\n  return rev;\n}',
    'Θ(V + E)', function (r) { return [[[[1, 2], [2], []]]].concat(many(10, function () { return [dirAdj(r, ri(r, 1, 8), 0.25)]; })); });

  X('scc', 'f24', 3, 'Count the strongly connected components', 'sccCount', 'adj:int[][]', 'int',
    'Return the number of strongly connected components of the directed graph (maximal groups of vertices that can all reach each other). Use the two-pass method: (1) DFS on G, remember the finishing order; (2) DFS on the reversed graph, starting vertices in decreasing finishing time; every DFS tree of pass 2 is one component.',
    'sccCount([[1],[2],[0,3],[]])  →  2      sccCount([[1],[2],[]])  →  3',
    ['You may reuse the idea of the two earlier exercises: finishOrder and reverseGraph.', 'In pass 2 count how many times you start a new DFS.'],
    'function sccCount(adj) {\n  const n = adj.length, seen = new Array(n).fill(false), order = [];\n  function dfs1(v) { seen[v] = true; for (const w of adj[v]) if (!seen[w]) dfs1(w); order.push(v); }\n  for (let v = 0; v < n; v++) if (!seen[v]) dfs1(v);\n  const rev = adj.map(() => []);\n  for (let u = 0; u < n; u++) for (const w of adj[u]) rev[w].push(u);\n  const seen2 = new Array(n).fill(false);\n  function dfs2(v) { seen2[v] = true; for (const w of rev[v]) if (!seen2[w]) dfs2(w); }\n  let count = 0;\n  for (let i = n - 1; i >= 0; i--) if (!seen2[order[i]]) { count++; dfs2(order[i]); }\n  return count;\n}',
    'Θ(V + E)', function (r) { return [[[[1], [2], [0, 3], []]], [[[1], [2], []]], [[[1], [0]]]].concat(many(11, function () { return [dirAdj(r, ri(r, 1, 9), 0.2)]; })); });

  /* ---------------- shortest paths ---------------- */
  X('bell', 'f31', 3, 'Bellman–Ford with negative edges', 'bellmanFord', 'n:int, edges:int[][], src:int', 'int[] or String',
    'Edges are <code>[u, v, w]</code> (directed, w may be negative). Relax all edges n − 1 times starting from dist[src] = 0. Then do one more round: if any edge can still be relaxed there is a negative cycle reachable from src and you return the string <code>"negative cycle"</code>. Otherwise return the distance array, with <code>null</code> for unreachable vertices.',
    'bellmanFord(3, [[0,1,4],[0,2,5],[2,1,-3]], 0)  →  [0, 2, 5]',
    ['Start with dist = n × Infinity and dist[src] = 0; only relax an edge when dist[u] is finite.', 'Convert Infinity to null at the end, e.g. dist.map(d => d === Infinity ? null : d).'],
    'function bellmanFord(n, edges, src) {\n  const dist = new Array(n).fill(Infinity);\n  dist[src] = 0;\n  for (let round = 0; round < n - 1; round++)\n    for (const [u, v, w] of edges)\n      if (dist[u] !== Infinity && dist[u] + w < dist[v]) dist[v] = dist[u] + w;\n  for (const [u, v, w] of edges)\n    if (dist[u] !== Infinity && dist[u] + w < dist[v]) return "negative cycle";\n  return dist.map(d => d === Infinity ? null : d);\n}',
    'Θ(V · E)', function (r) { return [[3, [[0, 1, 4], [0, 2, 5], [2, 1, -3]], 0], [3, [[0, 1, 1], [1, 2, -2], [2, 1, 1]], 0]].concat(many(12, function () { var n = ri(r, 2, 7); return [n, wEdges(r, n, ri(r, 1, n * 2), 9, true).map(function (e) { return [e[0], e[1], e[2] - 3]; }), ri(r, 0, n - 1)]; })); });

  X('within', 'f31', 2, 'Vertices within distance L', 'countWithin', 'n:int, edges:int[][], src:int, limit:int', 'int',
    'A weighted directed graph (edges <code>[u, v, w]</code> with w ≥ 1). Return how many vertices, including src itself, have shortest distance at most <code>limit</code> from src. (This is the idea of the exam task "countWithin".)',
    'countWithin(3, [[0,1,4],[0,2,1],[2,1,2]], 0, 3)  →  3',
    ['Compute all shortest distances with Dijkstra (or Bellman–Ford: it is also correct and shorter to write).', 'Then count dist[v] &lt;= limit.'],
    'function countWithin(n, edges, src, limit) {\n  const dist = new Array(n).fill(Infinity);\n  dist[src] = 0;\n  for (let round = 0; round < n; round++)\n    for (const [u, v, w] of edges)\n      if (dist[u] + w < dist[v]) dist[v] = dist[u] + w;\n  return dist.filter(d => d <= limit).length;\n}',
    'Θ(V · E) this way, Θ((V + E) log V) with Dijkstra', function (r) { return [[3, [[0, 1, 4], [0, 2, 1], [2, 1, 2]], 0, 3]].concat(many(12, function () { var n = ri(r, 2, 9); return [n, wEdges(r, n, ri(r, 1, n * 2), 9, true), ri(r, 0, n - 1), ri(r, 0, 12)]; })); });

  /* ---------------- Floyd ---------------- */
  X('floyd', 'f32', 2, 'Floyd–Warshall table', 'floydWarshall', 'n:int, edges:int[][]', 'int[][]',
    'Edges <code>[u, v, w]</code> (directed, w ≥ 1). Return the n × n table of shortest distances between all pairs: 0 on the diagonal and <code>null</code> where no path exists. Use three nested loops with k outermost.',
    'floydWarshall(3, [[0,1,3],[1,2,4]])  →  [[0,3,7],[null,0,4],[null,null,0]]',
    ['Start with D[i][i] = 0, D[u][v] = w (take the smaller weight if an edge appears twice), everything else Infinity.', 'Loop k, then i, then j, and set D[i][j] = min(D[i][j], D[i][k] + D[k][j]).'],
    'function floydWarshall(n, edges) {\n  const D = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => i === j ? 0 : Infinity));\n  for (const [u, v, w] of edges) if (w < D[u][v]) D[u][v] = w;\n  for (let k = 0; k < n; k++)\n    for (let i = 0; i < n; i++)\n      for (let j = 0; j < n; j++)\n        if (D[i][k] + D[k][j] < D[i][j]) D[i][j] = D[i][k] + D[k][j];\n  return D.map(row => row.map(d => d === Infinity ? null : d));\n}',
    'Θ(V³)', function (r) { return [[3, [[0, 1, 3], [1, 2, 4]]]].concat(many(11, function () { var n = ri(r, 1, 7); return [n, wEdges(r, n, ri(r, 0, n * 2), 9, true)]; })); });

  X('clos', 'f32', 2, 'Transitive closure (Warshall)', 'transitiveClosure', 'adj:int[][]', 'int[][]',
    'Return the n × n matrix R with R[i][j] = 1 if j can be reached from i by a path of length ≥ 0 (so R[i][i] = 1), else 0. It is Floyd–Warshall with booleans: R[i][j] = R[i][j] or (R[i][k] and R[k][j]).',
    'transitiveClosure([[1],[2],[]])  →  [[1,1,1],[0,1,1],[0,0,1]]',
    ['Start from the adjacency matrix and set the diagonal to 1.', 'Same three loops as Floyd–Warshall, k outermost.'],
    'function transitiveClosure(adj) {\n  const n = adj.length;\n  const R = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => i === j ? 1 : 0));\n  for (let u = 0; u < n; u++) for (const w of adj[u]) R[u][w] = 1;\n  for (let k = 0; k < n; k++)\n    for (let i = 0; i < n; i++)\n      for (let j = 0; j < n; j++)\n        if (R[i][k] && R[k][j]) R[i][j] = 1;\n  return R;\n}',
    'Θ(V³)', function (r) { return [[[[1], [2], []]]].concat(many(10, function () { return [dirAdj(r, ri(r, 1, 7), 0.2)]; })); });

  /* ---------------- MST ---------------- */
  X('uf', 'f33', 2, 'Union–find: components after unions', 'unionFind', 'n:int, pairs:int[][]', 'int',
    'Start with n separate vertices. Process the pairs <code>[a, b]</code> in order; each one joins the groups of a and b. Return the number of groups at the end. Kruskal uses exactly this structure to refuse edges that would close a cycle.',
    'unionFind(5, [[0,1],[1,2],[3,4],[0,2]])  →  2',
    ['Keep parent[i] = i at the start; find(x) follows parent until parent[x] === x.', 'When find(a) !== find(b), set parent[find(a)] = find(b) and decrease the group counter.'],
    'function unionFind(n, pairs) {\n  const parent = Array.from({ length: n }, (_, i) => i);\n  function find(x) { while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x]; } return x; }\n  let groups = n;\n  for (const [a, b] of pairs) {\n    const ra = find(a), rb = find(b);\n    if (ra !== rb) { parent[ra] = rb; groups--; }\n  }\n  return groups;\n}',
    'almost Θ(E) (near-constant per operation)', function (r) { return [[5, [[0, 1], [1, 2], [3, 4], [0, 2]]], [1, []]].concat(many(11, function () { var n = ri(r, 2, 10); return [n, many(ri(r, 0, 12), function () { return [ri(r, 0, n - 1), ri(r, 0, n - 1)]; })]; })); });

  X('cut', 'f33', 2, 'Cheapest edge across a cut', 'lightestCrossing', 'edges:int[][], S:int[]', 'int',
    'Edges are undirected <code>[u, v, w]</code>. S is a group of vertices. Return the smallest weight among the edges that have one end in S and the other end outside S, or −1 if there is none. By the cut property this edge belongs to some minimum spanning tree.',
    'lightestCrossing([[0,1,5],[1,2,2],[0,2,7]], [0,1])  →  2',
    ['An edge crosses the cut when exactly one of its ends is in S.', 'Keep the minimum weight seen.'],
    'function lightestCrossing(edges, S) {\n  const inS = new Set(S);\n  let best = -1;\n  for (const [u, v, w] of edges)\n    if (inS.has(u) !== inS.has(v) && (best === -1 || w < best)) best = w;\n  return best;\n}',
    'Θ(E)', function (r) { return [[[[0, 1, 5], [1, 2, 2], [0, 2, 7]], [0, 1]]].concat(many(11, function () { var n = ri(r, 3, 9); return [wEdges(r, n, ri(r, 2, n * 2), 9, false), distinct(r, ri(r, 1, n - 1), n).map(function (x) { return x - 1; })]; })); });

  /* ---------------- BFS ---------------- */
  X('maze', 'f34', 2, 'Shortest way through a maze', 'mazeSteps', 'grid:String[]', 'int',
    'The maze is an array of strings; <code>#</code> is a wall, <code>.</code> a free cell. Moving one step up, down, left or right costs 1. Return the fewest steps from the top-left cell to the bottom-right cell, or −1 if there is no way. (BFS on a grid: the cells are the vertices.)',
    'mazeSteps(["..#","#..","..."])  →  4',
    ['Store (row, col) pairs in the queue and a dist grid filled with −1.', 'Look at the four neighbours; skip cells outside the grid, walls and cells already seen.'],
    'function mazeSteps(grid) {\n  const R = grid.length, C = grid[0].length;\n  if (grid[0][0] === "#" || grid[R - 1][C - 1] === "#") return -1;\n  const dist = grid.map(row => new Array(C).fill(-1));\n  dist[0][0] = 0;\n  const q = [[0, 0]];\n  for (let h = 0; h < q.length; h++) {\n    const [r, c] = q[h];\n    for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {\n      const nr = r + dr, nc = c + dc;\n      if (nr < 0 || nc < 0 || nr >= R || nc >= C || grid[nr][nc] === "#" || dist[nr][nc] !== -1) continue;\n      dist[nr][nc] = dist[r][c] + 1;\n      q.push([nr, nc]);\n    }\n  }\n  return dist[R - 1][C - 1];\n}',
    'Θ(R · C)', function (r) { return [[['..#', '#..', '...']], [['.#', '#.']], [['.']]].concat(many(11, function () { var R = ri(r, 2, 6), C = ri(r, 2, 6); return [many(R, function () { return rstr(r, C, '..#'); })]; })); });

  X('lvl', 'f34', 2, 'How many vertices on each BFS level?', 'levelSizes', 'adj:int[][], start:int', 'int[]',
    'Run BFS from start. Return an array whose entry i is the number of vertices at distance exactly i from start (entry 0 is 1). Vertices that cannot be reached do not count.',
    'levelSizes([[1,2],[3],[3],[]], 0)  →  [1, 2, 1]',
    ['Compute BFS distances first.', 'Then count how many vertices have each distance.'],
    'function levelSizes(adj, start) {\n  const dist = new Array(adj.length).fill(-1);\n  dist[start] = 0;\n  const q = [start];\n  for (let h = 0; h < q.length; h++)\n    for (const w of adj[q[h]]) if (dist[w] === -1) { dist[w] = dist[q[h]] + 1; q.push(w); }\n  const sizes = [];\n  for (const d of dist) if (d >= 0) sizes[d] = (sizes[d] || 0) + 1;\n  return sizes;\n}',
    'Θ(V + E)', function (r) { return [[[[1, 2], [3], [3], []], 0]].concat(many(11, function () { var n = ri(r, 1, 9); return [dirAdj(r, n, 0.2), ri(r, 0, n - 1)]; })); });

  /* ---------------- articulation points and bridges ---------------- */
  X('bridge', 'f35', 3, 'Find the bridges', 'findBridges', 'adj:int[][]', 'int[][]',
    'A <b>bridge</b> is an edge whose removal disconnects its component. Undirected graph, no parallel edges. Return all bridges as pairs <code>[u, v]</code> with u &lt; v, sorted by u and then v. Use the same num / low idea as for articulation points; the test is <code>low[w] &gt; num[v]</code> for a tree edge v–w.',
    'findBridges([[1],[0,2],[1,3],[2]])  →  [[0,1],[1,2],[2,3]]',
    ['num[v] = order of discovery, low[v] = smallest num reachable using the subtree plus one back edge.', 'Skip the edge back to the parent; update low[v] with low[w] for tree edges and with num[w] for back edges.'],
    'function findBridges(adj) {\n  const n = adj.length, num = new Array(n).fill(0), low = new Array(n).fill(0), out = [];\n  let clock = 0;\n  function dfs(v, parent) {\n    num[v] = low[v] = ++clock;\n    for (const w of adj[v]) {\n      if (w === parent) continue;\n      if (num[w] === 0) {\n        dfs(w, v);\n        low[v] = Math.min(low[v], low[w]);\n        if (low[w] > num[v]) out.push([Math.min(v, w), Math.max(v, w)]);\n      } else low[v] = Math.min(low[v], num[w]);\n    }\n  }\n  for (let v = 0; v < n; v++) if (num[v] === 0) dfs(v, -1);\n  return out.sort((a, b) => a[0] - b[0] || a[1] - b[1]);\n}',
    'Θ(V + E)', function (r) { return [[[[1], [0, 2], [1, 3], [2]]], [[[1, 2], [0, 2], [0, 1]]]].concat(many(11, function () { return [undAdj(r, ri(r, 2, 9), 0.22)]; })); });

  X('bicon', 'f35', 3, 'Is the graph 2-connected?', 'isBiconnected', 'adj:int[][]', 'boolean',
    'An undirected graph with at least 3 vertices is <b>2-connected</b> if it is connected and has no articulation point (removing any single vertex leaves the rest connected). Return true or false. A simple way: for every vertex v, run a DFS on the graph without v and check that it reaches all other vertices.',
    'isBiconnected([[1,2],[0,2],[0,1]])  →  true      isBiconnected([[1],[0,2],[1]])  →  false',
    ['Fewer than 3 vertices: return false.', 'For each v: DFS from some vertex ≠ v, never entering v, and count the reached vertices; it must be n − 1.'],
    'function isBiconnected(adj) {\n  const n = adj.length;\n  if (n < 3) return false;\n  for (let skip = -1; skip < n; skip++) {          // skip = -1 checks plain connectivity\n    const seen = new Array(n).fill(false);\n    const start = skip === 0 ? 1 : 0;\n    let count = 0;\n    (function dfs(v) { seen[v] = true; count++; for (const w of adj[v]) if (w !== skip && !seen[w]) dfs(w); })(start);\n    if (count !== (skip === -1 ? n : n - 1)) return false;\n  }\n  return true;\n}',
    'Θ(V · (V + E))', function (r) { return [[[[1, 2], [0, 2], [0, 1]]], [[[1], [0, 2], [1]]]].concat(many(11, function () { return [undAdj(r, ri(r, 3, 8), 0.45)]; })); });

  /* ---------------- matching and flow ---------------- */
  X('perf', 'f41', 3, 'Perfect matching?', 'hasPerfectMatching', 'adj:int[][]', 'boolean',
    'A bipartite graph has n vertices on the left (0 … n−1) and n on the right (0 … n−1). <code>adj[x]</code> lists the right vertices that left vertex x is connected to. Return <code>true</code> if every left vertex can be matched to its own right vertex (a perfect matching), otherwise false. Use augmenting paths.',
    'hasPerfectMatching([[0,1],[0],[2]])  →  true      hasPerfectMatching([[0],[0],[1,2]])  →  false',
    ['Keep matchRight[y] = the left vertex matched to y, or −1.', 'For each x try to find an augmenting path: take a free y, or re-route the left vertex that owns y.'],
    'function hasPerfectMatching(adj) {\n  const n = adj.length, matchRight = new Array(n).fill(-1);\n  function augment(x, seen) {\n    for (const y of adj[x]) {\n      if (seen[y]) continue;\n      seen[y] = true;\n      if (matchRight[y] === -1 || augment(matchRight[y], seen)) { matchRight[y] = x; return true; }\n    }\n    return false;\n  }\n  for (let x = 0; x < n; x++) if (!augment(x, new Array(n).fill(false))) return false;\n  return true;\n}',
    'O(V · E)', function (r) { return [[[[0, 1], [0], [2]]], [[[0], [0], [1, 2]]]].concat(many(12, function () { var n = ri(r, 1, 6); return [many(n, function () { var l = []; for (var y = 0; y < n; y++) if (r() < 0.45) l.push(y); return l; })]; })); });

  X('resid', 'f42', 2, 'Residual capacities', 'residualEdges', 'cap:int[][], flow:int[][]', 'int[][]',
    'Capacities and current flow are n × n matrices (flow[u][v] ≤ cap[u][v]). The residual capacity of the pair (u, v) is <code>cap[u][v] − flow[u][v] + flow[v][u]</code> (room to push more, plus the right to undo flow on the opposite edge). Return all triples <code>[u, v, r]</code> with r &gt; 0, in row-major order (u first, then v).',
    'residualEdges([[0,3],[0,0]], [[0,1],[0,0]])  →  [[0,1,2],[1,0,1]]',
    ['Two nested loops over u and v.', 'Compute r with the formula and keep it when it is positive.'],
    'function residualEdges(cap, flow) {\n  const n = cap.length, out = [];\n  for (let u = 0; u < n; u++)\n    for (let v = 0; v < n; v++) {\n      const r = cap[u][v] - flow[u][v] + flow[v][u];\n      if (u !== v && r > 0) out.push([u, v, r]);\n    }\n  return out;\n}',
    'Θ(V²)', function (r) { return [[[[0, 3], [0, 0]], [[0, 1], [0, 0]]]].concat(many(10, function () { var n = ri(r, 2, 5), cap = [], fl = []; for (var i = 0; i < n; i++) { cap.push([]); fl.push([]); for (var j = 0; j < n; j++) { var c = i === j || r() < 0.4 ? 0 : ri(r, 1, 6); cap[i].push(c); fl[i].push(c ? ri(r, 0, c) : 0); } } return [cap, fl]; })); });

  X('disj', 'f42', 3, 'Edge-disjoint paths', 'edgeDisjointPaths', 'n:int, edges:int[][], s:int, t:int', 'int',
    'Directed graph, edges <code>[u, v]</code> (parallel edges allowed). Return the largest number of paths from s to t that share no edge. Trick: give every edge capacity 1 and compute the maximum flow; by max-flow min-cut the answer equals the smallest number of edges whose removal separates s from t.',
    'edgeDisjointPaths(4, [[0,1],[0,2],[1,3],[2,3]], 0, 3)  →  2',
    ['Use a capacity matrix; every edge adds 1 to cap[u][v].', 'Repeat: BFS for a path with cap &gt; 0, push 1 unit along it, update cap[u][v]−− and cap[v][u]++.'],
    'function edgeDisjointPaths(n, edges, s, t) {\n  const cap = Array.from({ length: n }, () => new Array(n).fill(0));\n  for (const [u, v] of edges) cap[u][v]++;\n  let flow = 0;\n  while (true) {\n    const pred = new Array(n).fill(-1);\n    pred[s] = s;\n    const q = [s];\n    for (let h = 0; h < q.length && pred[t] === -1; h++)\n      for (let v = 0; v < n; v++) if (pred[v] === -1 && cap[q[h]][v] > 0) { pred[v] = q[h]; q.push(v); }\n    if (pred[t] === -1) return flow;\n    for (let v = t; v !== s; v = pred[v]) { cap[pred[v]][v]--; cap[v][pred[v]]++; }\n    flow++;\n  }\n}',
    'O(flow · (V + E))', function (r) { return [[4, [[0, 1], [0, 2], [1, 3], [2, 3]], 0, 3]].concat(many(11, function () { var n = ri(r, 2, 7); return [n, many(ri(r, 1, n * 2), function () { var u = ri(r, 0, n - 1), v = ri(r, 0, n - 1); return [u, v === u ? (u + 1) % n : v]; }), 0, n - 1]; })); });

  /* ---------------- strategies and dynamic programming ---------------- */
  X('knap', 'f43', 3, '0/1 knapsack', 'knapsack', 'weights:int[], values:int[], cap:int', 'int',
    'Item i has weight weights[i] and value values[i]. Each item can be taken at most once. Return the largest total value whose total weight is at most cap. Dynamic programming: best[c] = best value with capacity c; for each item go through c from cap down to its weight.',
    'knapsack([1,3,4,5], [1,4,5,7], 7)  →  9      (items of weight 3 and 4)',
    ['best = array of cap + 1 zeros.', 'For every item, loop c from cap down to weights[i]: best[c] = max(best[c], best[c − w] + v). Going downwards uses every item once.'],
    'function knapsack(weights, values, cap) {\n  const best = new Array(cap + 1).fill(0);\n  for (let i = 0; i < weights.length; i++)\n    for (let c = cap; c >= weights[i]; c--)\n      best[c] = Math.max(best[c], best[c - weights[i]] + values[i]);\n  return best[cap];\n}',
    'Θ(n · cap)', function (r) { return [[[1, 3, 4, 5], [1, 4, 5, 7], 7], [[], [], 5]].concat(many(11, function () { var n = ri(r, 1, 7); return [intArr(r, n, 1, 8), intArr(r, n, 1, 20), ri(r, 0, 20)]; })); });

  X('lis', 'f43', 2, 'Longest increasing subsequence', 'lisLength', 'arr:int[]', 'int',
    'Return the length of the longest strictly increasing subsequence (elements need not be next to each other, but keep their order). DP: len[i] = 1 + max(len[j]) over all j &lt; i with arr[j] &lt; arr[i].',
    'lisLength([10,9,2,5,3,7,101,18])  →  4      (2, 3, 7, 18)',
    ['len[i] is the best subsequence that ENDS at position i.', 'The answer is the largest len[i] (0 for an empty array).'],
    'function lisLength(arr) {\n  const len = [];\n  let best = 0;\n  for (let i = 0; i < arr.length; i++) {\n    len[i] = 1;\n    for (let j = 0; j < i; j++) if (arr[j] < arr[i]) len[i] = Math.max(len[i], len[j] + 1);\n    best = Math.max(best, len[i]);\n  }\n  return best;\n}',
    'Θ(n²)', function (r) { return [[[10, 9, 2, 5, 3, 7, 101, 18]], [[]], [[5, 4, 3]]].concat(many(10, function () { return [intArr(r, ri(r, 1, 12), 1, 30)]; })); });

  X('inv', 'f43', 3, 'Count inversions (divide and conquer)', 'countInversions', 'arr:int[]', 'int',
    'An inversion is a pair of positions i &lt; j with arr[i] &gt; arr[j]. Return the number of inversions. A divide-and-conquer solution (modified merge sort) counts them in Θ(n log n): while merging two sorted halves, every time the right element is taken before a left element, all remaining left elements form inversions with it.',
    'countInversions([2,4,1,3,5])  →  3      (2,1) (4,1) (4,3)',
    ['Plain double loop is allowed and passes the tests, but try the merge-sort version.', 'In the merge step add (left.length − i) whenever you take from the right half.'],
    'function countInversions(arr) {\n  function sort(a) {\n    if (a.length < 2) return [a, 0];\n    const mid = a.length >> 1;\n    const [L, x] = sort(a.slice(0, mid)), [R, y] = sort(a.slice(mid));\n    const out = [];\n    let i = 0, j = 0, inv = x + y;\n    while (i < L.length || j < R.length) {\n      if (j >= R.length || (i < L.length && L[i] <= R[j])) out.push(L[i++]);\n      else { out.push(R[j++]); inv += L.length - i; }\n    }\n    return [out, inv];\n  }\n  return sort(arr)[1];\n}',
    'Θ(n log n)', function (r) { return [[[2, 4, 1, 3, 5]], [[]], [[3, 2, 1]]].concat(many(10, function () { return [intArr(r, ri(r, 1, 14), 1, 20)]; })); });

  X('kad', 'f43', 2, 'Maximum subarray sum', 'maxSubarray', 'arr:int[]', 'int',
    'Return the largest sum of a non-empty block of consecutive elements (the numbers may be negative). Scan once: best sum of a block ending here = max(x, previous + x).',
    'maxSubarray([-2,1,-3,4,-1,2,1,-5,4])  →  6      (4, −1, 2, 1)',
    ['ending = max(arr[i], ending + arr[i]); best = max(best, ending).', 'Start with the first element, not 0, because all numbers may be negative.'],
    'function maxSubarray(arr) {\n  let ending = arr[0], best = arr[0];\n  for (let i = 1; i < arr.length; i++) {\n    ending = Math.max(arr[i], ending + arr[i]);\n    best = Math.max(best, ending);\n  }\n  return best;\n}',
    'Θ(n)', function (r) { return [[[-2, 1, -3, 4, -1, 2, 1, -5, 4]], [[-3]], [[-3, -1, -2]]].concat(many(10, function () { return [intArr(r, ri(r, 1, 12), -9, 9)]; })); });

  X('ways', 'f43', 3, 'Number of ways to pay a sum', 'coinWays', 'coins:int[], sum:int', 'int',
    'How many different multisets of coins add up to <code>sum</code>? (The order does not matter: 1+2 and 2+1 are the same way.) Dynamic programming over coins: ways[s] += ways[s − coin], coins in the outer loop.',
    'coinWays([1,2,5], 5)  →  4      (5; 2+2+1; 2+1+1+1; 1+1+1+1+1)',
    ['ways[0] = 1 (the empty set pays 0).', 'Outer loop over the coins, inner loop over sums from coin to sum.'],
    'function coinWays(coins, sum) {\n  const ways = new Array(sum + 1).fill(0);\n  ways[0] = 1;\n  for (const c of coins)\n    for (let s = c; s <= sum; s++) ways[s] += ways[s - c];\n  return ways[sum];\n}',
    'Θ(n · sum)', function (r) { return [[[1, 2, 5], 5], [[2], 3], [[3, 1], 0]].concat(many(10, function () { return [distinct(r, ri(r, 1, 4), 9), ri(r, 0, 30)]; })); });

  /* ---------------- strings ---------------- */
  X('kmps', 'f51', 3, 'KMP search', 'kmpSearch', 'text:String, pat:String', 'int[]',
    'Return the start positions of all occurrences of the (non-empty) pattern in the text, in increasing order; overlapping occurrences count. Compute the prefix function of the pattern first, then scan the text once without ever moving the text pointer backwards.',
    'kmpSearch("abababc", "abab")  →  [0, 2]      kmpSearch("aaaa", "aa")  →  [0, 1, 2]',
    ['k = number of pattern characters that currently match. On a mismatch set k = f[k − 1] while k &gt; 0.', 'When k reaches pat.length, record i − k + 1 and continue with k = f[k − 1].'],
    'function kmpSearch(text, pat) {\n  const f = new Array(pat.length).fill(0);\n  for (let i = 1, k = 0; i < pat.length; i++) {\n    while (k > 0 && pat[i] !== pat[k]) k = f[k - 1];\n    if (pat[i] === pat[k]) k++;\n    f[i] = k;\n  }\n  const out = [];\n  for (let i = 0, k = 0; i < text.length; i++) {\n    while (k > 0 && text[i] !== pat[k]) k = f[k - 1];\n    if (text[i] === pat[k]) k++;\n    if (k === pat.length) { out.push(i - k + 1); k = f[k - 1]; }\n  }\n  return out;\n}',
    'Θ(n + m)', function (r) { return [['abababc', 'abab'], ['aaaa', 'aa'], ['abc', 'd']].concat(many(11, function () { return [rstr(r, ri(r, 1, 16), 'ab'), rstr(r, ri(r, 1, 3), 'ab')]; })); });

  X('per', 'f51', 2, 'Smallest period of a string', 'smallestPeriod', 's:String', 'int',
    'A string has period p if s[i] = s[i + p] for every valid i. Return the smallest period (it is n if the string has no shorter one). Hint from the prefix function f: the longest border of s has length f[n−1], and the smallest period is n − f[n−1].',
    'smallestPeriod("abcabcab")  →  3      smallestPeriod("abcd")  →  4',
    ['Compute the prefix function of s.', 'Return s.length − f[s.length − 1].'],
    'function smallestPeriod(s) {\n  const f = new Array(s.length).fill(0);\n  for (let i = 1, k = 0; i < s.length; i++) {\n    while (k > 0 && s[i] !== s[k]) k = f[k - 1];\n    if (s[i] === s[k]) k++;\n    f[i] = k;\n  }\n  return s.length - f[s.length - 1];\n}',
    'Θ(n)', function (r) { return [['abcabcab'], ['abcd'], ['aaaa'], ['a']].concat(many(9, function () { return [rstr(r, ri(r, 1, 12), 'ab')]; })); });

  X('lcp', 'f52', 3, 'LCP array of a suffix array', 'lcpArray', 's:String', 'int[]',
    'Build the suffix array SA of s. Return the array lcp where <code>lcp[0] = 0</code> and, for i ≥ 1, lcp[i] is the length of the longest common prefix of the suffixes starting at SA[i−1] and SA[i]. It tells how far neighbouring suffixes agree.',
    'lcpArray("banana")  →  [0, 1, 3, 0, 0, 2]',
    ['SA for banana is [5, 3, 1, 0, 4, 2]: suffixes a, ana, anana, banana, na, nana.', 'Compare neighbouring suffixes character by character.'],
    'function lcpArray(s) {\n  const sa = [];\n  for (let i = 0; i < s.length; i++) sa.push(i);\n  sa.sort((i, j) => (s.slice(i) < s.slice(j) ? -1 : 1));\n  const lcp = [0];\n  for (let k = 1; k < sa.length; k++) {\n    let a = sa[k - 1], b = sa[k], len = 0;\n    while (a + len < s.length && b + len < s.length && s[a + len] === s[b + len]) len++;\n    lcp.push(len);\n  }\n  return s.length ? lcp : [];\n}',
    'O(n² log n) this way', function (r) { return [['banana'], ['aaaa'], ['abracadabra']].concat(many(9, function () { return [rstr(r, ri(r, 1, 10), 'abc')]; })); });

  X('occ', 'f52', 3, 'Count occurrences with a suffix array', 'countOccurrences', 's:String, p:String', 'int',
    'Return how many times p occurs in s (overlaps count). With a suffix array the occurrences are neighbours: they form one interval in the sorted suffix list, found by two binary searches. You may also count directly, but then think about what the suffix array would save.',
    'countOccurrences("banana", "ana")  →  2      countOccurrences("banana", "x")  →  0',
    ['Sorted suffixes that START with p are neighbours.', 'Number of matches = (end of interval) − (start of interval).'],
    'function countOccurrences(s, p) {\n  const sa = [];\n  for (let i = 0; i < s.length; i++) sa.push(i);\n  sa.sort((i, j) => (s.slice(i) < s.slice(j) ? -1 : 1));\n  const head = i => s.slice(sa[i], sa[i] + p.length);\n  let lo = 0, hi = sa.length;\n  while (lo < hi) { const m = (lo + hi) >> 1; if (head(m) < p) lo = m + 1; else hi = m; }\n  const from = lo;\n  hi = sa.length;\n  while (lo < hi) { const m = (lo + hi) >> 1; if (head(m) <= p) lo = m + 1; else hi = m; }\n  return lo - from;\n}',
    'O(m log n) for the search', function (r) { return [['banana', 'ana'], ['banana', 'x'], ['aaaa', 'aa']].concat(many(10, function () { return [rstr(r, ri(r, 1, 14), 'ab'), rstr(r, ri(r, 1, 3), 'ab')]; })); });

  X('lcs', 'f53', 2, 'Longest common subsequence', 'lcsLength', 'a:String, b:String', 'int',
    'A common subsequence keeps the order of characters but may skip some. Return the length of the longest common subsequence of a and b. Table: L[i][j] = L[i−1][j−1] + 1 if a[i−1] = b[j−1], else max(L[i−1][j], L[i][j−1]).',
    'lcsLength("ABCBDAB", "BDCABA")  →  4',
    ['Same table shape as edit distance, (n+1) × (m+1), first row and column 0.', 'The answer is the bottom-right cell.'],
    'function lcsLength(a, b) {\n  const L = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));\n  for (let i = 1; i <= a.length; i++)\n    for (let j = 1; j <= b.length; j++)\n      L[i][j] = a[i - 1] === b[j - 1] ? L[i - 1][j - 1] + 1 : Math.max(L[i - 1][j], L[i][j - 1]);\n  return L[a.length][b.length];\n}',
    'Θ(n · m)', function (r) { return [['ABCBDAB', 'BDCABA'], ['', 'abc'], ['same', 'same']].concat(many(10, function () { return [rstr(r, ri(r, 0, 9), 'abc'), rstr(r, ri(r, 0, 9), 'abc')]; })); });

  X('edit1', 'f53', 2, 'Are two strings one edit apart?', 'oneEditApart', 'a:String, b:String', 'boolean',
    'Return true if b can be obtained from a by exactly one insertion, deletion or replacement of a single character. (Equal strings are NOT one edit apart.) Think of it as edit distance equal to 1, but you can do it in linear time.',
    'oneEditApart("flaw", "flaws")  →  true      oneEditApart("flaw", "flaw")  →  false',
    ['If the lengths differ by more than 1 the answer is false.', 'Find the first position where they differ, then compare the rest according to the case.'],
    'function oneEditApart(a, b) {\n  if (Math.abs(a.length - b.length) > 1 || a === b) return false;\n  let i = 0;\n  while (i < a.length && i < b.length && a[i] === b[i]) i++;\n  if (a.length === b.length) return a.slice(i + 1) === b.slice(i + 1);\n  if (a.length < b.length) return a.slice(i) === b.slice(i + 1);\n  return a.slice(i + 1) === b.slice(i);\n}',
    'Θ(n)', function (r) { return [['flaw', 'flaws'], ['flaw', 'flaw'], ['flaw', 'claw'], ['', 'a']].concat(many(10, function () { var a = rstr(r, ri(r, 0, 5), 'ab'), b = r() < 0.5 ? a.slice(0, ri(r, 0, a.length)) + rstr(r, ri(r, 0, 1), 'ab') + a.slice(ri(r, 0, a.length)) : rstr(r, ri(r, 0, 5), 'ab'); return [a, b]; })); });

  X('trie', 'f54', 2, 'How many nodes does the trie have?', 'trieNodes', 'keys:String[]', 'int',
    'Build a trie (one node per distinct prefix, the root stands for the empty prefix). Return the number of nodes including the root. This is the size of the Aho–Corasick automaton before failure links are added.',
    'trieNodes(["he","she","his","hers"])  →  10',
    ['Insert every key letter by letter; create a child only if it does not exist.', 'Alternatively count the distinct non-empty prefixes and add 1.'],
    'function trieNodes(keys) {\n  const prefixes = new Set([""]);\n  for (const k of keys) for (let i = 1; i <= k.length; i++) prefixes.add(k.slice(0, i));\n  return prefixes.size;\n}',
    'Θ(total length of the keys)', function (r) { return [[['he', 'she', 'his', 'hers']], [[]]].concat(many(10, function () { return [many(ri(r, 1, 5), function () { return rstr(r, ri(r, 1, 5), 'ab'); })]; })); });

  X('aho', 'f54', 3, 'Count occurrences of many keys', 'countKeyMatches', 'text:String, keys:String[]', 'int',
    'Return the total number of occurrences of all keys in the text (overlapping and nested occurrences all count; for example in "ushers" the keys she, he and hers give 3). Aho–Corasick does it in one pass; a direct comparison with every key at every position is also accepted here.',
    'countKeyMatches("ushers", ["he","she","his","hers"])  →  3',
    ['For each position i and each key check text.startsWith(key, i).', 'With Aho–Corasick, add the number of outputs of every state you enter.'],
    'function countKeyMatches(text, keys) {\n  let total = 0;\n  for (let i = 0; i < text.length; i++)\n    for (const k of keys) if (text.startsWith(k, i)) total++;\n  return total;\n}',
    'Θ(n + total matches) with Aho–Corasick', function (r) { return [['ushers', ['he', 'she', 'his', 'hers']]].concat(many(11, function () { return [rstr(r, ri(r, 1, 14), 'ab'), many(ri(r, 1, 4), function () { return rstr(r, ri(r, 1, 3), 'ab'); }).filter(function (x, i, a) { return a.indexOf(x) === i; })]; })); });

  /* ---------------- external memory ---------------- */
  X('disk', 'f61', 1, 'Disk time for a set of blocks', 'diskTime', 'blocks:int, consecutive:int', 'int',
    'Reading one block that is far from the previous one costs a seek and rotation of 9000 µs plus a transfer of 40 µs. Reading the next neighbouring block costs only the transfer. Return the total time in microseconds to read <code>blocks</code> blocks: if <code>consecutive</code> is 1 they lie next to each other (one seek, then transfers), otherwise every block needs its own seek.',
    'diskTime(100, 0)  →  904000      diskTime(100, 1)  →  13000',
    ['Scattered: blocks × (9000 + 40).', 'Consecutive: 9000 + blocks × 40.'],
    'function diskTime(blocks, consecutive) {\n  if (blocks === 0) return 0;\n  return consecutive ? 9000 + blocks * 40 : blocks * (9000 + 40);\n}',
    'Θ(1)', function (r) { return [[100, 0], [100, 1], [0, 1]].concat(many(8, function () { return [ri(r, 1, 500), ri(r, 0, 1)]; })); });

  X('xsort', 'f61', 3, 'I/O cost of external merge sort', 'externalSortIO', 'N:int, M:int', 'int',
    'A file has N blocks and the memory holds M ≥ 3 blocks. Phase 1 reads the file in pieces of M blocks, sorts each in memory and writes it back: ⌈N / M⌉ sorted runs. Then repeatedly merge M − 1 runs at a time (one block of memory is for the output) until one run is left; each pass is one reading and one writing of all N blocks. Return the total number of block transfers (reads + writes) of phase 1 and all merge passes.',
    'externalSortIO(100, 10)  →  600      (10 runs; 10 → 2 → 1 needs 2 passes of 9-way merging; 2·100·(1 + 2) = 600)',
    ['runs = ceil(N / M); passes = 0; while (runs &gt; 1) { runs = ceil(runs / (M − 1)); passes++; }', 'Total = 2 · N · (1 + passes).'],
    'function externalSortIO(N, M) {\n  let runs = Math.ceil(N / M), passes = 0;\n  while (runs > 1) { runs = Math.ceil(runs / (M - 1)); passes++; }\n  return 2 * N * (1 + passes);\n}',
    'Θ(1) to compute; the sort itself costs Θ((N/B) log_(M/B) (N/B)) transfers', function (r) { return [[100, 10], [10, 10], [1000, 3]].concat(many(9, function () { return [ri(r, 1, 600), ri(r, 3, 20)]; })); });

  /* ---------------- B-trees ---------------- */
  X('bmax', 'f62', 1, 'Largest B-tree of a given height', 'btreeMaxKeys', 't:int, h:int', 'int',
    'A B-tree of minimum degree t has at most 2t children per node and at most 2t − 1 keys per node. Return the largest possible number of keys in a B-tree with h levels (h = 1 is a single root node). Level i (0-based) has (2t)ⁱ nodes.',
    'btreeMaxKeys(2, 3)  →  63      (1 + 4 + 16 nodes, each with 3 keys)',
    ['Number of nodes = 1 + 2t + (2t)² + … + (2t)^(h−1).', 'Multiply by 2t − 1; the sum collapses to (2t)ʰ − 1.'],
    'function btreeMaxKeys(t, h) {\n  return Math.pow(2 * t, h) - 1;\n}',
    'Θ(1)', function (r) { return [[2, 3], [2, 1], [100, 3]].concat(many(8, function () { return [ri(r, 2, 6), ri(r, 1, 5)]; })); });

  X('bsplit', 'f62', 3, 'Count the splits during B-tree insertions', 'btreeSplits', 't:int, keys:int[]', 'int',
    'Insert the distinct keys in the given order into an empty B-tree of minimum degree t ≥ 2. <b>Exam rule:</b> insert into a leaf, then split a node as soon as it holds 2t − 1 keys (the middle key moves up; a split root creates a new root). Return the total number of splits performed (a root split counts as one).',
    'btreeSplits(2, [5,8,11,3,14,20])  →  2      (the root splits when 11 arrives, the leaf [11 14 20] splits after 20)',
    ['You can copy the insertion code of the B-tree height exercise and add a counter.', 'A node with 2t − 1 keys has the middle key at index t − 1.'],
    'function btreeSplits(t, keys) {\n  function Node() { this.keys = []; this.kids = []; }\n  let root = new Node(), splits = 0;\n  for (const key of keys) {\n    const path = [];\n    let x = root;\n    while (x.kids.length) {\n      let i = 0; while (i < x.keys.length && key > x.keys[i]) i++;\n      path.push([x, i]); x = x.kids[i];\n    }\n    let i = 0; while (i < x.keys.length && key > x.keys[i]) i++;\n    x.keys.splice(i, 0, key);\n    while (x.keys.length >= 2 * t - 1) {\n      splits++;\n      const mid = t - 1, up = x.keys[mid], right = new Node();\n      right.keys = x.keys.slice(mid + 1);\n      right.kids = x.kids.slice(mid + 1);\n      x.keys = x.keys.slice(0, mid);\n      x.kids = x.kids.slice(0, mid + 1);\n      if (path.length === 0) { const nr = new Node(); nr.keys = [up]; nr.kids = [x, right]; root = nr; break; }\n      const [parent, pi] = path.pop();\n      parent.keys.splice(pi, 0, up);\n      parent.kids.splice(pi + 1, 0, right);\n      x = parent;\n    }\n  }\n  return splits;\n}',
    'O(log_t n) per insertion', function (r) { return [[2, [5, 8, 11, 3, 14, 20]], [2, [1]], [3, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]]].concat(many(9, function () { return [ri(r, 2, 3), distinct(r, ri(r, 1, 14), 60)]; })); });


  /* ---------------- added after the exam list: more exam-style graph questions ---------------- */
  X('conn', 'f23', 1, 'Is the undirected graph connected?', 'isConnected', 'adj:int[][]', 'boolean',
    'An undirected graph is given as adjacency lists (vertices 0 … n−1; an edge u – w appears in both lists). Return <code>true</code> if every vertex can be reached from every other vertex, that is, the graph has exactly one component. A graph with a single vertex is connected.',
    'isConnected([[1],[0],[3],[2]])  →  false      isConnected([[1],[0,2],[1]])  →  true',
    ['One DFS from vertex 0 is enough: the graph is connected exactly when that search reaches all n vertices.', 'Count the vertices the search visits and compare with n.'],
    'function isConnected(adj) {\n  const seen = new Array(adj.length).fill(false);\n  let count = 0;\n  (function dfs(v) { seen[v] = true; count++; for (const w of adj[v]) if (!seen[w]) dfs(w); })(0);\n  return count === adj.length;\n}',
    'Θ(V + E)', function (r) { return [[[[1], [0], [3], [2]]], [[[1], [0, 2], [1]]], [[[]]]].concat(many(12, function () { var n = ri(r, 2, 8); return [undAdj(r, n, 0.2 + r() * 0.3)]; })); });

  X('npaths', 'f23', 3, 'Count the paths in a DAG', 'countPaths', 'adj:int[][], s:int, t:int', 'int',
    'A directed acyclic graph (no cycles) is given as adjacency lists. Return the <b>number</b> of different paths from s to t (one <code>int</code>, not the paths themselves; the exercise "List all paths in a DAG" asks for the paths). The path from s to s is the single path with no edges, so <code>countPaths(adj, s, s)</code> is 1.',
    'countPaths([[1,2],[3],[3],[]], 0, 3)  →  2      (0→1→3 and 0→2→3)',
    ['The number of paths from v to t is the sum, over every neighbour w of v, of the number of paths from w to t.', 'Because the graph has no cycles the recursion ends, so this short version is already correct. It repeats work when many paths share a vertex; to get Θ(V + E), store each vertex\'s answer the first time (memoize) and reuse it.'],
    'function countPaths(adj, s, t) {\n  const memo = new Array(adj.length).fill(-1);\n  function count(v) {\n    if (v === t) return 1;\n    if (memo[v] !== -1) return memo[v];\n    let total = 0;\n    for (const w of adj[v]) total += count(w);\n    memo[v] = total;\n    return total;\n  }\n  return count(s);\n}',
    'Θ(number of paths) this way; Θ(V + E) if each vertex\'s answer is stored (memoization)', function (r) { return [[[[1, 2], [3], [3], []], 0, 3], [[[]], 0, 0]].concat(many(12, function () { var n = ri(r, 2, 8); return [dagAdj(r, n, 0.45), ri(r, 0, n - 1), ri(r, 0, n - 1)]; })); });

  X('apaths', 'f23', 3, 'List all paths in a DAG', 'allPaths', 'adj:int[][], s:int, t:int', 'List<List<Integer>>',
    'A directed acyclic graph (no cycles) is given as adjacency lists. Return <b>every</b> path from s to t as a list of vertex numbers (starting with s and ending with t). The result is a <code>List&lt;List&lt;Integer&gt;&gt;</code>: a list of these paths, in the order a depth-first search finds them when each vertex visits its neighbours in the order of the list (this is the same as dictionary order). If there is no path, return an empty list. The path from s to s is the single path <code>[s]</code>.',
    'allPaths([[1,2],[3],[3],[]], 0, 3)  →  [[0,1,3],[0,2,3]]',
    ['Keep the current path in a list. When you step to a neighbour, add it to the list; when you come back, remove it again (backtracking).', 'When the vertex you stand on is t, add a copy of the current list to the result (<code>new ArrayList&lt;Integer&gt;(path)</code>): the copy is one finished path. You must copy, because the list keeps changing afterwards.', 'Because there are no cycles you do not need colours: the recursion always ends.'],
    'function allPaths(adj, s, t) {\n  const result = [], path = [s];\n  function extend(v) {\n    if (v === t) { result.push(path.slice()); return; }\n    for (const w of adj[v]) { path.push(w); extend(w); path.pop(); }\n  }\n  extend(s);\n  return result;\n}',
    'Θ(number of paths · path length): the answer itself can be that large', function (r) { return [[[[1, 2], [3], [3], []], 0, 3], [[[]], 0, 0], [[[1], []], 1, 0]].concat(many(11, function () { var n = ri(r, 2, 7); return [dagAdj(r, n, 0.4), ri(r, 0, n - 1), ri(r, 0, n - 1)]; })); });


  X('sconn', 'f24', 2, 'Is the directed graph strongly connected?', 'isStronglyConnected', 'adj:int[][]', 'boolean',
    'A directed graph is strongly connected if every vertex can reach every other vertex. Return <code>true</code> or <code>false</code>. A single vertex is strongly connected.',
    'isStronglyConnected([[1],[2],[0]])  →  true      isStronglyConnected([[1],[2],[]])  →  false',
    ['It is enough to test vertex 0: if 0 reaches everybody, and everybody reaches 0, then any two vertices are connected through 0.', '"Everybody reaches 0" in G is the same as "0 reaches everybody" in the reversed graph (every edge turned around).', 'So: one DFS in G and one DFS in the reversed graph, both from vertex 0; both must visit all n vertices. That is Θ(V + E), much better than a search from every vertex.'],
    'function isStronglyConnected(adj) {\n  const n = adj.length;\n  function reach(g) {\n    const seen = new Array(n).fill(false);\n    let count = 0;\n    (function dfs(v) { seen[v] = true; count++; for (const w of g[v]) if (!seen[w]) dfs(w); })(0);\n    return count === n;\n  }\n  const rev = adj.map(() => []);\n  for (let u = 0; u < n; u++) for (const w of adj[u]) rev[w].push(u);\n  return reach(adj) && reach(rev);\n}',
    'Θ(V + E)', function (r) { return [[[[1], [2], [0]]], [[[1], [2], []]], [[[]]], [[[1], [0], []]]].concat(many(6, function () { var n = ri(r, 2, 7), a = []; for (var i = 0; i < n; i++) a.push([(i + 1) % n]); for (var k = 0; k < ri(r, 0, 3); k++) { var u = ri(r, 0, n - 1), w = ri(r, 0, n - 1); if (u !== w && a[u].indexOf(w) < 0) a[u].push(w); } return [a]; })).concat(many(6, function () { return [dirAdj(r, ri(r, 2, 7), 0.3)]; })); });

  X('sdist', 'f31', 2, 'Shortest path between two vertices', 'shortestDistance', 'n:int, edges:int[][], s:int, t:int', 'int',
    'A weighted directed graph has vertices 0 … n−1 and edges <code>[u, v, w]</code> (u → v with weight w ≥ 1). Return the length of the shortest path from s to t, where the length is the sum of the edge weights. Return −1 if t cannot be reached from s. The path from s to s has length 0.',
    'shortestDistance(3, [[0,1,4],[0,2,1],[2,1,2]], 0, 1)  →  3      (0→2→1 costs 1 + 2)',
    ['This is Dijkstra from s. You may stop as soon as t becomes the closest unfinished vertex, because its distance is then final.', 'Keep dist[] with "not reached yet" for every vertex except s, and finish one vertex per round.', 'Weights are positive, which is exactly what Dijkstra needs.'],
    'function shortestDistance(n, edges, s, t) {\n  const dist = new Array(n).fill(Infinity), done = new Array(n).fill(false);\n  dist[s] = 0;\n  for (let round = 0; round < n; round++) {\n    let u = -1;\n    for (let x = 0; x < n; x++) if (!done[x] && dist[x] < Infinity && (u === -1 || dist[x] < dist[u])) u = x;\n    if (u === -1) break;\n    done[u] = true;\n    for (const [a, b, c] of edges) if (a === u && dist[u] + c < dist[b]) dist[b] = dist[u] + c;\n  }\n  return dist[t] === Infinity ? -1 : dist[t];\n}',
    'Θ(V² + E) this way, Θ((V + E) log V) with a priority queue', function (r) { return [[3, [[0, 1, 4], [0, 2, 1], [2, 1, 2]], 0, 1], [2, [], 0, 1], [1, [], 0, 0]].concat(many(11, function () { var n = ri(r, 2, 8); return [n, wEdges(r, n, ri(r, 1, n * 2), 9, true), ri(r, 0, n - 1), ri(r, 0, n - 1)]; })); });

  X('ccirc', 'f31', 3, 'Is the whole graph inside the close circle?', 'isCloseCircle', 'n:int, edges:int[][], v:int, z:int', 'boolean',
    'Using the exam definition: the <b>close circle</b> of vertex v is the set of vertices to which a path of length at most z exists (length = sum of the edge weights, v itself is at distance 0). The directed graph has n vertices and edges <code>[u, w, c]</code> with c ≥ 0. Return <code>true</code> if the close circle of v contains <b>every</b> vertex of the graph, otherwise <code>false</code>.',
    'isCloseCircle(3, [[0,1,2],[1,2,2]], 0, 4)  →  true      isCloseCircle(3, [[0,1,2],[1,2,2]], 0, 3)  →  false',
    ['Run Dijkstra from v and stop as soon as the smallest remaining distance is larger than z.', 'Count how many vertices end with a distance of at most z. The answer is true exactly when that count is n.'],
    'function isCloseCircle(n, edges, v, z) {\n  const dist = new Array(n).fill(Infinity), done = new Array(n).fill(false);\n  dist[v] = 0;\n  for (let round = 0; round < n; round++) {\n    let u = -1;\n    for (let x = 0; x < n; x++) if (!done[x] && dist[x] < Infinity && (u === -1 || dist[x] < dist[u])) u = x;\n    if (u === -1 || dist[u] > z) break;\n    done[u] = true;\n    for (const [a, b, c] of edges) if (a === u && dist[u] + c < dist[b]) dist[b] = dist[u] + c;\n  }\n  return dist.every(d => d <= z);\n}',
    'Θ(V² + E) this way, Θ((V + E) log V) with a priority queue', function (r) { return [[3, [[0, 1, 2], [1, 2, 2]], 0, 4], [3, [[0, 1, 2], [1, 2, 2]], 0, 3], [1, [], 0, 0]].concat(many(11, function () { var n = ri(r, 2, 7); return [n, wEdges(r, n, ri(r, n, n * 3), 5, true), ri(r, 0, n - 1), ri(r, 2, 14)]; })); });

  X('isart', 'f35', 3, 'Is this vertex an articulation point?', 'isArticulation', 'adj:int[][], v:int', 'boolean',
    'An undirected graph is given as adjacency lists. Vertex v is an <b>articulation point</b> if removing v (and its edges) splits a component into two or more components, that is, increases the number of components. Return <code>true</code> if v is an articulation point. An isolated vertex and a leaf are never articulation points.',
    'isArticulation([[1],[0,2],[1]], 1)  →  true      isArticulation([[1],[0,2],[1]], 0)  →  false',
    ['Count the components of the graph. Then count them again while pretending v is not there (colour v as already visited so no search enters it).', 'v is an articulation point exactly when the second count is larger. This costs Θ(V + E) for one vertex; the low-number algorithm finds all of them at once.'],
    'function isArticulation(adj, v) {\n  const n = adj.length;\n  function comps(skip) {\n    const seen = new Array(n).fill(false);\n    if (skip >= 0) seen[skip] = true;\n    let c = 0;\n    for (let x = 0; x < n; x++) if (!seen[x]) { c++; (function dfs(y) { seen[y] = true; for (const w of adj[y]) if (!seen[w]) dfs(w); })(x); }\n    return c;\n  }\n  return comps(v) > comps(-1);\n}',
    'Θ(V + E) for one vertex', function (r) { return [[[[1], [0, 2], [1]], 1], [[[1], [0, 2], [1]], 0]].concat(many(12, function () { var n = ri(r, 3, 8); return [undAdj(r, n, 0.2 + r() * 0.2), ri(r, 0, n - 1)]; })); });

  return L;
};
