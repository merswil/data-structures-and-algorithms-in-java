/* DSA II lab: pure algorithm engines. Each returns plain data (frames) so the UI only draws. */
var INF = Infinity;

/* ---------- example graphs (positions are in a 620 x 340 drawing space) ---------- */
var GRAPHS = {
  dij: { n: 7, labels: 'ABCDEFG', directed: false,
    pos: [[50,170],[150,70],[150,270],[300,70],[300,270],[430,130],[545,215]],
    edges: [[0,1,4],[0,2,2],[1,2,1],[1,3,5],[2,3,8],[2,4,10],[3,4,2],[3,5,6],[4,5,3],[4,6,7],[5,6,1]] },
  dijNeg: { n: 3, labels: 'sab', directed: true,
    pos: [[70,170],[300,60],[300,280]],
    edges: [[0,1,2],[0,2,3],[2,1,-2]] },
  mst: { n: 7, labels: 'ABCDEFG', directed: false,
    pos: [[50,190],[170,70],[340,60],[150,300],[300,190],[340,320],[520,220]],
    edges: [[0,1,7],[0,3,5],[1,2,8],[1,3,9],[1,4,6],[2,4,3],[3,4,15],[3,5,4],[4,5,10],[4,6,12],[5,6,11]] },
  art: { n: 10, labels: ['1','2','3','4','5','6','7','8','9','10'], directed: false,
    pos: [[50,60],[50,260],[150,160],[270,190],[250,60],[370,80],[420,200],[520,90],[560,230],[430,310]],
    edges: [[0,1,null],[1,2,null],[2,0,null],[2,3,null],[3,4,null],[4,5,null],[5,3,null],[3,6,null],[6,7,null],[7,8,null],[8,6,null],[6,9,null]] },
  dfsCycle: { n: 6, labels: ['1','2','3','4','5','6'], directed: true,
    pos: [[60,170],[180,70],[180,270],[330,70],[330,270],[480,170]],
    edges: [[0,1,null],[0,2,null],[1,3,null],[3,4,null],[4,1,null],[2,4,null],[4,5,null]] },
  dfsDag: { n: 6, labels: ['1','2','3','4','5','6'], directed: true,
    pos: [[60,170],[180,70],[180,270],[330,70],[330,270],[480,170]],
    edges: [[0,1,null],[0,2,null],[1,3,null],[2,3,null],[2,4,null],[3,5,null],[4,5,null]] },
  scc: { n: 8, labels: ['1','2','3','4','5','6','7','8'], directed: true,
    pos: [[50,240],[140,60],[220,240],[340,240],[410,60],[480,240],[560,90],[560,270]],
    edges: [[0,1,null],[1,2,null],[2,0,null],[2,3,null],[3,4,null],[4,5,null],[5,3,null],[5,6,null],[7,6,null],[6,7,null]] },
  flow: { n: 6, labels: 'sabcdt', directed: true,
    pos: [[40,170],[190,60],[190,280],[380,60],[380,280],[540,170]],
    edges: [[0,1,10],[0,2,8],[1,3,7],[1,2,5],[3,5,6],[3,4,3],[2,4,10],[4,5,9]] },
  floyd: { n: 5, labels: ['1','2','3','4','5'], directed: true,
    pos: [[300,40],[500,130],[430,290],[170,290],[100,130]],
    edges: [[0,1,3],[0,2,8],[0,4,-4],[1,3,1],[1,4,7],[2,1,4],[3,0,2],[3,2,-5],[4,3,6]] },
  /* exam graphs */
  examDij: { n: 6, labels: 'ABCDEF', directed: false,
    pos: [[50,170],[170,60],[170,290],[340,60],[340,290],[500,170]],
    edges: [[0,1,6],[0,2,3],[1,2,2],[1,3,5],[2,3,3],[2,4,4],[3,4,2],[3,5,3],[4,5,5]] },
  examFlow: { n: 6, labels: 'sabcdt', directed: true,
    pos: [[40,170],[190,60],[190,280],[380,60],[380,280],[540,170]],
    edges: [[0,1,12],[0,2,9],[1,3,6],[1,2,4],[2,3,5],[2,4,7],[3,5,10],[4,5,8]] }
};

Object.keys(GRAPHS).forEach(function (k) { if (typeof GRAPHS[k].labels === 'string') GRAPHS[k].labels = GRAPHS[k].labels.split(''); });

function adjOf(G, directed) {
  var adj = []; for (var i = 0; i < G.n; i++) adj.push([]);
  G.edges.forEach(function (e, i) {
    adj[e[0]].push({ to: e[1], w: e[2], i: i });
    if (!directed) adj[e[1]].push({ to: e[0], w: e[2], i: i });
  });
  adj.forEach(function (a) { a.sort(function (x, y) { return x.to - y.to || x.i - y.i; }); });
  return adj;
}
function lab(G, v) { return G.labels[v]; }

/* ---------- Week 2: DFS with colours, cycle detection, topological order ---------- */
function dfsFrames(G) {
  var n = G.n, adj = adjOf(G, true), L = function (v) { return lab(G, v); };
  var color = Array(n).fill(0), disc = Array(n).fill(null), fin = Array(n).fill(null), t = 0;
  var ecls = {}, path = [], order = [], frames = [], cyc = false;
  function snap(msg) {
    frames.push({ msg: msg, color: color.slice(), ecls: Object.assign({}, ecls), disc: disc.slice(), fin: fin.slice(), path: path.slice(), order: order.slice(), cyc: cyc });
  }
  snap('Start: every vertex is WHITE (not visited). The outer loop will start a search from each WHITE vertex in turn.');
  function visit(v) {
    color[v] = 1; disc[v] = ++t; path.push(v);
    snap('Enter ' + L(v) + ' (discovery time ' + disc[v] + '). Colour it GRAY: it is now on the path being walked.');
    for (var k = 0; k < adj[v].length; k++) {
      var e = adj[v][k], u = e.to;
      if (color[u] === 1) {
        ecls[e.i] = 'back'; cyc = true;
        snap('Edge ' + L(v) + '→' + L(u) + ' leads to a GRAY vertex: ' + L(u) + ' is still on the current path, so ' + L(u) + ' → … → ' + L(v) + ' → ' + L(u) + ' is a CYCLE. hasCycle returns true.');
        return;
      }
      if (color[u] === 2) {
        ecls[e.i] = 'skip';
        snap('Edge ' + L(v) + '→' + L(u) + ' leads to a BLACK vertex: ' + L(u) + ' is completely finished, so this is only a second route to it. No cycle.');
        continue;
      }
      ecls[e.i] = 'tree';
      snap('Edge ' + L(v) + '→' + L(u) + ' leads to a WHITE vertex: tree edge, go deeper.');
      visit(u);
      if (cyc) return;
    }
    color[v] = 2; fin[v] = ++t; path.pop(); order.unshift(v);
    snap('Finish ' + L(v) + ' (finishing time ' + fin[v] + '). Colour it BLACK and put it at the FRONT of the topological list.');
  }
  for (var v = 0; v < n && !cyc; v++) {
    if (color[v] === 0) {
      if (frames.length > 1) snap('Outer loop: ' + L(v) + ' is still WHITE, so it starts a new search.');
      visit(v);
    }
  }
  if (cyc) snap('Result: a cycle exists, so no topological order exists.');
  else snap('Result: no GRAY vertex was ever met, so false (no cycle). The list built by finishing order is a topological order: ' + order.map(L).join(' → ') + '.');
  return frames;
}

