/* ===== 3.1 Dijkstra ===== */
FIGS.f31 = { cap: 'Dijkstra\'s two ideas. Left: relaxing one edge. If the best known way to u costs 3 and the edge u–v costs 4, then v can be reached for 7; since that beats the old value 9, dist[v] and the predecessor are updated. Right: the vertices fall into three zones. Settled vertices have final distances. The priority queue holds the frontier with tentative distances. Everything else is still ∞. The algorithm always settles the frontier vertex with the smallest tentative value, which is safe because no edge weight is negative.', draw: function () {
  var b = '', u = [70, 70], v = [280, 70];
  b += E(u, v, 'h', 'H') + T(175, 56, 'w = 4', 'b hh', 'm') + N(u[0], u[1], 'u', 'ok') + N(v[0], v[1], 'v');
  b += T(70, 36, 'dist[u] = 3', 's', 'm') + T(280, 36, 'dist[v] = 9', 's', 'm');
  b += T(20, 130, '3 + 4 = 7  <  9', 'b gg') + T(20, 150, '⇒ dist[v] := 7,  pred[v] := u', 'b') + T(20, 172, 'If 3 + 4 were ≥ 9, nothing would change.', 's') + T(20, 190, 'Relaxing = "try to improve v by going through u".', 's');
  b += '<ellipse cx="560" cy="112" rx="150" ry="90" class="bx" style="fill:none;stroke-dasharray:3 4"/><ellipse cx="560" cy="112" rx="105" ry="62" class="bx h" style="stroke-dasharray:6 4;fill:rgba(255,155,84,.08)"/><ellipse cx="560" cy="112" rx="55" ry="34" class="bx a" style="fill:rgba(92,196,226,.15)"/>';
  b += E([535, 100], [585, 100], 'f') + E([585, 100], [630, 112], 'f') + E([535, 100], [560, 160], 'f') + E([585, 100], [560, 160], 'f');
  b += N(535, 100, 's', 'ok', 13) + N(585, 100, 'a', 'ok', 13) + N(560, 160, 'b', 'hl', 13) + N(630, 112, 'c', 'hl', 13) + N(440, 90, 'd', '', 13) + N(625, 178, 'e', '', 13);
  b += T(560, 130, 'settled', 's', 'm') + T(560, 190, 'b: 5', 's hh', 'm') + T(630, 90, 'c: 7', 's hh', 'm') + T(440, 112, '∞', 's', 'm') + T(625, 202, '∞', 's', 'm');
  b += T(560, 14, 'unreached (dist = ∞)', 's', 'm') + T(560, 69, 'frontier = priority queue', 's hh', 'm');
  b += T(400, 222, 'Next: remove the smallest tentative value (b = 5);', 's') + T(400, 238, 'b becomes settled, then relax the edges leaving b.', 's');
  return SVG(720, 250, b, 'Dijkstra relaxation and zones');
} };

/* ===== 3.2 Floyd ===== */
FIGS.f32 = { cap: 'Floyd–Warshall works on a V × V table of distances. In round k we ask, for every pair (i, j): is it shorter to go from i to k and then from k to j than the best way found so far? Left: the comparison for one pair. Right: the table in round k = 3; only row k, column k and the cell (i, j) are needed to update that cell. Three nested loops over k, i, j give Θ(V³), and the table is exactly an adjacency matrix.', draw: function () {
  var b = '', i = [50, 60], k = [190, 150], j = [330, 60];
  b += E(i, j, 'r', 'R') + T(190, 44, 'D[i][j] = 9 (best so far)', 's rr', 'm') + E(i, k, 'g', 'G') + E(k, j, 'g', 'G') + T(95, 118, 'D[i][k] = 3', 's gg', 'm') + T(285, 118, 'D[k][j] = 4', 's gg', 'm');
  b += N(i[0], i[1], 'i') + N(k[0], k[1], 'k', 'hl') + N(j[0], j[1], 'j');
  b += T(20, 200, 'D[i][j] = min( D[i][j],  D[i][k] + D[k][j] )', 'b m') + T(20, 220, '            = min( 9, 3 + 4 ) = 7', 'm gg') + T(20, 242, 'after round k, D[i][j] is the best path whose', 's') + T(20, 258, 'intermediate vertices are among 1 … k.', 's');
  var x0 = 450, y0 = 50, c = 40, ki = 2, ii = 0, jj = 4;
  b += T(x0 + 100, 24, 'distance table, round k = 3', 'b', 'm');
  for (var r = 0; r < 5; r++) { b += T(x0 - 8, y0 + r * c + 25, String(r + 1), 's b', 'e') + T(x0 + r * c + 20, y0 - 6, String(r + 1), 's b', 'm'); for (var q = 0; q < 5; q++) { var cls = (r === ii && q === jj) ? 'h' : (r === ki || q === ki) ? 'a' : ''; b += R(x0 + q * c, y0 + r * c, c - 2, c - 2, cls, 3); } }
  b += T(x0 + jj * c + 19, y0 + ii * c + 24, 'i,j', 's b m', 'm') + T(x0 + ki * c + 19, y0 + ii * c + 24, 'i,k', 's m', 'm') + T(x0 + jj * c + 19, y0 + ki * c + 24, 'k,j', 's m', 'm');
  b += T(x0, y0 + 5 * c + 22, 'blue: row k and column k (read)', 's aa') + T(x0, y0 + 5 * c + 40, 'orange: cell (i, j) (updated)', 's hh');
  return SVG(720, 296, b, 'Floyd Warshall pair update');
} };

