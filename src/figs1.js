/* ---------- diagram helpers ---------- */
var FIGS = {}, FU = 0;
function MK(c) { return 'url(#m' + c + FU + ')'; }
function T(x, y, s, c, a) { return '<text x="' + x + '" y="' + y + '" class="' + (c || '') + '"' + (a === 'm' ? ' text-anchor="middle"' : a === 'e' ? ' text-anchor="end"' : '') + '>' + s + '</text>'; }
function R(x, y, w, h, c, rx) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 5 : rx) + '" class="bx ' + (c || '') + '"/>'; }
function L(x1, y1, x2, y2, c, ar) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" class="ln ' + (c || '') + '"' + (ar ? ' marker-end="' + MK(ar) + '"' : '') + '/>'; }
function PA(d, c, ar) { return '<path d="' + d + '" class="ln ' + (c || '') + '"' + (ar ? ' marker-end="' + MK(ar) + '"' : '') + '/>'; }
function N(x, y, s, c, r) { r = r || 17; return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" class="nd ' + (c || '') + '"/>' + '<text x="' + x + '" y="' + (y + 4.5) + '" text-anchor="middle" class="nl">' + s + '</text>'; }
function E(a, b, c, ar, r) { r = r || 17; var dx = b[0] - a[0], dy = b[1] - a[1], d = Math.sqrt(dx * dx + dy * dy) || 1, ux = dx / d, uy = dy / d; return L((a[0] + ux * r).toFixed(1), (a[1] + uy * r).toFixed(1), (b[0] - ux * (ar ? r + 2 : r)).toFixed(1), (b[1] - uy * (ar ? r + 2 : r)).toFixed(1), c, ar); }
function SVG(w, h, body, label) {
  var defs = '<defs>' + [['A', 'var(--ink2)'], ['H', 'var(--hl)'], ['G', 'var(--good)'], ['R', 'var(--bad)'], ['C', 'var(--accent)']].map(function (m) { return '<marker id="m' + m[0] + FU + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:' + m[1] + '"/></marker>'; }).join('') + '</defs>';
  return '<svg viewBox="0 0 ' + w + ' ' + h + '" class="figsvg" role="img" aria-label="' + esc(label) + '">' + defs + body + '</svg>';
}
function sm(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
function poly(pts, c) { return '<polyline points="' + pts.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' ') + '" class="ln ' + (c || '') + '"/>'; }

/* ===== 1.1 Theta sandwich ===== */
FIGS.f11 = { cap: 'What f(n) = Θ(g(n)) means, drawn. The orange curve is the real step count f(n). From the point n₀ on, it never leaves the band between the two constant multiples of g(n): the green curve c₁·g(n) below and the blue curve c₂·g(n) above. O only asks for the upper curve, Ω only for the lower curve, Θ for both.', draw: function () {
  var x0 = 70, x1 = 690, y0 = 230, y1 = 20, b = '';
  function px(u) { return x0 + u * 600; } function py(v) { return y0 - v * 125; }
  function f(u) { var s = sm((u - 0.1) / 0.2); return u * (0.3 + 0.7 * s) * (1 + 0.3 * Math.sin(14 * u) * s); }
  function curve(fn) { var p = []; for (var u = 0; u <= 1.0001; u += 0.01) p.push([px(u), py(fn(u))]); return p; }
  b += L(x0, y0, x1, y0, '', 'A') + L(x0, y0, x0, y1, '', 'A') + T(x1, y0 + 18, 'n (input size)', 's', 'e') + T(x0 + 8, y1 + 8, 'number of steps', 's');
  b += poly(curve(function (u) { return 1.5 * u; }), 'a2') + poly(curve(function (u) { return 0.5 * u; }), 'g2') + poly(curve(function (u) { return u; }), 'f d') + poly(curve(f), 'h');
  b += L(px(0.3), y0, px(0.3), y1 + 20, 'f d') + T(px(0.3), y0 + 16, 'n₀', 'b', 'm');
  b += T(px(0.97), py(1.5 * 0.97) - 6, 'c₂ · g(n)  (upper bound, gives O)', 'b aa', 'e') + T(px(0.5), py(0.5 * 0.5) + 26, 'c₁ · g(n)  (lower bound, gives Ω)', 'b gg') + T(px(0.97), py(0.97) + 16, 'g(n) itself (dashed)', 's', 'e') + T(px(0.8), py(f(0.8)) - 8, 'f(n)', 'b hh', 'm');
  b += T(x0, 262, 'f = O(g): f ≤ c₂·g for large n.   f = Ω(g): f ≥ c₁·g for large n.   f = Θ(g): both at once, so f grows exactly like g.', 's');
  return SVG(720, 275, b, 'Theta sandwich plot');
} };

/* ===== 1.2 ladder ===== */
FIGS.f12 = { cap: 'How big each class really is, for n = 50. Bar length is the number of digits of the step count (a logarithmic scale), so each extra unit of bar is ten times more work. The polynomial classes (blue) are all short bars; the exponential class 2ⁿ already has sixteen digits, and n! has sixty-five. This is why the exam treats "polynomial" and "exponential" as different worlds.', draw: function () {
  var n = 50, fact = 0; for (var i = 2; i <= n; i++) fact += Math.log10(i);
  var rows = [['1 (constant)', 0, '1', 'a'], ['log₂ n', Math.log10(Math.log2(n)), '5.6', 'a'], ['n', Math.log10(n), '50', 'a'], ['n log₂ n', Math.log10(n * Math.log2(n)), '282', 'a'], ['n²', Math.log10(n * n), '2 500', 'a'], ['n³', Math.log10(n * n * n), '125 000', 'a'], ['2ⁿ', n * Math.log10(2), '1.1 · 10¹⁵', 'r'], ['n!', fact, '3.0 · 10⁶⁴', 'r']];
  var b = T(20, 18, 'step count at n = 50, bar length = number of digits', 's');
  rows.forEach(function (r, k) { var y = 34 + k * 30, w = Math.max(3, r[1] * 6.5); b += T(150, y + 17, r[0], 'b', 'e') + '<rect x="160" y="' + y + '" width="' + w.toFixed(1) + '" height="22" rx="3" class="bx ' + (r[3] === 'r' ? 'r' : 'a') + '"/>' + T(168 + w, y + 16, r[2], 's m'); });
  return SVG(720, 282, b, 'Bar chart of growth classes');
} };

/* ===== 1.3 loop grids ===== */
FIGS.f13 = { cap: 'Counting loop iterations as a picture, for n = 16. Every dot is one execution of the inner statement, every row is one round of the outer loop. (a) log₂ n + 1 = 5 rows of n dots: a rectangle, 80 dots, Θ(n log n). (b) rows of 16, 8, 4, 2, 1 dots: the lengths halve, so the total stays below 2n, 31 dots, Θ(n). (c) rows of 15, 14, … , 0 dots: a triangle with n(n−1)/2 = 120 dots, Θ(n²).', draw: function () {
  var b = '', k, j;
  b += T(20, 22, '(a) i = 1, 2, 4, 8, 16;  j = 0 … n−1', 'b'); for (k = 0; k < 5; k++) { b += T(14, 52 + k * 11, 'i=' + (1 << k), 's m'); for (j = 0; j < 16; j++) b += '<circle cx="' + (70 + j * 9) + '" cy="' + (49 + k * 11) + '" r="3" class="dt a"/>'; }
  b += T(20, 130, '5 rows × 16 = 80', 'b aa');
  b += T(260, 22, '(b) i = 16, 8, 4, 2, 1;  j = 1 … i', 'b'); var len = [16, 8, 4, 2, 1]; for (k = 0; k < 5; k++) { b += T(254, 52 + k * 11, 'i=' + len[k], 's m'); for (j = 0; j < len[k]; j++) b += '<circle cx="' + (310 + j * 9) + '" cy="' + (49 + k * 11) + '" r="3" class="dt g"/>'; }
  b += T(260, 130, '16+8+4+2+1 = 31 < 2n', 'b gg');
  b += T(510, 22, '(c) i = 0 … n−1;  j = i+1 … n−1', 'b'); for (k = 0; k < 16; k++) for (j = 0; j < 15 - k; j++) b += '<circle cx="' + (516 + j * 9) + '" cy="' + (36 + k * 8) + '" r="2.6" class="dt h"/>';
  b += T(510, 176, '15+14+…+1+0 = 120 = n(n−1)/2', 'b hh');
  b += T(20, 160, 'Rule: rectangle → multiply;  halving rows → geometric series, the biggest row decides;  triangle → add 1+2+…+n.', 's');
  return SVG(720, 188, b, 'Dot grids for loop counting');
} };

/* ===== 1.4 doubling ===== */
FIGS.f14 = { cap: 'Predicting the running time from two measurements. Run the program on n and on 2n and divide the times. If the time follows c·nᵏ, doubling the input multiplies the time by 2ᵏ, so the ratio tells the exponent: about 2 means linear, about 4 quadratic, about 8 cubic. A ratio that keeps growing means an exponential algorithm. Use the ratio of the two measurements, not the absolute times, because the constant c cancels.', draw: function () {
  var b = R(20, 14, 680, 48, '', 6) + T(36, 34, 'T(n) = c·nᵏ  ⇒  T(2n)/T(n) = c·(2n)ᵏ / c·nᵏ = 2ᵏ  ⇒  k = log₂( T(2n)/T(n) )', 'm b s') + T(36, 54, 'the constant c cancels, so one pair of measurements is enough', 's');
  var cols = [['≈ 1', 'constant or log n', 'a'], ['≈ 2', 'n  (n log n: a bit over 2)', 'a'], ['≈ 4', 'n²', 'a'], ['≈ 8', 'n³', 'a'], ['keeps growing', '2ⁿ or worse', 'r']];
  cols.forEach(function (c, i) { var x = 20 + i * 138; b += R(x, 92, 126, 90, c[2] === 'r' ? 'r' : 'a', 6) + T(x + 63, 114, 'ratio', 's', 'm') + T(x + 63, 138, c[0], 'b', 'm') + T(x + 63, 166, c[1], 's m', 'm'); b += L(x + 63, 62, x + 63, 90, 'f', 'A'); });
  b += T(20, 204, 'Example: n = 10⁶ takes 2 s, n = 2·10⁶ takes 8.1 s. Ratio 4.05 ≈ 4, so k = 2: quadratic.', 's') + T(20, 222, 'Prediction for 10⁷ (ten times larger): 2 s × 10² = 200 s.', 's');
  return SVG(720, 234, b, 'Ratio to class mapping');
} };

/* ===== 1.5 best/worst/average ===== */
FIGS.f15 = { cap: 'Best, worst and average case of linear search in an array of n = 8 cells. The shaded cells are the comparisons that are made before the search stops. The best case stops at the first cell, the worst case looks at all cells (key in the last cell, or absent), the average over all key positions is (1 + 2 + … + 8) / 8 = 4.5 comparisons, still Θ(n).', draw: function () {
  var b = '', rows = [['best case: key in cell 1', 1, '1 comparison, Θ(1)', 'g'], ['worst case: key in cell 8 or absent', 8, '8 comparisons, Θ(n)', 'r'], ['average: key equally likely anywhere', 0, '(1+2+…+8)/8 = 4.5 comparisons, Θ(n)', 'h']];
  rows.forEach(function (r, i) { var y = 30 + i * 72; b += T(20, y - 8, r[0], 'b'); for (var c = 0; c < 8; c++) { var on = r[1] ? c < r[1] : true, cls = r[1] ? (on ? r[3] : '') : 'h'; b += R(20 + c * 52, y, 48, 30, cls, 3) + T(44 + c * 52, y + 20, String(c + 1), 's m'); if (!r[1]) b += T(44 + c * 52, y + 44, '×' + (c + 1), 's m hh'); } b += T(450, y + 20, r[2], 'b'); });
  return SVG(720, 240, b, 'Linear search cases');
} };

/* ===== 2.1 recursion tree ===== */
FIGS.f21 = { cap: 'The recursion tree of T(n) = 2T(n/2) + n for n = 8 (merge sort). Every box is one call and shows the work done in that call itself, not in its children. Add the boxes level by level: each level sums to n = 8, and there are log₂ 8 + 1 = 4 levels, so the total is n · log₂ n, Θ(n log n). When the level sums are equal, multiply by the number of levels; when they grow, the last level wins; when they shrink, the first level wins.', draw: function () {
  var b = '', ys = [40, 100, 160, 220], size = [8, 4, 2, 1], xs = [], i, k;
  xs[3] = []; for (i = 0; i < 8; i++) xs[3].push(150 + 66 * i);
  for (k = 2; k >= 0; k--) { xs[k] = []; for (i = 0; i < xs[k + 1].length; i += 2) xs[k].push((xs[k + 1][i] + xs[k + 1][i + 1]) / 2); }
  for (k = 0; k < 3; k++) xs[k].forEach(function (x, j) { b += L(x, ys[k] + 14, xs[k + 1][2 * j], ys[k + 1] - 14, 'f') + L(x, ys[k] + 14, xs[k + 1][2 * j + 1], ys[k + 1] - 14, 'f'); });
  var sums = ['8', '4 + 4 = 8', '2+2+2+2 = 8', '1 × 8 = 8'];
  for (k = 0; k < 4; k++) { xs[k].forEach(function (x) { b += R(x - 19, ys[k] - 14, 38, 28, 'a', 5) + T(x, ys[k] + 5, String(size[k]), 'b m'); }); b += T(8, ys[k] + 5, 'level ' + k + ' · ' + xs[k].length + (xs[k].length > 1 ? ' calls' : ' call'), 's') + T(655, ys[k] + 5, sums[k], 'b gg'); }
  b += T(655, 20, 'level sum', 's') + T(150, 262, 'Total = 4 levels × 8 = n · log₂ n  →  Θ(n log n)', 'b');
  return SVG(780, 276, b, 'Recursion tree n=8');
} };

/* ===== 2.2 graph vocabulary ===== */
FIGS.f22 = { cap: 'The words of graph theory on one small weighted graph. A vertex is a dot, an edge joins two vertices and may carry a weight, a path is a walk without repeated vertices, and a cycle is a path that returns to its start (orange). The same graph is stored two ways: the adjacency list keeps for each vertex only its real neighbours (Θ(V + E) memory), the adjacency matrix keeps a V × V table with a "·" for each missing edge (Θ(V²) memory).', draw: function () {
  var A = [60, 70], B = [200, 40], C = [200, 170], D = [60, 170], b = '';
  b += E(A, B, 'h') + E(B, C, 'h') + E(A, C, 'h') + E(A, D, '');
  b += T(130, 46, '4', 'b hh', 'm') + T(216, 108, '3', 'b hh') + T(112, 132, '7', 'b hh') + T(40, 124, '2', 'b', 'e');
  b += N(A[0], A[1], 'A') + N(B[0], B[1], 'B') + N(C[0], C[1], 'C') + N(D[0], D[1], 'D');
  b += T(20, 212, 'vertex = a dot (A, B, C, D);  edge = a line;  number on an edge = weight', 's') + T(20, 230, 'path D–A–B–C: length 2 + 4 + 3 = 9', 's') + T(20, 248, 'cycle A–B–C–A (orange): returns to its start', 's hh');
  b += T(300, 24, 'adjacency list', 'b') + T(300, 40, 'memory Θ(V + E)', 's');
  ['A → B(4)  C(7)  D(2)', 'B → A(4)  C(3)', 'C → B(3)  A(7)', 'D → A(2)'].forEach(function (s, i) { b += T(300, 66 + i * 24, s, 'm'); });
  b += T(300, 176, 'degree(A) = 3 = length of its list', 's');
  b += T(500, 24, 'adjacency matrix', 'b') + T(500, 40, 'memory Θ(V²)', 's');
  var M = [['0', '4', '7', '2'], ['4', '0', '3', '·'], ['7', '3', '0', '·'], ['2', '·', '·', '0']], nm = 'ABCD';
  for (var i = 0; i < 4; i++) { b += T(520 + i * 36 + 14, 62, nm[i], 'b s', 'm') + T(504, 90 + i * 30, nm[i], 'b s', 'm'); for (var j = 0; j < 4; j++) b += R(520 + j * 36, 70 + i * 30, 34, 28, M[i][j] === '·' ? '' : 'a', 3) + T(520 + j * 36 + 17, 89 + i * 30, M[i][j], 'm', 'm'); }
  b += T(500, 212, 'row A, column B = weight of edge A–B', 's') + T(500, 228, 'undirected graph → matrix is symmetric', 's');
  return SVG(720, 256, b, 'Graph vocabulary');
} };

/* ===== 2.3 DFS colours ===== */
FIGS.f23 = { cap: 'Depth-first search colours every vertex WHITE (not seen), GRAY (entered, still being explored, so it lies on the current path) or BLACK (finished). Right: the search is at C after the path A → B → C. The edge C → A leads to a GRAY vertex, an ancestor on the current path, so it closes a cycle (red). The edge A → D leads to a BLACK vertex that is already finished, which is harmless.', draw: function () {
  var b = '', w = [40, 60], g = [200, 60], k = [360, 60];
  b += R(w[0] - 40 + 20, 40, 90, 40, '', 20) + T(w[0] + 25, 65, 'WHITE', 'b', 'm') + R(g[0] - 40, 40, 90, 40, 'h', 20) + T(g[0] + 5, 65, 'GRAY', 'b', 'm') + R(k[0] - 40, 40, 90, 40, 'k', 20) + T(k[0] + 5, 65, 'BLACK', 'b', 'm');
  b += L(110, 60, 160, 60, 'h', 'H') + L(250, 60, 320, 60, 'h', 'H');
  b += T(135, 40, 'enter v', 's', 'm') + T(285, 40, 'finish v', 's', 'm');
  b += T(20, 108, 'not seen yet', 's') + T(150, 108, 'on the current path', 's') + T(310, 108, 'completely done', 's');
  b += T(20, 150, 'Test for a cycle: while scanning the', 's') + T(20, 168, 'edges of u, an edge to a GRAY vertex', 's') + T(20, 186, 'closes a cycle. WHITE → tree edge,', 's') + T(20, 204, 'BLACK → nothing to do.', 's');
  var A = [520, 40], B = [630, 40], C = [630, 130], D = [520, 130];
  b += E(A, B, 'g', 'G') + E(B, C, 'g', 'G') + E(C, A, 'r', 'R') + E(A, D, 'f d', 'A');
  b += N(A[0], A[1], 'A', 'gr') + N(B[0], B[1], 'B', 'gr') + N(C[0], C[1], 'C', 'gr') + N(D[0], D[1], 'D', 'k');
  b += T(576, 28, 'tree', 's gg', 'm') + T(655, 90, 'tree', 's gg') + T(630, 164, 'back edge C → A', 's rr', 'm') + T(500, 90, 'harmless', 's', 'e');
  b += T(450, 190, 'C → A: target is GRAY ⇒ cycle', 'b rr') + T(450, 208, 'A → D: target is BLACK ⇒ ignore', 's');
  return SVG(720, 222, b, 'DFS colour states');
} };

/* ===== 2.4 SCC ===== */
FIGS.f24 = { cap: 'Strongly connected components (SCCs) are the maximal groups of vertices that can all reach each other. Left: a digraph with three SCCs, circled. Inside a circle every vertex reaches every other along a cycle. Right: contracting each circle to one vertex always gives a graph without cycles (a DAG), because a cycle between two groups would merge them. The two-pass algorithm finds the circles: DFS on G, then DFS on the reversed graph in decreasing finishing time.', draw: function () {
  var b = '', a = [60, 50], bb = [150, 50], c = [105, 120], d = [260, 50], e = [260, 130], f = [390, 90];
  b += '<ellipse cx="105" cy="82" rx="78" ry="64" class="bx a" style="fill:none;stroke-dasharray:6 4"/>' + '<ellipse cx="260" cy="90" rx="38" ry="64" class="bx g" style="fill:none;stroke-dasharray:6 4"/>' + '<ellipse cx="390" cy="90" rx="30" ry="30" class="bx h" style="fill:none;stroke-dasharray:6 4"/>';
  b += E(a, bb, '', 'A') + E(bb, c, '', 'A') + E(c, a, '', 'A') + E(d, e, '', 'A') + E(e, d, '', 'A');
  b += E(bb, d, 'h', 'H') + E(e, f, 'h', 'H');
  b += N(a[0], a[1], 'a') + N(bb[0], bb[1], 'b') + N(c[0], c[1], 'c') + N(d[0], d[1], 'd') + N(e[0], e[1], 'e') + N(f[0], f[1], 'f');
  b += T(105, 175, 'SCC 1 = {a, b, c}', 'b aa', 'm') + T(262, 175, 'SCC 2 = {d, e}', 'b gg', 'm') + T(390, 140, 'SCC 3 = {f}', 'b hh', 'm');
  b += L(450, 90, 500, 90, 'f', 'A') + T(475, 80, 'contract', 's', 'm');
  var P1 = [560, 50], P2 = [650, 50], P3 = [605, 130];
  b += E(P1, P2, 'h', 'H', 22) + E(P2, P3, 'h', 'H', 22);
  b += '<circle cx="560" cy="50" r="22" class="nd" style="stroke:var(--accent)"/><text x="560" y="55" text-anchor="middle" class="nl">C₁</text><circle cx="650" cy="50" r="22" class="nd" style="stroke:var(--good)"/><text x="650" y="55" text-anchor="middle" class="nl">C₂</text><circle cx="605" cy="130" r="22" class="nd" style="stroke:var(--hl)"/><text x="605" y="135" text-anchor="middle" class="nl">C₃</text>';
  b += T(605, 185, 'component graph: no cycles (a DAG)', 's', 'm');
  return SVG(720, 200, b, 'SCC and condensation');
} };