/* ---------- Week 2: strongly connected components (Kosaraju) ---------- */
function sccFrames(G) {
  var n = G.n, L = function (v) { return lab(G, v); };
  var fwd = adjOf(G, true);
  var revG = { n: n, edges: G.edges.map(function (e) { return [e[1], e[0], e[2]]; }) };
  var rev = adjOf(revG, true);
  var color = Array(n).fill(0), num = Array(n).fill(null), comp = Array(n).fill(null), frames = [], cnt = 0, ncomp = 0;
  function snap(msg, phase, extra) {
    frames.push(Object.assign({ msg: msg, phase: phase, rev: phase === 2, color: color.slice(), num: num.slice(), comp: comp.slice() }, extra || {}));
  }
  snap('Phase 1: run an ordinary DFS on the ORIGINAL graph and number every vertex when its recursive call ENDS (finishing order).', 1);
  function d1(v) {
    color[v] = 1;
    snap('Enter ' + L(v) + ' (GRAY).', 1, { cur: v });
    fwd[v].forEach(function (e) { if (color[e.to] === 0) d1(e.to); });
    color[v] = 2; num[v] = ++cnt;
    snap('Finish ' + L(v) + ': it gets finishing number ' + cnt + '.', 1, { cur: v });
  }
  for (var v = 0; v < n; v++) if (color[v] === 0) d1(v);
  var byNum = []; for (v = 0; v < n; v++) byNum[num[v]] = v;
  color = Array(n).fill(0);
  snap('Phase 2: reverse every edge. Then start searches in DECREASING finishing number. Each search tree is exactly one strongly connected component.', 2);
  function d2(v, c) {
    color[v] = 1; comp[v] = c;
    snap('Reversed graph: visit ' + L(v) + ' and put it in component ' + (c + 1) + '.', 2, { cur: v });
    rev[v].forEach(function (e) { if (color[e.to] === 0) d2(e.to, c); });
    color[v] = 2;
  }
  for (var k = n; k >= 1; k--) {
    var s = byNum[k];
    if (color[s] === 0) {
      snap('Highest unused number is ' + k + ' (vertex ' + L(s) + '): start component ' + (ncomp + 1) + ' here.', 2, { cur: s });
      d2(s, ncomp); ncomp++;
    }
  }
  var groups = []; for (v = 0; v < n; v++) { (groups[comp[v]] = groups[comp[v]] || []).push(L(v)); }
  snap('Done: ' + ncomp + ' strongly connected components: ' + groups.map(function (g) { return '{' + g.join(', ') + '}'; }).join('  ') + '. Total time O(V + E).', 2);
  return frames;
}

/* ---------- Week 3: Dijkstra and Bellman-Ford ---------- */
function dijkstraFrames(G, src) {
  var n = G.n, adj = adjOf(G, G.directed), L = function (v) { return lab(G, v); };
  var dist = Array(n).fill(INF), pred = Array(n).fill(null), done = Array(n).fill(false), frames = [], ecls = {};
  dist[src] = 0;
  function snap(msg, cur, notes) { frames.push({ msg: msg, dist: dist.slice(), pred: pred.slice(), done: done.slice(), cur: cur, ecls: Object.assign({}, ecls), notes: notes || [] }); }
  snap('Start: ' + L(src) + ' has distance 0, every other vertex has ∞. Nothing is final yet.', null);
  for (;;) {
    var best = -1;
    for (var v = 0; v < n; v++) if (!done[v] && dist[v] < INF && (best < 0 || dist[v] < dist[best])) best = v;
    if (best < 0) break;
    done[best] = true;
    var notes = [];
    adj[best].forEach(function (e) {
      var cand = dist[best] + e.w;
      if (done[e.to]) {
        if (cand < dist[e.to]) notes.push(L(e.to) + ' is already final (' + dist[e.to] + ') but ' + dist[best] + '+' + e.w + ' = ' + cand + ' would be shorter. Dijkstra never looks back, so it is WRONG here (negative edge).');
        return;
      }
      if (cand < dist[e.to]) {
        notes.push(L(e.to) + ': ' + dist[best] + ' + ' + e.w + ' = ' + cand + (dist[e.to] === INF ? ' (first finite value)' : ' beats ' + dist[e.to]) + ' → improve, predecessor ' + L(best));
        dist[e.to] = cand; pred[e.to] = best; ecls[e.i] = 'tree';
      } else notes.push(L(e.to) + ': ' + dist[best] + ' + ' + e.w + ' = ' + cand + ' does not beat ' + dist[e.to] + ' → keep');
    });
    snap('Settle ' + L(best) + ' (smallest tentative distance ' + dist[best] + '): its distance is now final. Try to improve its neighbours.', best, notes);
  }
  // keep only final predecessor edges as tree
  var fe = {};
  for (var u = 0; u < n; u++) if (pred[u] !== null) {
    G.edges.forEach(function (e, i) { if ((e[0] === pred[u] && e[1] === u) || (!G.directed && e[1] === pred[u] && e[0] === u)) fe[i] = 'tree'; });
  }
  ecls = fe;
  snap('Finished. The red edges (predecessors) form the shortest-path tree. Time O((V+E) log V) with a binary heap, O(V²) with an array.', null);
  return frames;
}
function bellmanFordFrames(G, src) {
  var n = G.n, L = function (v) { return lab(G, v); };
  var arcs = [];
  G.edges.forEach(function (e, i) { arcs.push([e[0], e[1], e[2], i]); if (!G.directed) arcs.push([e[1], e[0], e[2], i]); });
  var dist = Array(n).fill(INF), pred = Array(n).fill(null), frames = [];
  dist[src] = 0;
  function snap(msg, notes) { frames.push({ msg: msg, dist: dist.slice(), pred: pred.slice(), done: Array(n).fill(false), cur: null, ecls: {}, notes: notes || [] }); }
  snap('Start: distance 0 at ' + L(src) + ', ∞ elsewhere. Bellman–Ford makes V−1 = ' + (n - 1) + ' rounds; in each round it relaxes EVERY edge once.');
  for (var r = 1; r <= n - 1; r++) {
    var notes = [], changed = false;
    arcs.forEach(function (a) {
      if (dist[a[0]] < INF && dist[a[0]] + a[2] < dist[a[1]]) {
        notes.push(L(a[0]) + '→' + L(a[1]) + ' (' + a[2] + '): ' + dist[a[0]] + '+' + a[2] + ' = ' + (dist[a[0]] + a[2]) + ' < ' + dist[a[1]] + ' → improve');
        dist[a[1]] = dist[a[0]] + a[2]; pred[a[1]] = a[0]; changed = true;
      }
    });
    snap('Round ' + r + ' finished' + (changed ? '.' : ' with no change: nothing can change any more, so we may stop early.'), notes);
    if (!changed) break;
  }
  var neg = arcs.some(function (a) { return dist[a[0]] < INF && dist[a[0]] + a[2] < dist[a[1]]; });
  snap(neg ? 'One more round still improves something: there is a NEGATIVE CYCLE.' : 'One extra check round changes nothing: no negative cycle. Time O(V·E).');
  return frames;
}