/* ===== 3.3 MST cut ===== */
FIGS.f33 = { cap: 'Why greedy spanning-tree algorithms are correct (the cut property). Split the vertices into any two groups S and V − S. Of all edges that cross between the groups, the cheapest one (green, weight 4) belongs to some minimum spanning tree. Kruskal uses this by always taking the globally cheapest edge that joins two different components. Prim uses it by letting S be the tree built so far and always adding the cheapest edge that leaves it.', draw: function () {
  var b = '', a = [80, 80], bb = [170, 70], c = [130, 160], d = [380, 70], e = [450, 150], f = [510, 80];
  b += '<ellipse cx="130" cy="115" rx="105" ry="85" class="bx a" style="fill:rgba(92,196,226,.08)"/><ellipse cx="450" cy="112" rx="105" ry="85" class="bx h" style="fill:rgba(255,155,84,.07)"/>';
  b += T(130, 20, 'group S', 'b aa', 'm') + T(450, 20, 'group V − S', 'b hh', 'm');
  b += E(a, bb, 'f') + E(a, c, 'f') + E(bb, c, 'f') + E(d, e, 'f') + E(e, f, 'f') + E(d, f, 'f');
  b += T(125, 66, '2', 's', 'm') + T(94, 126, '5', 's', 'm') + T(160, 120, '3', 's', 'm') + T(432, 106, '6', 's', 'm') + T(490, 120, '2', 's', 'm') + T(446, 66, '8', 's', 'm');
  b += E(bb, d, 'r') + E(c, e, 'g') + E(c, d, 'r');
  b += T(275, 60, '7', 'b rr', 'm') + T(285, 142, '4', 'b gg', 'm') + T(250, 105, '9', 'b rr', 'm');
  b += N(a[0], a[1], 'a') + N(bb[0], bb[1], 'b') + N(c[0], c[1], 'c') + N(d[0], d[1], 'd') + N(e[0], e[1], 'e') + N(f[0], f[1], 'f');
  b += T(580, 60, 'crossing edges:', 'b') + T(580, 82, 'b–d  7', 's rr') + T(580, 100, 'c–d  9', 's rr') + T(580, 118, 'c–e  4  ← cheapest', 'b gg');
  b += T(20, 228, 'Kruskal: sort all edges; take an edge if its ends are in different components (union-find); stop at V − 1 edges.  O(E log V)', 's') + T(20, 246, 'Prim: grow one tree from a start vertex; always add the cheapest edge from the tree to an outside vertex.  O(E log V)', 's') + T(20, 264, 'Cycle rule: the most expensive edge on any cycle is never needed.', 's');
  return SVG(720, 276, b, 'MST cut property');
} };