/* ---------- Week 3: Floyd-Warshall ---------- */
function floydFrames(G) {
  var n = G.n, D = [], frames = [];
  for (var i = 0; i < n; i++) { D.push(Array(n).fill(INF)); D[i][i] = 0; }
  G.edges.forEach(function (e) { D[e[0]][e[1]] = e[2]; });
  function copy() { return D.map(function (r) { return r.slice(); }); }
  frames.push({ k: -1, D: copy(), changed: [], msg: 'Start: D[i][j] is the weight of the direct edge i→j, 0 on the diagonal, ∞ if there is no edge.' });
  for (var k = 0; k < n; k++) {
    var ch = [];
    for (i = 0; i < n; i++) for (var j = 0; j < n; j++) {
      if (D[i][k] < INF && D[k][j] < INF && D[i][k] + D[k][j] < D[i][j]) { D[i][j] = D[i][k] + D[k][j]; ch.push([i, j]); }
    }
    frames.push({ k: k, D: copy(), changed: ch, msg: 'Allow vertex ' + G.labels[k] + ' (number ' + (k + 1) + ') as an intermediate stop: D[i][j] = min(D[i][j], D[i][' + G.labels[k] + '] + D[' + G.labels[k] + '][j]). ' + (ch.length ? ch.length + ' cell(s) improved (orange).' : 'No cell improved.') });
  }
  frames.push({ k: n, D: copy(), changed: [], msg: 'Done: D now holds the shortest distance between every pair. Time Θ(V³) (three nested loops), memory Θ(V²).' });
  return frames;
}

/* ---------- Week 3: Kruskal and Prim ---------- */
function kruskalFrames(G) {
  var n = G.n, L = function (v) { return lab(G, v); }, par = []; for (var i = 0; i < n; i++) par.push(i);
  function find(x) { return par[x] === x ? x : (par[x] = find(par[x])); }
  var order = G.edges.map(function (e, i) { return i; }).sort(function (a, b) { return G.edges[a][2] - G.edges[b][2]; });
  var ecls = {}, frames = [], total = 0, taken = 0;
  function comps() { var g = {}; for (var v = 0; v < n; v++) { var r = find(v); (g[r] = g[r] || []).push(L(v)); } return Object.keys(g).map(function (k) { return '{' + g[k].join('') + '}'; }).join(' '); }
  function snap(msg, cur) { frames.push({ msg: msg, ecls: Object.assign({}, ecls), cur: cur, comps: comps(), total: total }); }
  snap('Sort all edges by weight: ' + order.map(function (i) { var e = G.edges[i]; return L(e[0]) + L(e[1]) + '(' + e[2] + ')'; }).join(', ') + '. Start with every vertex in its own component.', null);
  order.forEach(function (i) {
    var e = G.edges[i], a = find(e[0]), b = find(e[1]);
    if (taken === n - 1) { ecls[i] = 'skip'; return; }
    if (a !== b) { par[a] = b; ecls[i] = 'tree'; total += e[2]; taken++; snap('Edge ' + L(e[0]) + L(e[1]) + ' (' + e[2] + '): its ends are in different components → ACCEPT, merge them. Weight so far ' + total + '.', i); }
    else { ecls[i] = 'skip'; snap('Edge ' + L(e[0]) + L(e[1]) + ' (' + e[2] + '): both ends are already connected → REJECT (it would close a cycle).', i); }
  });
  snap('Done: ' + taken + ' = V−1 edges accepted, total weight ' + total + '. Time O(E log E) because of the sort.', null);
  return frames;
}
function primFrames(G, src) {
  var n = G.n, L = function (v) { return lab(G, v); }, adj = adjOf(G, false), inT = Array(n).fill(false), ecls = {}, frames = [], total = 0;
  inT[src] = true;
  function snap(msg, cur, cand) { frames.push({ msg: msg, ecls: Object.assign({}, ecls), inT: inT.slice(), cur: cur, cand: cand || [], total: total }); }
  function candidates() { var c = []; for (var v = 0; v < n; v++) if (inT[v]) adj[v].forEach(function (e) { if (!inT[e.to]) c.push(e); }); return c; }
  snap('Start the tree with just ' + L(src) + '. Repeatedly add the cheapest edge that leads from the tree to a vertex outside it.', null, candidates().map(function (e) { return e.i; }));
  for (var step = 1; step < n; step++) {
    var c = candidates(); c.sort(function (a, b) { return a.w - b.w; });
    var best = c[0], ed = G.edges[best.i];
    var from = inT[ed[0]] ? ed[0] : ed[1];
    inT[best.to] = true; ecls[best.i] = 'tree'; total += best.w;
    snap('Candidates: ' + c.map(function (e) { var x = G.edges[e.i]; return L(x[0]) + L(x[1]) + '(' + e.w + ')'; }).join(', ') + '. Cheapest is ' + L(from) + L(best.to) + ' (' + best.w + '): add ' + L(best.to) + '. Weight so far ' + total + '.', best.i, candidates().map(function (e) { return e.i; }));
  }
  snap('Done: total weight ' + total + '. Time O(E log V) with a heap, O(V²) with arrays.', null);
  return frames;
}

/* ---------- Week 3: BFS with level limit ---------- */
function bfsFrames(G, src, K) {
  var n = G.n, L = function (v) { return lab(G, v); }, adj = adjOf(G, G.directed);
  var color = Array(n).fill(0), level = Array(n).fill(null), q = [src], frames = [], ecls = {}, count = 0;
  color[src] = 1; level[src] = 0;
  function snap(msg, cur) { frames.push({ msg: msg, color: color.slice(), level: level.slice(), queue: q.slice(), ecls: Object.assign({}, ecls), cur: cur, count: count }); }
  snap('Start: put ' + L(src) + ' in the queue with level 0 and colour it GRAY (colour on entering the queue, so nobody is queued twice).', null);
  while (q.length) {
    var v = q.shift();
    if (level[v] === K) { color[v] = 2; snap('Take ' + L(v) + ' out: its level is ' + K + ' = k, so we do not expand it.', v); continue; }
    var found = [];
    adj[v].forEach(function (e) { if (color[e.to] === 0) { color[e.to] = 1; level[e.to] = level[v] + 1; q.push(e.to); ecls[e.i] = 'tree'; count++; found.push(L(e.to)); } });
    color[v] = 2;
    snap('Take ' + L(v) + ' out (level ' + level[v] + '). ' + (found.length ? 'New WHITE neighbours ' + found.join(', ') + ' get level ' + (level[v] + 1) + ' and join the queue.' : 'No WHITE neighbours.'), v);
  }
  snap('Queue empty. ' + count + ' vertices (not counting ' + L(src) + ') can be reached with at most ' + K + ' edges. Time O(V + E).', null);
  return frames;
}

/* ---------- Week 3: articulation points ---------- */
function articulationFrames(G, root) {
  var n = G.n, adj = adjOf(G, false), L = function (v) { return lab(G, v); };
  var num = Array(n).fill(null), low = Array(n).fill(null), ap = Array(n).fill(false), parent = Array(n).fill(-1), cnt = 0, frames = [], ecls = {};
  function snap(msg, cur) { frames.push({ msg: msg, num: num.slice(), low: low.slice(), ap: ap.slice(), ecls: Object.assign({}, ecls), cur: cur }); }
  snap('num[v] = order of discovery. low[v] = smallest num reachable from v\'s subtree by tree edges followed by AT MOST ONE back edge.', null);
  function dfs(v) {
    num[v] = low[v] = ++cnt;
    snap('Enter ' + L(v) + ': num = low = ' + num[v] + '.', v);
    var children = 0;
    adj[v].forEach(function (e) {
      var u = e.to;
      if (num[u] === null) {
        children++; parent[u] = v; ecls[e.i] = 'tree'; dfs(u);
        var old = low[v]; low[v] = Math.min(low[v], low[u]);
        var msg = 'Back at ' + L(v) + ' from child ' + L(u) + ': low[' + L(v) + '] = min(' + old + ', ' + low[u] + ') = ' + low[v] + '.';
        if (parent[v] !== -1 && low[u] >= num[v]) { ap[v] = true; msg += ' Test low[' + L(u) + '] = ' + low[u] + ' ≥ num[' + L(v) + '] = ' + num[v] + ' is TRUE → ' + L(v) + ' is an ARTICULATION POINT (that subtree cannot get around it).'; }
        else if (parent[v] !== -1) msg += ' Test low[' + L(u) + '] = ' + low[u] + ' ≥ num[' + L(v) + '] = ' + num[v] + ' is false.';
        snap(msg, v);
      } else if (u !== parent[v]) {
        if (num[u] < num[v]) { ecls[e.i] = 'back'; var o = low[v]; low[v] = Math.min(low[v], num[u]); snap('Back edge ' + L(v) + '–' + L(u) + ' to an earlier vertex: low[' + L(v) + '] = min(' + o + ', num[' + L(u) + '] = ' + num[u] + ') = ' + low[v] + '.', v); }
      }
    });
    if (parent[v] === -1) { if (children >= 2) { ap[v] = true; snap('Root ' + L(v) + ' has ' + children + ' children in the DFS tree (≥ 2) → ARTICULATION POINT.', v); } else snap('Root ' + L(v) + ' has only ' + children + ' child → not an articulation point.', v); }
  }
  dfs(root);
  var list = []; for (var v = 0; v < n; v++) if (ap[v]) list.push(L(v));
  snap('Done: articulation points = {' + list.join(', ') + '}. Time O(V + E).', null);
  return frames;
}