/* ===== 3.4 BFS ===== */
FIGS.f34 = { cap: 'Breadth-first search explores in layers. Level 0 is the start, level 1 holds everything one edge away, level 2 everything two edges away, and so on. The queue naturally hands out vertices in level order, so the first time a vertex is reached is along a path with the fewest edges (green tree edges). Grey edges join vertices that were already seen. Colour a vertex when it enters the queue, not when it leaves, otherwise it could be queued twice.', draw: function () {
  var b = '', cx = [80, 230, 380, 530], s = [80, 110], a = [230, 60], bb = [230, 110], c = [230, 160], d = [380, 60], e = [380, 135], f = [530, 60], g = [530, 135];
  ['level 0', 'level 1', 'level 2', 'level 3'].forEach(function (t, i) { b += R(cx[i] - 50, 14, 100, 24, i === 0 ? 'a' : '', 12) + T(cx[i], 31, t, 'b s', 'm'); });
  b += E(s, a, 'g') + E(s, bb, 'g') + E(s, c, 'g') + E(a, d, 'g') + E(c, e, 'g') + E(d, f, 'g') + E(e, g, 'g') + E(bb, d, 'f') + E(bb, e, 'f') + E(a, bb, 'f d');
  b += N(s[0], s[1], 's', 'ok') + N(a[0], a[1], 'a') + N(bb[0], bb[1], 'b') + N(c[0], c[1], 'c') + N(d[0], d[1], 'd') + N(e[0], e[1], 'e') + N(f[0], f[1], 'f') + N(g[0], g[1], 'g');
  b += T(600, 100, 'green = tree edge:', 's gg') + T(600, 116, 'edge used to discover', 's') + T(600, 132, 'a vertex first', 's');
  b += T(20, 200, 'queue over time (front on the left):', 'b');
  var q = [['s', 0], ['a', 1], ['b', 1], ['c', 1], ['d', 2], ['e', 2], ['f', 3], ['g', 3]];
  q.forEach(function (x, i) { b += R(20 + i * 52, 210, 48, 28, x[1] === 0 ? 'a' : x[1] === 1 ? '' : x[1] === 2 ? 'g' : 'h', 4) + T(44 + i * 52, 229, x[0], 'b', 'm') + T(44 + i * 52, 254, 'L' + x[1], 's', 'm'); });
  b += T(450, 229, 'levels never decrease along the queue', 's');
  return SVG(720, 266, b, 'BFS levels');
} };

/* ===== 3.5 Articulation ===== */
FIGS.f35 = { cap: 'The articulation-point test on a DFS tree. num is the order in which DFS enters a vertex; low[w] is the smallest num reachable from the subtree of w by going down the tree and then using at most one back edge. Left: the only back edge of w\'s subtree ends at u itself, so low[w] = 2 ≥ num[u] = 2. The subtree cannot reach anything above u, so removing u cuts it off: u is an articulation point. Right: a back edge jumps above u to r, so low[w] = 1 < num[u] = 2 and u is not an articulation point. The root is one only if it has at least two DFS children.', draw: function () {
  var b = '';
  [0, 360].forEach(function (o, p) {
    var r = [100 + o, 36], u = [100 + o, 92], w = [100 + o, 148], x = [100 + o, 204];
    b += E(r, u, 'g') + E(u, w, 'g') + E(w, x, 'g');
    if (p === 0) b += PA('M ' + (x[0] + 16) + ' 198 Q ' + (x[0] + 110) + ' 148 ' + (u[0] + 15) + ' 100', 'r', 'R'); else b += PA('M ' + (x[0] + 16) + ' 198 Q ' + (x[0] + 150) + ' 120 ' + (r[0] + 15) + ' 42', 'g', 'G');
    b += N(r[0], r[1], 'r') + N(u[0], u[1], 'u', p === 0 ? 'hl' : '') + N(w[0], w[1], 'w') + N(x[0], x[1], 'x');
    ['num = 1', 'num = 2', 'num = 3', 'num = 4'].forEach(function (t, i) { b += T(r[0] - 34, [41, 97, 153, 209][i], t, 's', 'e'); });
    b += T(o + 240, 130, p === 0 ? 'back edge x → u' : 'back edge x → r', 'b ' + (p === 0 ? 'rr' : 'gg'));
    b += T(o + 20, 244, p === 0 ? 'low[w] = 2  ≥  num[u] = 2' : 'low[w] = 1  <  num[u] = 2', 'b m ' + (p === 0 ? 'rr' : 'gg'));
    b += T(o + 20, 262, p === 0 ? 'cut off when u is removed ⇒ u IS an articulation point' : 'w\'s subtree still reaches r ⇒ u is NOT an articulation point', 's');
  });
  return SVG(720, 276, b, 'Articulation point test');
} };