/* ---------- Week 4: bipartite matching with augmenting paths ---------- */
function matchingFrames(nL, nR, edges, startMatching) {
  var matchL = Array(nL).fill(-1), matchR = Array(nR).fill(-1), frames = [];
  (startMatching || []).forEach(function (p) { matchL[p[0]] = p[1]; matchR[p[1]] = p[0]; });
  var adj = []; for (var i = 0; i < nL; i++) adj.push([]);
  edges.forEach(function (e) { adj[e[0]].push(e[1]); });
  function snap(msg, path) { frames.push({ msg: msg, matchL: matchL.slice(), matchR: matchR.slice(), path: path || [] }); }
  function size() { return matchL.filter(function (x) { return x >= 0; }).length; }
  snap('Current matching has ' + size() + ' edge(s) (red). An augmenting path starts at an unmatched teacher, alternates between non-matching and matching edges, and ends at an unmatched course.');
  for (var u = 0; u < nL; u++) {
    if (matchL[u] >= 0) continue;
    var parR = Array(nR).fill(-1), seenR = Array(nR).fill(false), q = [u], endR = -1;
    while (q.length && endR < 0) {
      var x = q.shift();
      for (var k = 0; k < adj[x].length; k++) {
        var y = adj[x][k]; if (seenR[y]) continue;
        seenR[y] = true; parR[y] = x;
        if (matchR[y] === -1) { endR = y; break; }
        q.push(matchR[y]);
      }
    }
    if (endR < 0) { snap('Search from t' + (u + 1) + ': no augmenting path exists, so t' + (u + 1) + ' stays unmatched.'); continue; }
    var path = [], y2 = endR;
    while (true) { var x2 = parR[y2]; path.unshift([x2, y2]); if (x2 === u) break; y2 = matchL[x2]; }
    snap('Search from t' + (u + 1) + ' found an augmenting path (orange): ' + path.map(function (p) { return 't' + (p[0] + 1) + '–c' + (p[1] + 1); }).join(', ') + ' (plus the matched edges between them). Flip it: non-matching edges enter, matching edges leave.', path);
    // flip
    y2 = endR;
    while (true) { var x3 = parR[y2], nxt = matchL[x3]; matchL[x3] = y2; matchR[y2] = x3; if (x3 === u) break; y2 = nxt; }
    snap('After flipping the matching has ' + size() + ' edge(s).');
  }
  snap(size() === Math.min(nL, nR) ? 'Perfect matching: every vertex on the smaller side is matched. No augmenting path can exist any more.' : 'No unmatched teacher has an augmenting path: this matching is maximum (size ' + size() + ').');
  return frames;
}

/* ---------- Week 4: maximum flow, Edmonds-Karp ---------- */
function flowFrames(G, s, t) {
  var n = G.n, m = G.edges.length, L = function (v) { return lab(G, v); }, flow = Array(m).fill(0), frames = [], total = 0, rounds = 0;
  function snap(msg, path, extra) { frames.push(Object.assign({ msg: msg, flow: flow.slice(), path: path || [], total: total }, extra || {})); }
  snap('Start: all flows are 0. Repeat: find the path with the FEWEST edges from s to t in the residual graph (BFS), push the bottleneck amount along it.');
  for (;;) {
    var par = Array(n).fill(null), seen = Array(n).fill(false), q = [s]; seen[s] = true;
    while (q.length && !seen[t]) {
      var v = q.shift();
      G.edges.forEach(function (e, i) {
        if (e[0] === v && !seen[e[1]] && e[2] - flow[i] > 0) { seen[e[1]] = true; par[e[1]] = { i: i, dir: 1, from: v }; q.push(e[1]); }
        if (e[1] === v && !seen[e[0]] && flow[i] > 0) { seen[e[0]] = true; par[e[0]] = { i: i, dir: -1, from: v }; q.push(e[0]); }
      });
    }
    if (!seen[t]) {
      var S = []; for (var v2 = 0; v2 < n; v2++) if (seen[v2]) S.push(v2);
      var cut = []; var capc = 0;
      G.edges.forEach(function (e, i) { if (seen[e[0]] && !seen[e[1]]) { cut.push(i); capc += e[2]; } });
      snap('BFS cannot reach ' + L(t) + ' any more. Maximum flow = ' + total + '. Vertices still reachable from s: {' + S.map(L).join(', ') + '}. The edges leaving this set (red) form a minimum cut of capacity ' + capc + ' = the flow.', [], { cut: cut, S: S, done: true });
      break;
    }
    var path = [], b = INF, v3 = t;
    while (v3 !== s) { var p = par[v3]; path.unshift(p); var res = p.dir === 1 ? G.edges[p.i][2] - flow[p.i] : flow[p.i]; b = Math.min(b, res); v3 = p.from; }
    path.forEach(function (p) { flow[p.i] += p.dir * b; });
    total += b; rounds++;
    var desc = []; path.forEach(function (p, idx) { desc.push((idx === 0 ? L(p.from) : '') + (p.dir === 1 ? '→' : '⇠') + L(p.dir === 1 ? G.edges[p.i][1] : G.edges[p.i][0])); });
    snap('Round ' + rounds + ': shortest path ' + path.reduce(function (acc, p, idx) { return acc + (idx === 0 ? L(p.from) : '') + (p.dir === 1 ? ' → ' : ' ⇠(undo) ') + L(p.dir === 1 ? G.edges[p.i][1] : G.edges[p.i][0]); }, '') + ', bottleneck ' + b + '. Total flow ' + total + '.', path);
  }
  return frames;
}

/* ---------- Week 4: coin change DP ---------- */
function coinFrames(coins, S) {
  var c = [0], pick = [null], frames = [];
  frames.push({ s: 0, c: c.slice(), pick: pick.slice(), msg: 'c(0) = 0: paying 0 needs no coins.' });
  for (var s = 1; s <= S; s++) {
    var best = INF, bv = null, parts = [];
    coins.forEach(function (v) { if (v <= s) { var val = c[s - v] + 1; parts.push('c(' + (s - v) + ')+1 = ' + (c[s - v] >= INF ? '∞' : val)); if (c[s - v] < INF && val < best) { best = val; bv = v; } } });
    c[s] = best; pick[s] = bv;
    frames.push({ s: s, c: c.slice(), pick: pick.slice(), msg: 'c(' + s + ') = 1 + min over coins v ≤ ' + s + ' of c(' + s + ' − v) = min(' + parts.join(', ') + ') = ' + (best >= INF ? '∞ (cannot be paid)' : best) + (bv ? ', last coin ' + bv : '') + '.' });
  }
  var g = 0, rest = S, gl = [];
  var cs = coins.slice().sort(function (a, b) { return b - a; });
  cs.forEach(function (v) { while (rest >= v) { rest -= v; g++; gl.push(v); } });
  return { frames: frames, greedy: rest === 0 ? { count: g, coins: gl } : null };
}

/* ---------- Week 5: KMP ---------- */
function prefixFn(P) {
  var f = [0], k = 0;
  for (var i = 1; i < P.length; i++) { while (k > 0 && P[i] !== P[k]) k = f[k - 1]; if (P[i] === P[k]) k++; f.push(k); }
  return f;
}
function kmpFrames(P, T) {
  var f = prefixFn(P), m = P.length, k = 0, frames = [], found = [];
  frames.push({ i: -1, k: 0, found: [], msg: 'k counts how many pattern characters are currently matched. The text pointer i only moves forward.', f: f });
  for (var i = 0; i < T.length; i++) {
    var parts = [];
    while (k > 0 && T[i] !== P[k]) { parts.push('P[' + k + '] = ' + P[k] + ' ≠ ' + T[i] + ' → fall back k = f[' + (k - 1) + '] = ' + f[k - 1]); k = f[k - 1]; }
    if (T[i] === P[k]) { parts.push('P[' + k + '] = ' + P[k] + ' = ' + T[i] + ' → k = ' + (k + 1)); k++; }
    else parts.push('P[0] = ' + P[0] + ' ≠ ' + T[i] + ' → k stays 0');
    var hit = false;
    if (k === m) { found.push(i - m + 1); hit = true; parts.push('FULL MATCH at position ' + (i - m + 1) + '; continue with k = f[' + (m - 1) + '] = ' + f[m - 1]); }
    frames.push({ i: i, k: k, hit: hit, found: found.slice(), msg: 'Read T[' + i + '] = ' + T[i] + '. ' + parts.join('; ') + '.', f: f });
    if (hit) k = f[m - 1];
  }
  frames.push({ i: T.length, k: k, found: found.slice(), msg: found.length ? 'Done: pattern found at position(s) ' + found.join(', ') + ' (0-based). Time O(n + m).' : 'Done: pattern not found. Time O(n + m).', f: f, end: true });
  return frames;
}

/* ---------- Week 5: suffix array ---------- */
function suffixArray(T) {
  var idx = []; for (var i = 0; i < T.length; i++) idx.push(i);
  idx.sort(function (a, b) { var x = T.slice(a), y = T.slice(b); return x < y ? -1 : x > y ? 1 : 0; });
  return idx;
}
function saSearchFrames(T, P) {
  var sa = suffixArray(T), n = sa.length, m = P.length, frames = [];
  function bound(strict, name) {
    var lo = 0, hi = n;
    while (lo < hi) {
      var mid = (lo + hi) >> 1, s = T.substr(sa[mid], m), go = strict ? (s <= P) : (s < P);
      frames.push({ lo: lo, hi: hi, mid: mid, msg: name + ': look at rank ' + mid + ', suffix "' + T.slice(sa[mid]) + '". Its first ' + m + ' characters are "' + s + '" which is ' + (s < P ? 'smaller than' : s === P ? 'equal to' : 'larger than') + ' "' + P + '" → ' + (go ? 'search the upper part (lo = ' + (mid + 1) + ')' : 'search the lower part (hi = ' + mid + ')') });
      if (go) lo = mid + 1; else hi = mid;
    }
    return lo;
  }
  frames.push({ lo: 0, hi: n, mid: -1, msg: 'Two binary searches: the first finds the first suffix that starts with ≥ "' + P + '", the second the first suffix that starts with > "' + P + '". Everything between them starts with the pattern.' });
  var a = bound(false, 'Lower bound'), b = bound(true, 'Upper bound');
  frames.push({ lo: a, hi: b, mid: -1, block: [a, b], msg: b > a ? 'Block = ranks ' + a + '..' + (b - 1) + ': the pattern occurs ' + (b - a) + ' time(s), at positions ' + sa.slice(a, b).join(', ') + '. Cost O(m log n).' : 'Empty block: the pattern does not occur.' });
  return { sa: sa, frames: frames };
}

/* ---------- Week 5: edit distance ---------- */
function editFrames(A, B) {
  var n = A.length, m = B.length, D = [], frames = [];
  for (var i = 0; i <= n; i++) { D.push(Array(m + 1).fill(null)); }
  for (i = 0; i <= n; i++) D[i][0] = i;
  for (var j = 0; j <= m; j++) D[0][j] = j;
  function copy() { return D.map(function (r) { return r.slice(); }); }
  frames.push({ D: copy(), cur: null, msg: 'First row and column: turning a prefix into the empty word needs as many deletions (or insertions) as it has characters.' });
  for (i = 1; i <= n; i++) for (j = 1; j <= m; j++) {
    var del = D[i - 1][j] + 1, ins = D[i][j - 1] + 1, same = A[i - 1] === B[j - 1], sub = D[i - 1][j - 1] + (same ? 0 : 1);
    D[i][j] = Math.min(del, ins, sub);
    frames.push({ D: copy(), cur: [i, j], msg: 'D[' + i + '][' + j + '] for "' + A[i - 1] + '" vs "' + B[j - 1] + '": delete = ' + del + ', insert = ' + ins + ', ' + (same ? 'keep (equal chars) = ' : 'replace = ') + sub + ' → minimum ' + D[i][j] + '.' });
  }
  // traceback
  var path = [[n, m]], ops = [], a = n, b = m;
  while (a > 0 || b > 0) {
    if (a > 0 && b > 0 && D[a][b] === D[a - 1][b - 1] + (A[a - 1] === B[b - 1] ? 0 : 1)) { ops.unshift(A[a - 1] === B[b - 1] ? 'keep ' + A[a - 1] : 'replace ' + A[a - 1] + ' by ' + B[b - 1]); a--; b--; }
    else if (a > 0 && D[a][b] === D[a - 1][b] + 1) { ops.unshift('delete ' + A[a - 1]); a--; }
    else { ops.unshift('insert ' + B[b - 1]); b--; }
    path.push([a, b]);
  }
  frames.push({ D: copy(), cur: null, path: path, msg: 'Edit distance = ' + D[n][m] + '. One cheapest route (bold): ' + ops.join(', ') + '. Time and space O(n·m).' });
  return { frames: frames, dist: D[n][m], D: D };
}