/* ===== 4.1 Matching ===== */
FIGS.f41 = { cap: 'Bipartite matching by augmenting paths. A matching is a set of edges with no shared vertex (green). Left: x3 and y3 are free. The path x3 – y1 – x1 – y3 alternates between a non-matching edge (orange) and a matching edge (green) and starts and ends at free vertices. Flip it: the orange edges join the matching, the green one leaves it. The matching grows by exactly one edge, as shown on the right. When no augmenting path exists, the matching is maximum.', draw: function () {
  var b = '', X = function (o, i) { return [60 + o, 60 + i * 60]; }, Y = function (o, i) { return [220 + o, 60 + i * 60]; };
  [0, 400].forEach(function (o, p) {
    b += T(o + 140, 20, p === 0 ? 'before: matching size 2' : 'after the flip: matching size 3', 'b', 'm');
    var x1 = X(o, 0), x2 = X(o, 1), x3 = X(o, 2), y1 = Y(o, 0), y2 = Y(o, 1), y3 = Y(o, 2);
    b += E(x3, y2, 'f');
    if (p === 0) b += E(x1, y1, 'g') + E(x2, y2, 'g') + E(x3, y1, 'h d') + E(x1, y3, 'h d'); else b += E(x1, y3, 'g') + E(x3, y1, 'g') + E(x2, y2, 'g') + E(x1, y1, 'f');
    ['x1', 'x2', 'x3'].forEach(function (t, i) { b += N(X(o, i)[0], X(o, i)[1], t, p === 0 && i === 2 ? 'hl' : ''); });
    ['y1', 'y2', 'y3'].forEach(function (t, i) { b += N(Y(o, i)[0], Y(o, i)[1], t, p === 0 && i === 2 ? 'hl' : ''); });
    if (p === 0) b += T(60 + o, 212, 'free', 's hh', 'm') + T(220 + o, 212, 'free', 's hh', 'm');
  });
  b += L(330, 120, 390, 120, 'f', 'A') + T(360, 108, 'flip', 's', 'm');
  b += T(20, 244, 'augmenting path: free x3 – (non-M) y1 – (M) x1 – (non-M) free y3.', 's') + T(20, 262, 'Each flip adds one edge; at most V/2 flips, each found by one DFS/BFS: O(V · E).', 's');
  return SVG(720, 274, b, 'Augmenting path in bipartite matching');
} };

/* ===== 4.2 Flow ===== */
FIGS.f42 = { cap: 'A flow network. Each edge is labelled flow / capacity. At every vertex except s and t, what flows in equals what flows out (at a: 3 in, 3 out). The value of the flow is what leaves s: 3 + 2 = 5. The residual graph tells what can still change: an edge with flow 3 of capacity 5 gives a forward residual edge of 5 − 3 = 2 (room to push more) and a backward residual edge of 3 (the right to undo flow). The algorithm finds a path s → t in the residual graph with BFS, pushes the bottleneck (smallest residual on the path) along it, and repeats until no path is left.', draw: function () {
  var b = '', s = [60, 90], a = [230, 40], bb = [230, 150], t = [400, 90];
  b += E(s, a, 'a', 'C') + E(s, bb, 'a', 'C') + E(a, t, 'a', 'C') + E(bb, t, 'a', 'C');
  b += T(130, 54, '3 / 5', 'b m', 'm') + T(130, 140, '2 / 4', 'b m', 'm') + T(330, 54, '3 / 3', 'b m', 'm') + T(330, 140, '2 / 6', 'b m', 'm');
  b += N(s[0], s[1], 's', 'ok') + N(a[0], a[1], 'a') + N(bb[0], bb[1], 'b') + N(t[0], t[1], 't', 'ok');
  b += T(460, 40, 'flow value = 3 + 2 = 5', 'b gg') + T(460, 60, 'at a: in 3 = out 3', 's') + T(460, 78, 'at b: in 2 = out 2', 's') + T(460, 100, 'edge a→t is saturated (3 / 3):', 's rr') + T(460, 116, 'no more forward room there', 's rr');
  b += T(20, 196, 'residual graph of the edge s→a (flow 3, capacity 5)', 'b');
  var u = [90, 240], v = [330, 240];
  b += N(u[0], u[1], 's', 'ok') + N(v[0], v[1], 'a');
  b += L(110, 232, 310, 232, 'g', 'G') + T(210, 224, 'forward: 5 − 3 = 2 (push more)', 's gg', 'm') + L(310, 250, 110, 250, 'h', 'H') + T(210, 270, 'backward: 3 (cancel flow)', 's hh', 'm');
  b += T(400, 226, '1  BFS: find an s–t path in the residual graph', 's') + T(400, 244, '2  bottleneck = smallest residual on the path', 's') + T(400, 262, '3  push it: forward −, backward +', 's') + T(400, 280, '4  stop when no path: max flow = min cut', 's');
  return SVG(720, 292, b, 'Flow network and residual edges');
} };

/* ===== 4.3 Strategies ===== */
FIGS.f43 = { cap: 'Divide and conquer versus dynamic programming. Left: plain recursion for Fibonacci. The sub-calls overlap: fib(3) is computed twice and fib(2) three times already in the top levels, and the repeats multiply as n grows, which gives exponential time. Dynamic programming stores each answer once in a table (bottom) and looks it up, so n values cost Θ(n). Right: in divide and conquer the sub-problems are disjoint (the two halves of a list), so nothing is computed twice and no table is needed.', draw: function () {
  var b = '', nodes = [[170, 36, 'F5', ''], [100, 86, 'F4', ''], [240, 86, 'F3', 'h'], [60, 136, 'F3', 'h'], [140, 136, 'F2', 'r'], [210, 136, 'F2', 'r'], [280, 136, 'F1', ''], [30, 186, 'F2', 'r'], [90, 186, 'F1', '']];
  [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6], [3, 7], [3, 8]].forEach(function (e) { b += L(nodes[e[0]][0], nodes[e[0]][1] + 12, nodes[e[1]][0], nodes[e[1]][1] - 12, 'f'); });
  nodes.forEach(function (n) { b += R(n[0] - 20, n[1] - 12, 40, 24, n[3], 5) + T(n[0], n[1] + 5, n[2], 'b m', 'm'); });
  b += T(20, 22, 'overlapping sub-problems (DP)', 'b') + T(190, 190, 'F3 twice, F2 three times:', 's hh') + T(190, 206, 'work repeats, so cost is exponential', 's hh');
  b += T(400, 22, 'disjoint sub-problems (D&C, merge sort)', 'b');
  var D = [[510, 50, '8 3 5 1'], [450, 100, '8 3'], [570, 100, '5 1'], [420, 150, '8'], [480, 150, '3'], [540, 150, '5'], [600, 150, '1']];
  [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]].forEach(function (e) { b += L(D[e[0]][0], D[e[0]][1] + 12, D[e[1]][0], D[e[1]][1] - 12, 'f'); });
  D.forEach(function (n, i) { b += R(n[0] - 30, n[1] - 12, 60, 24, 'g', 5) + T(n[0], n[1] + 5, n[2], 's m', 'm'); });
  b += T(400, 190, 'each part is solved once, independently', 's gg') + T(400, 206, 'only the combine step does extra work', 's');
  b += T(20, 236, 'DP table, filled from the smallest index up, each cell computed once:', 'b');
  [0, 1, 1, 2, 3, 5].forEach(function (v, i) { b += R(20 + i * 70, 262, 64, 28, 'a', 4) + T(52 + i * 70, 281, v, 'b m', 'm') + T(52 + i * 70, 306, 'F' + i, 's', 'm'); if (i > 1) b += PA('M ' + (52 + i * 70 - 6) + ' 260 Q ' + (52 + i * 70 - 38) + ' 242 ' + (52 + (i - 2) * 70 + 6) + ' 260', 'g'); });
  b += T(450, 274, 'F(i) = F(i−1) + F(i−2): green arcs show', 's') + T(450, 290, 'which earlier cells are looked up. Θ(n) time.', 's');
  return SVG(720, 316, b, 'Dynamic programming vs divide and conquer');
} };