/* ---------- Week 5: Aho-Corasick ---------- */
function ahoBuild(patterns) {
  var nodes = [{ ch: {}, fail: 0, out: [], str: '' }];
  patterns.forEach(function (p) {
    var s = 0;
    for (var i = 0; i < p.length; i++) {
      var c = p[i];
      if (!(c in nodes[s].ch)) { nodes.push({ ch: {}, fail: 0, out: [], str: nodes[s].str + c }); nodes[s].ch[c] = nodes.length - 1; }
      s = nodes[s].ch[c];
    }
    nodes[s].out.push(p);
  });
  var q = [];
  Object.keys(nodes[0].ch).forEach(function (c) { q.push(nodes[0].ch[c]); });
  while (q.length) {
    var r = q.shift();
    Object.keys(nodes[r].ch).forEach(function (c) {
      var u = nodes[r].ch[c], f = nodes[r].fail;
      while (f && !(c in nodes[f].ch)) f = nodes[f].fail;
      nodes[u].fail = (c in nodes[f].ch && nodes[f].ch[c] !== u) ? nodes[f].ch[c] : 0;
      nodes[u].out = nodes[u].out.concat(nodes[nodes[u].fail].out);
      q.push(u);
    });
  }
  return nodes;
}
function ahoFrames(patterns, T) {
  var nodes = ahoBuild(patterns), s = 0, frames = [], found = [];
  frames.push({ i: -1, state: 0, found: [], msg: 'Start in the root (state 0). For each text character follow the goto edge; if there is none, follow failure links until one exists (or the root is reached).' });
  for (var i = 0; i < T.length; i++) {
    var c = T[i], steps = [];
    while (s && !(c in nodes[s].ch)) { steps.push('no edge "' + c + '" from "' + (nodes[s].str || 'root') + '" → fail to "' + (nodes[nodes[s].fail].str || 'root') + '"'); s = nodes[s].fail; }
    if (c in nodes[s].ch) s = nodes[s].ch[c]; else s = 0;
    steps.push('go to "' + (nodes[s].str || 'root') + '" (state ' + s + ')');
    var outs = nodes[s].out;
    outs.forEach(function (p) { found.push([i - p.length + 1, p]); });
    frames.push({ i: i, state: s, found: found.slice(), msg: 'Read T[' + i + '] = ' + c + ': ' + steps.join('; ') + '.' + (outs.length ? ' OUTPUT: ' + outs.map(function (p) { return '"' + p + '" at ' + (i - p.length + 1); }).join(', ') + '.' : '') });
  }
  frames.push({ i: T.length, state: s, found: found.slice(), end: true, msg: 'Done in one pass over the text: ' + found.length + ' occurrence(s). Time O(n + total pattern length + number of matches).' });
  return { nodes: nodes, frames: frames };
}

/* ---------- Week 6: B-tree (exam rule: split as soon as a node has 2t-1 keys) ---------- */
function btClone(x) { return { keys: x.keys.slice(), ch: x.ch.map(btClone), mark: x.mark }; }
function btSearch(root, k) {
  var x = root, visited = [];
  for (;;) {
    visited.push(x);
    var i = 0; while (i < x.keys.length && k > x.keys[i]) i++;
    if (i < x.keys.length && x.keys[i] === k) return { found: true, nodes: visited };
    if (!x.ch.length) return { found: false, nodes: visited };
    x = x.ch[i];
  }
}
function btFrames(t, keys) {
  var root = { keys: [], ch: [] }, frames = [];
  function snap(msg) { frames.push({ tree: btClone(root), msg: msg }); }
  snap('Empty tree. Rule: a node is split as soon as it holds 2t−1 = ' + (2 * t - 1) + ' keys; its middle key moves up into the parent.');
  keys.forEach(function (k) {
    var path = [], x = root;
    while (x.ch.length) { var i = 0; while (i < x.keys.length && k > x.keys[i]) i++; path.push([x, i]); x = x.ch[i]; }
    if (x.keys.indexOf(k) >= 0) { snap('Key ' + k + ' is already in the tree: skip.'); return; }
    var p = 0; while (p < x.keys.length && x.keys[p] < k) p++;
    x.keys.splice(p, 0, k);
    var over = x.keys.length >= 2 * t - 1;
    x.mark = over ? 'over' : 'new';
    snap('Insert ' + k + ' into the leaf at its sorted place.' + (over ? ' The leaf now has ' + x.keys.length + ' = 2t−1 keys: it must split.' : ' The leaf has room, nothing else to do.'));
    x.mark = undefined;
    var node = x;
    while (node.keys.length >= 2 * t - 1) {
      var mid = node.keys.length >> 1, up = node.keys[mid];
      var left = { keys: node.keys.slice(0, mid), ch: node.ch.slice(0, mid + 1) }, right = { keys: node.keys.slice(mid + 1), ch: node.ch.slice(mid + 1) };
      var msg = 'Split [' + node.keys.join(' ') + ']: middle key ' + up + ' moves up, leaving [' + left.keys.join(' ') + '] and [' + right.keys.join(' ') + '].';
      if (!path.length) { root = { keys: [up], ch: [left, right], mark: 'new' }; msg += ' It was the root, so a NEW ROOT is created and the tree grows one level taller.'; snap(msg); root.mark = undefined; break; }
      var pr = path.pop(), par = pr[0], idx = pr[1];
      par.keys.splice(idx, 0, up); par.ch.splice(idx, 1, left, right);
      par.mark = par.keys.length >= 2 * t - 1 ? 'over' : 'new';
      msg += par.keys.length >= 2 * t - 1 ? ' The parent now has ' + par.keys.length + ' keys, so it must split too.' : ' The parent has room.';
      snap(msg); par.mark = undefined; node = par;
    }
  });
  return { frames: frames, root: root };
}

/* ---------- Week 1: loop templates ---------- */
var LOOPS = [
  { id: 'l1', name: 'Single loop', code: 'for (int i = 0; i < n; i++)\n{\n    count++;\n}', run: function (n) { var c = 0; for (var i = 0; i < n; i++) c++; return c; }, cls: 'Θ(n)', why: 'The body runs once per value of i, so exactly n times.' },
  { id: 'l2', name: 'Two nested loops, both to n', code: 'for (int i = 0; i < n; i++)\n{\n    for (int j = 0; j < n; j++)\n    {\n        count++;\n    }\n}', run: function (n) { var c = 0; for (var i = 0; i < n; i++) for (var j = 0; j < n; j++) c++; return c; }, cls: 'Θ(n²)', why: 'The inner loop always runs n times and the loops are independent, so we MULTIPLY: n · n.' },
  { id: 'l3', name: 'Inner loop depends on i (j ≤ i)', code: 'for (int i = 1; i <= n; i++)\n{\n    for (int j = 1; j <= i; j++)\n    {\n        count++;\n    }\n}', run: function (n) { var c = 0; for (var i = 1; i <= n; i++) for (var j = 1; j <= i; j++) c++; return c; }, cls: 'Θ(n²)', why: 'The inner length grows with i, so we ADD: 1 + 2 + … + n = n(n+1)/2. The factor ½ is a constant.' },
  { id: 'l4', name: 'Outer loop doubles', code: 'for (int i = 1; i <= n; i = i * 2)\n{\n    count++;\n}', run: function (n) { var c = 0; for (var i = 1; i <= n; i = i * 2) c++; return c; }, cls: 'Θ(log n)', why: 'i takes the values 1, 2, 4, 8, … so the loop runs about log₂ n times.' },
  { id: 'l5', name: 'Doubling outer, linear inner to n', code: 'for (int i = 1; i <= n; i = i * 2)\n{\n    for (int j = 0; j < n; j++)\n    {\n        count++;\n    }\n}', run: function (n) { var c = 0; for (var i = 1; i <= n; i = i * 2) for (var j = 0; j < n; j++) c++; return c; }, cls: 'Θ(n log n)', why: 'log₂ n outer rounds, each costing n: independent loops multiply.' },
  { id: 'l6', name: 'Doubling outer, inner runs i times', code: 'for (int i = 1; i <= n; i = i * 2)\n{\n    for (int j = 1; j <= i; j++)\n    {\n        count++;\n    }\n}', run: function (n) { var c = 0; for (var i = 1; i <= n; i = i * 2) for (var j = 1; j <= i; j++) c++; return c; }, cls: 'Θ(n)', why: 'The inner lengths are 1, 2, 4, …, n: a geometric series that adds up to about 2n. Not n log n!' },
  { id: 'l7', name: 'Linear outer, doubling inner', code: 'for (int i = 0; i < n; i++)\n{\n    for (int j = 1; j < n; j = j * 2)\n    {\n        count++;\n    }\n}', run: function (n) { var c = 0; for (var i = 0; i < n; i++) for (var j = 1; j < n; j = j * 2) c++; return c; }, cls: 'Θ(n log n)', why: 'n outer rounds, each with log₂ n inner steps.' },
  { id: 'l8', name: 'Three nested loops', code: 'for (int i = 0; i < n; i++)\n{\n    for (int j = 0; j < n; j++)\n    {\n        for (int k = 0; k < n; k++)\n        {\n            count++;\n        }\n    }\n}', run: function (n) { var c = 0; for (var i = 0; i < n; i++) for (var j = 0; j < n; j++) for (var k = 0; k < n; k++) c++; return c; }, cls: 'Θ(n³)', why: 'Three independent loops of length n multiply to n³.' }
];

/* ---------- Week 2: recursion tree numbers ---------- */
function recTree(a, b, c, k) {
  // T(n) = a T(n/b) + n^c, n = b^k, T(1) = 1
  var n = Math.pow(b, k), levels = [];
  for (var i = 0; i < k; i++) { var calls = Math.pow(a, i), size = n / Math.pow(b, i); levels.push({ i: i, calls: calls, size: size, work: Math.pow(size, c), sum: calls * Math.pow(size, c) }); }
  levels.push({ i: k, calls: Math.pow(a, k), size: 1, work: 1, sum: Math.pow(a, k) });
  var total = levels.reduce(function (s, l) { return s + l.sum; }, 0);
  var crit = Math.log(a) / Math.log(b), regime, theta;
  var eps = 1e-9;
  if (Math.abs(crit - c) < eps) { regime = 'equal'; theta = 'Θ(' + (c === 0 ? '' : polyStr(c) + ' · ') + 'log n)'; }
  else if (crit > c) { regime = 'grow'; theta = 'Θ(' + polyStr(crit) + ')'; }
  else { regime = 'shrink'; theta = 'Θ(' + polyStr(c) + ')'; }
  return { n: n, levels: levels, total: total, crit: crit, regime: regime, theta: theta };
}
function polyStr(e) { return e === 0 ? '1' : (Math.abs(e - 1) < 1e-9 ? 'n' : 'n<sup>' + fmtExp(e) + '</sup>'); }
function fmtExp(x) { return (Math.abs(x - Math.round(x)) < 1e-9) ? String(Math.round(x)) : x.toFixed(3).replace(/0+$/, ''); }
function recSubtract(a, n) {
  var levels = [];
  for (var i = 0; i < n; i++) levels.push({ i: i, calls: Math.pow(a, i), size: n - i, sum: Math.pow(a, i) });
  var total = levels.reduce(function (s, l) { return s + l.sum; }, 0);
  return { levels: levels, total: total };
}

if (typeof module !== 'undefined') module.exports = { GRAPHS: GRAPHS, dfsFrames: dfsFrames, sccFrames: sccFrames, dijkstraFrames: dijkstraFrames, bellmanFordFrames: bellmanFordFrames, floydFrames: floydFrames, kruskalFrames: kruskalFrames, primFrames: primFrames, bfsFrames: bfsFrames, articulationFrames: articulationFrames, matchingFrames: matchingFrames, flowFrames: flowFrames, coinFrames: coinFrames, prefixFn: prefixFn, kmpFrames: kmpFrames, suffixArray: suffixArray, saSearchFrames: saSearchFrames, editFrames: editFrames, ahoBuild: ahoBuild, ahoFrames: ahoFrames, btFrames: btFrames, btSearch: btSearch, LOOPS: LOOPS, recTree: recTree, recSubtract: recSubtract };
