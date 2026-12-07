/* Small illustrations for the definition cards: ILLS[topic key] = one drawing per definition, in the same order as DEFS.
   Each drawing is an SVG body for a 240 x 124 canvas, built with the helpers of figs1.js (T, R, L, PA, N, E). */
var DW = 240, DH = 132;
function renderIll(key, i, label) { var f = ILLS[key] && ILLS[key][i]; if (!f) return ''; FU++; return SVG(DW, DH, f(), label || '').replace(/markerWidth="7" markerHeight="7"/g, 'markerWidth="5" markerHeight="5"'); }
var AR = { '': null, h: 'H', g: 'G', r: 'R', a: 'C' };
/* graph: ns = [[x, y, label, nodeClass]], es = [[from, to, lineClass, directed, weightLabel]] */
function gr(ns, es, r) {
  r = r || 11; var b = '';
  es.forEach(function (e) {
    var a = ns[e[0]], c = ns[e[1]], col = e[2] || '', ar = e[3] ? (AR[col] || 'A') : null;
    if (e[0] === e[1]) b += PA('M' + (a[0] - 6) + ',' + (a[1] - r + 1) + ' c-14,-28 26,-28 12,0', col, ar);
    else if (e[7] != null) {
      var dx = c[0] - a[0], dy = c[1] - a[1], d = Math.sqrt(dx * dx + dy * dy) || 1, mx = (a[0] + c[0]) / 2 - dy / d * e[7], my = (a[1] + c[1]) / 2 + dx / d * e[7];
      var ux = mx - a[0], uy = my - a[1], ul = Math.sqrt(ux * ux + uy * uy) || 1, vx = c[0] - mx, vy = c[1] - my, vl = Math.sqrt(vx * vx + vy * vy) || 1;
      b += PA('M' + (a[0] + ux / ul * r).toFixed(1) + ',' + (a[1] + uy / ul * r).toFixed(1) + ' Q' + mx.toFixed(1) + ',' + my.toFixed(1) + ' ' + (c[0] - vx / vl * (r + 3)).toFixed(1) + ',' + (c[1] - vy / vl * (r + 3)).toFixed(1), col, ar);
    }
    else b += E([a[0], a[1]], [c[0], c[1]], col, ar, r);
    if (e[4] != null && e[0] !== e[1]) b += T((a[0] + c[0]) / 2 + (e[5] || 0), (a[1] + c[1]) / 2 + 3 + (e[6] || 0), e[4], 's m', 'm').replace('<text ', '<text style="paint-order:stroke;stroke:var(--bg);stroke-width:4px;stroke-linejoin:round" ');
  });
  ns.forEach(function (n, i) { b += N(n[0], n[1], n[2] != null ? n[2] : String.fromCharCode(97 + i), n[3] || '', r); });
  return b;
}
function bx(x, y, w, h, t, c) { return R(x, y, w, h, c) + (t === '' ? '' : T(x + w / 2, y + h / 2 + 3.5, t, 'm', 'm')); }
function cells(vals, x, y, w, h, hi) { return vals.map(function (v, i) { return bx(x + i * w, y, w, h, v, hi && hi[i] || ''); }).join(''); }
function cap(x, y, s, c) { var h = s.length * 2.3 + 4; x = Math.max(h, Math.min(240 - h, x)); if (y >= 116) y = 126; return T(x, y, s, 's ' + (c || ''), 'm'); }
function arrow(x1, y1, x2, y2, c) { return L(x1, y1, x2, y2, c || '', AR[c || ''] || 'A'); }
/* plot: curves on the unit square, drawn on the axes */
function plot(curves, o) {
  o = o || {}; var x0 = 26, x1 = 226, y0 = 104, y1 = 14, b = L(x0, y0, x1, y0, '', 'A') + L(x0, y0, x0, y1, '', 'A');
  curves.forEach(function (c) { var p = []; for (var u = 0; u <= 1.0001; u += 0.02) { var v = Math.max(0, Math.min(1.05, c[0](u))); p.push([x0 + u * (x1 - x0 - 6), y0 - v * (y0 - y1 - 4)]); } b += poly(p, c[1] || ''); });
  if (o.n0 != null) b += L(x0 + o.n0 * (x1 - x0 - 6), y0, x0 + o.n0 * (x1 - x0 - 6), y1 + 6, 'f d') + T(x0 + o.n0 * (x1 - x0 - 6), y0 + 11, 'n₀', 's', 'm');
  b += T(x1, y0 + 11, 'n', 's', 'e');
  (o.labels || []).forEach(function (l) { var w = String(l[2]).length * 4.6, x = l[4] ? l[0] : Math.min(l[0], 234 - w), y = l[1] >= 112 ? 127 : l[1]; b += T(x, y, l[2], 's ' + (l[3] || ''), l[4] || ''); });
  return b;
}
function dots(rows, x, y, d) { var b = ''; rows.forEach(function (n, r) { for (var i = 0; i < n; i++) b += '<circle cx="' + (x + i * d) + '" cy="' + (y + r * d) + '" r="3.2" class="dt a"/>'; }); return b; }
var P5 = [[30, 62], [82, 26], [82, 98], [140, 62], [200, 62]];
var W = '', GR = 'gr', BK = 'k';

var ILLS = {
f11: [
  /* Algorithm */ () => bx(10, 44, 54, 34, 'input') + arrow(66, 61, 88, 61) + bx(90, 30, 66, 62, '', 'a') + T(123, 52, '1. step', 's', 'm') + T(123, 66, '2. step', 's', 'm') + T(123, 80, '…', 's', 'm') + arrow(158, 61, 180, 61) + bx(182, 44, 50, 34, 'output', 'g'),
  /* Input size */ () => cells(['7', '3', '9', '1', '4', '8'], 36, 40, 28, 28, {}) + PA('M36,76 v6 h168 v-6', 'a') + T(120, 98, 'n = 6 elements', 'aa b', 'm') + cap(120, 24, 'the size of the input'),
  /* Basic step */ () => bx(8, 36, 64, 26, 'a < b') + bx(88, 36, 64, 26, 'x = y + 1') + bx(168, 36, 64, 26, 't[i]') + cap(40, 80, '1 step') + cap(120, 80, '1 step') + cap(200, 80, '1 step') + cap(120, 104, 'constant time each', 'hh'),
  /* Time complexity */ () => plot([[u => 0.1 + 0.85 * u * u, 'h']], { labels: [[34, 22, 'T(n) = number of steps', 'hh']] }),
  /* Space */ () => bx(14, 30, 100, 30, 'input', '') + bx(14, 74, 60, 30, 'extra', 'h') + cap(150, 94, 'extra memory = space', 'hh') + cap(64, 24, 'counted the same way'),
  /* Growth rate */ () => plot([[u => 0.9 * u, 'a2'], [u => 0.05 + 1.1 * u * u * u, 'h']], { labels: [[170, 40, 'n³', 'hh b'], [200, 70, 'n', 'aa b']] }),
  /* O */ () => plot([[u => 0.55 * u + 0.1 * Math.sin(u * 14) * u, 'h'], [u => 0.8 * u, 'a2']], { n0: 0.25, labels: [[170, 36, 'c · g(n)', 'aa'], [190, 76, 'T(n)', 'hh']] }),
  /* Omega */ () => plot([[u => 0.85 * u + 0.1 * Math.sin(u * 14) * u, 'h'], [u => 0.45 * u, 'g2']], { n0: 0.25, labels: [[170, 78, 'c · g(n)', 'gg'], [170, 34, 'T(n)', 'hh']] }),
  /* Theta */ () => plot([[u => 0.85 * u, 'a2'], [u => 0.4 * u, 'g2'], [u => 0.62 * u + 0.08 * Math.sin(u * 14) * u, 'h']], { n0: 0.22, labels: [[190, 22, 'c₂ · g', 'aa'], [200, 90, 'c₁ · g', 'gg']] }),
  /* o */ () => plot([[u => u * u, 'a2'], [u => 0.9 * u, 'h']], { labels: [[170, 28, 'n²', 'aa b'], [200, 62, 'n', 'hh b'], [120, 118, 'the gap grows: n = o(n²)', 's']] }),
  /* omega */ () => plot([[u => u * u, 'h'], [u => 0.9 * u, 'a2']], { labels: [[170, 28, 'n²', 'hh b'], [200, 62, 'n', 'aa b'], [120, 118, 'n² = ω(n)', 's']] }),
  /* Complexity class */ () => ['n', '5n + 2', '100n'].map((t, i) => bx(8, 14 + i * 32, 80, 24, t)).join('') + [0, 1, 2].map(i => arrow(90, 26 + i * 32, 138, 60, 'a')).join('') + bx(140, 44, 90, 34, 'Θ(n)', 'g')
],
f12: [
  /* Constant */ () => plot([[u => 0.35, 'a']], { labels: [[120, 30, 'Θ(1): the same for every n', 'aa']] }),
  /* Logarithmic */ () => plot([[u => Math.log(1 + 14 * u) / Math.log(15) * 0.9, 'a']], { labels: [[150, 30, 'Θ(log n)', 'aa b']] }),
  /* Linear */ () => plot([[u => 0.85 * u, 'a']], { labels: [[96, 36, 'Θ(n)', 'aa b']] }),
  /* n log n */ () => plot([[u => 0.97 * u * Math.log(1 + 14 * u) / Math.log(15), 'a'], [u => 0.6 * u, 'f d']], { labels: [[90, 28, 'Θ(n log n)', 'aa b']] }),
  /* Quadratic */ () => plot([[u => 0.97 * u * u, 'a']], { labels: [[80, 30, 'Θ(n²)', 'aa b'], [160, 100, 'double n: 4× time', 's']] }),
  /* Polynomial */ () => plot([[u => 0.85 * u, 'g2'], [u => 0.9 * u * u, 'a2'], [u => u * u * u, 'h']], { labels: [[60, 24, 'n³', 'hh b'], [200, 56, 'n²', 'aa b'], [205, 74, 'n', 'gg b']] }),
  /* Exponential */ () => plot([[u => (Math.pow(2, 8 * u) - 1) / 255, 'r']], { labels: [[100, 30, 'Θ(2ⁿ)', 'rr b'], [120, 118, '+1 on n doubles the time', 's']] }),
  /* Factorial */ () => plot([[u => (Math.pow(2, 8 * u) - 1) / 255, 'f d'], [u => Math.pow(u, 3.4) * 1.02, 'r']], { labels: [[88, 28, 'n!', 'rr b'], [190, 82, '2ⁿ', 's']] }),
  /* Logarithm */ () => [16, 8, 4, 2, 1].map((v, i) => bx(12 + i * 44, 52 - v * 1.7, 36, 20 + v * 1.7, String(v), i === 4 ? 'g' : 'a')).join('') + [0, 1, 2, 3].map(i => arrow(46 + i * 44, 82, 56 + i * 44, 82)).join('') + cap(120, 106, '16 → 1: four halvings, so log₂ 16 = 4', 'hh'),
  /* Geometric series */ () => [1, 2, 4, 8, 16].map((v, i) => R(14 + i * 40, 100 - v * 4, 32, v * 4, 'a')).join('') + cap(120, 14, '1 + 2 + 4 + 8 + 16 = 31 = 2·16 − 1', 'hh') + cap(120, 122, 'the last term dominates: Θ(n)'),
  /* Arithmetic series */ () => dots([1, 2, 3, 4, 5], 70, 22, 16) + cap(120, 112, '1 + 2 + 3 + 4 + 5 = n(n+1)/2 = Θ(n²)', 'hh')
],
f13: [
  /* Iteration count */ () => bx(8, 30, 110, 62, '', 'a') + T(63, 48, 'for i = 1 … n', 'm', 'm') + T(63, 70, '  body', 'm', 'm') + arrow(120, 61, 140, 61) + cells(['1', '2', '3', '…', 'n'], 142, 48, 17, 26, {}) + cap(185, 92, 'body runs n times', 'hh'),
  /* Sequential */ () => bx(30, 14, 90, 28, 'loop: n') + bx(30, 52, 90, 28, 'nested: n²', 'h') + arrow(124, 47, 150, 47, 'g') + bx(152, 32, 78, 30, 'Θ(n²)', 'g') + cap(120, 106, 'add the parts: the larger one wins'),
  /* Nested loops */ () => dots([5, 5, 5, 5], 62, 18, 17) + cap(120, 100, 'inner length does not depend on i', '') + cap(120, 114, '4 × 5 = n · n', 'hh'),
  /* Doubling */ () => [1, 2, 4, 8, 16].map((v, i) => bx(10 + i * 46, 38, 38, 28, String(v), 'a')).join('') + [0, 1, 2, 3].map(i => arrow(48 + i * 46, 52, 56 + i * 46, 52)).join('') + [0, 1, 2, 3].map(i => cap(52 + i * 46, 34, '×2', 'hh')).join('') + cap(120, 96, 'i doubles each round: log₂ n rounds', 'hh'),
  /* Dot picture */ () => dots([1, 2, 3, 4, 5], 70, 20, 16) + cap(120, 114, 'inner length = i: triangle n²/2', 'hh')
],
f14: [
  /* Doubling experiment */ () => R(40, 76, 40, 24, 'a') + T(60, 114, 'T(n)', 's', 'm') + R(130, 28, 40, 72, 'h') + T(150, 114, 'T(2n)', 's', 'm') + cap(120, 18, 'quadratic: 4×', 'hh'),
  /* Time ratio */ () => bx(20, 20, 90, 22, 'linear → 2') + bx(20, 48, 90, 22, 'n log n → 2.1') + bx(20, 76, 90, 22, 'n² → 4', 'a') + bx(130, 76, 90, 22, 'n³ → 8', 'h') + cap(175, 40, 'ratio = 2ᵏ', 'hh'),
  /* Extrapolation */ () => plot([[u => 0.95 * u * u, 'a']], {}) + '<circle cx="86" cy="86" r="4" class="dt g"/>' + T(86, 100, 'measured', 's gg', 'm') + L(86, 86, 190, 28, 'h d') + '<circle cx="190" cy="28" r="4" class="dt h"/>' + T(190, 20, 'predicted', 's hh', 'm')
],
f15: [
  /* Worst case */ () => cells(['4', '9', '2', '7', '5', '1'], 36, 40, 28, 28, { 5: 'r' }) + cap(120, 24, 'key = 1 is last: n comparisons', 'rr') + cap(120, 92, 'worst case = largest time', 'rr'),
  /* Best case */ () => cells(['4', '9', '2', '7', '5', '1'], 36, 40, 28, 28, { 0: 'g' }) + cap(120, 24, 'key = 4 is first: 1 comparison', 'gg') + cap(120, 92, 'best case = smallest time', 'gg'),
  /* Average case */ () => cells(['4', '9', '2', '7', '5', '1'], 36, 40, 28, 28, { 2: 'h', 3: 'h' }) + cap(120, 24, 'key somewhere in the middle', 'hh') + cap(120, 92, 'average over many inputs: (n + 1)/2', 'hh'),
  /* Expected */ () => bx(4, 44, 76, 34, 'pivot', 'a') + arrow(74, 61, 100, 28) + arrow(74, 61, 100, 61) + arrow(74, 61, 100, 94) + bx(102, 14, 130, 28, '0.9 · n log n') + bx(102, 48, 130, 28, '1.0 · n log n') + bx(102, 82, 130, 28, '1.1 · n log n') + cap(120, 126, 'expected = average over random choices', 'hh'),
  /* Amortised */ () => [1, 1, 1, 9, 1, 1, 1, 9].map((v, i) => R(14 + i * 26, 96 - v * 7, 20, v * 7, v > 5 ? 'r' : 'a')).join('') + L(10, 74, 230, 74, 'h d') + cap(120, 14, 'sometimes expensive, cheap on average', 'hh') + cap(120, 126, 'dashed line = the average cost', 'hh')
],
f21: [
  /* Recursion */ () => R(8, 6, 160, 118, '') + R(26, 30, 124, 82, 'a') + R(44, 56, 88, 40, 'h') + T(16, 22, 'solve(n)', 'm') + T(34, 46, 'solve(n−1)', 'm') + T(52, 72, 'solve(n−2)', 'm') + T(52, 88, '…', 'm') + cap(204, 64, 'calls itself', 'hh'),
  /* Base case */ () => [4, 3, 2, 1, 0].map((v, i) => bx(12 + i * 44, 40, 38, 26, 'f(' + v + ')', i === 4 ? 'g' : 'a')).join('') + cap(120, 26, 'each call asks a smaller question', '') + cap(120, 86, 'f(0) = 1: answered directly', 'gg'),
  /* Recurrence */ () => bx(30, 30, 180, 36, 'T(n) = 2T(n/2) + n', 'a') + cap(120, 86, 'two half-size calls', 'hh') + cap(120, 100, '+ the extra work of this call'),
  /* Recursion tree */ () => gr([[120, 16, 'n', 'hl'], [70, 56, 'n/2'], [170, 56, 'n/2'], [45, 98, 'n/4'], [95, 98, 'n/4'], [145, 98, 'n/4'], [195, 98, 'n/4']], [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]], 15),
  /* Level sum */ () => gr([[100, 16, 'n', 'hl'], [60, 56, 'n/2'], [140, 56, 'n/2'], [40, 98, ''], [80, 98, ''], [120, 98, ''], [160, 98, '']], [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]], 13) + T(196, 20, '= n', 'hh b') + T(196, 60, '= n', 'hh b') + T(196, 102, '= n', 'hh b') + cap(215, 118, 'level sums', ''),
  /* Divide and conquer */ () => bx(80, 8, 80, 22, 'problem') + arrow(100, 32, 60, 54) + arrow(140, 32, 180, 54) + bx(20, 56, 80, 22, 'half', 'a') + bx(140, 56, 80, 22, 'half', 'a') + arrow(60, 80, 100, 100, 'g') + arrow(180, 80, 140, 100, 'g') + bx(80, 100, 80, 20, 'combine', 'g'),
  /* Dynamic programming */ () => cells(['1', '1', '2', '3', '5', '8'], 24, 44, 32, 28, { 5: 'g' }) + PA('M88,42 q16,-26 32,0', 'a', 'C') + PA('M120,42 q16,-26 32,0', 'a', 'C') + cap(120, 96, 'each value is computed once and stored', 'hh'),
  /* Memoisation */ () => gr([[120, 18, 'f5'], [76, 52, 'f4'], [164, 52, 'f3', 'ok'], [44, 92, 'f3'], [108, 92, 'f2'], [196, 92, 'f2', 'ok']], [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5]], 14) + cap(120, 118, 'green = answered from the table', 'gg'),
  /* Master theorem */ () => bx(20, 28, 200, 34, 'T(n) = a·T(n/b) + f(n)') + cap(120, 86, 'a ready formula', '') + cap(120, 102, 'not needed: the recursion tree is enough', 'hh')
],
f22: [
  /* Graph */ () => gr(P5, [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4]], 12) + cap(120, 126, 'V = {a, b, c, d, e}  ·  5 edges', 'm'),
  /* Directed */ () => gr(P5, [[0, 1, '', 1], [0, 2, '', 1], [1, 3, '', 1], [2, 3, '', 1], [3, 4, '', 1]], 12) + cap(120, 118, '(u, v) ≠ (v, u)'),
  /* Undirected */ () => gr(P5, [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4]], 12) + cap(120, 118, '(u, v) = (v, u): both ways'),
  /* Start/end */ () => gr([[50, 56, 'u'], [190, 56, 'v']], [[0, 1, 'a', 1]], 14) + T(50, 94, 'start (tail)', 's', 'm') + T(190, 94, 'end (head)', 's', 'm'),
  /* Neighbour */ () => gr([[40, 62, 'u', 'hl'], [120, 26, 'v', 'ok'], [120, 98, 'w']], [[0, 1, 'g', 1], [2, 0, '', 1]], 13) + T(236, 22, 'v is a neighbour of u', 's gg', 'e') + T(236, 124, 'w is not a neighbour of u', 's', 'e'),
  /* Loop */ () => gr([[90, 70, 'u'], [170, 70, 'v']], [[0, 0, 'h', 1], [0, 1, '', 1]], 14) + T(110, 24, 'loop (u, u)', 's hh', 'm'),
  /* Parallel */ () => '<path d="M52,56 Q120,24 188,56" class="ln a" marker-end="' + MK('C') + '"/><path d="M52,66 Q120,98 188,66" class="ln h" marker-end="' + MK('H') + '"/>' + N(40, 61, 'u', '', 13) + N(200, 61, 'v', '', 13) + cap(120, 116, 'two edges between u and v: multigraph', 'hh'),
  /* Path */ () => gr([[24, 62, 'a', 'ok'], [82, 26, 'b', 'ok'], [140, 62, 'c', 'ok'], [200, 36, 'd', 'ok'], [82, 98, 'e']], [[0, 1, 'g', 1], [1, 2, 'g', 1], [2, 3, 'g', 1], [0, 4, '', 1], [4, 2, '', 1]], 12) + cap(120, 118, 'path a b c d: length 3 (edges)', 'gg'),
  /* Simple path */ () => gr([[24, 62, 'a', 'ok'], [82, 26, 'b', 'ok'], [140, 62, 'c', 'ok'], [200, 62, 'd', 'ok']], [[0, 1, 'g', 1], [1, 2, 'g', 1], [2, 3, 'g', 1]], 12) + cap(120, 100, 'no vertex twice', 'gg'),
  /* Cycle */ () => gr([[60, 62, 'a', 'hl'], [120, 24, 'b', 'hl'], [180, 62, 'c', 'hl'], [120, 100, 'd', 'hl']], [[0, 1, 'h', 1], [1, 2, 'h', 1], [2, 3, 'h', 1], [3, 0, 'h', 1]], 12) + cap(120, 64, 'cycle', 'hh'),
  /* Weighted */ () => gr(P5, [[0, 1, '', 1, '4'], [0, 2, '', 1, '1'], [1, 3, '', 1, '2'], [2, 3, '', 1, '6'], [3, 4, '', 1, '3']], 12),
  /* Degree */ () => gr([[120, 62, 'v', 'hl'], [40, 28, 'a'], [40, 96, 'b'], [200, 28, 'c'], [200, 96, 'd']], [[1, 0, 'a', 1], [2, 0, 'a', 1], [0, 3, 'h', 1], [0, 4, 'h', 1]], 13) + T(120, 127, 'in-degree 2 · out-degree 2', 's m', 'm'),
  /* Adjacency list */ () => gr([[24, 20, 'a'], [24, 62, 'b'], [24, 104, 'c']], [[0, 1, '', 1], [0, 2, '', 1], [1, 2, '', 1]], 11) + bx(80, 8, 24, 24, 'a') + bx(108, 8, 28, 24, 'b', 'a') + bx(138, 8, 28, 24, 'c', 'a') + bx(80, 50, 24, 24, 'b') + bx(108, 50, 28, 24, 'c', 'a') + bx(80, 92, 24, 24, 'c') + cap(200, 64, 'a list per vertex', 'hh'),
  /* Adjacency matrix */ () => ['', 'a', 'b', 'c'].map((h, i) => T(60 + i * 28, 18, h, 'b', 'm')).join('') + [['a', 0, 1, 1], ['b', 0, 0, 1], ['c', 0, 0, 0]].map((r, j) => T(34, 38 + j * 26, r[0], 'b', 'm') + [1, 2, 3].map(i => bx(46 + i * 28, 22 + j * 26, 28, 24, String(r[i]), r[i] ? 'a' : '')).join('')).join('') + cap(120, 118, 'V × V table: cell [u][v] = edge?', 'hh'),
  /* Sparse/dense */ () => gr([[30, 34], [90, 34], [30, 90], [90, 90]], [[0, 1], [1, 3]], 10) + gr([[150, 34], [210, 34], [150, 90], [210, 90]], [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]], 10) + cap(60, 116, 'sparse'),
  /* TRA library */ () => R(60, 10, 120, 102, 'a') + T(120, 26, 'Vertex', 'b', 'm') + ['label  "a"', 'colour WHITE', 'index  0', 'weight 0.0'].map((t, i) => T(76, 48 + i * 17, t, 'm')).join('')
],
f23: [
  /* DFS */ () => gr([[120, 20, '1', 'gr'], [60, 60, '2', 'gr'], [180, 60, '4', 'gr'], [30, 100, '3', 'gr']], [[0, 1, 'h', 1], [1, 3, 'h', 1], [0, 2, 'h', 1]], 12) + cap(180, 100, 'deep first, then back up', 'hh'),
  /* Colours */ () => N(40, 52, 'W', '', 16) + N(120, 52, 'G', 'gr', 16) + N(200, 52, 'B', 'k', 16) + T(40, 86, 'WHITE', 's', 'm') + T(40, 100, 'not visited', 's', 'm') + T(120, 86, 'GRAY', 's', 'm') + T(120, 100, 'on the stack', 's', 'm') + T(200, 86, 'BLACK', 's', 'm') + T(200, 100, 'finished', 's', 'm'),
  /* Tree edge */ () => gr([[50, 56, 'v', 'gr'], [190, 56, 'w']], [[0, 1, 'g', 1]], 14) + cap(120, 40, 'to a WHITE vertex', 'gg') + cap(120, 100, 'tree edge: DFS follows it', 'gg'),
  /* Back edge */ () => gr([[90, 16, 'a', 'gr'], [90, 66, 'b', 'gr'], [90, 116, 'c', 'gr']], [[0, 1, '', 1], [1, 2, '', 1], [2, 0, 'r', 1, null, 0, 0, 46]], 11) + T(130, 56, 'back edge: c → a', 's rr') + T(130, 72, 'a is GRAY (on the stack)', 's rr') + T(130, 88, 'so there is a cycle', 's rr'),
  /* Forward edge */ () => gr([[90, 16, 'a', 'k'], [90, 66, 'b', 'k'], [90, 116, 'c', 'k']], [[0, 1, '', 1], [1, 2, '', 1], [0, 2, 'h', 1, null, 0, 0, -46]], 11) + T(130, 56, 'forward edge: a → c', 's hh') + T(130, 72, 'c is a descendant of a', 's hh') + T(130, 88, 'already BLACK', 's'),
  /* Cross edge */ () => gr([[120, 16, 'a', 'k'], [60, 58, 'b', 'k'], [180, 58, 'c', 'k'], [60, 100, 'd', 'k']], [[0, 1, '', 1], [0, 2, '', 1], [1, 3, '', 1], [2, 3, 'h', 1]], 12) + T(236, 102, 'cross edge', 's hh', 'e') ,
  /* Pre/post */ () => gr([[120, 20, 'a'], [60, 70, 'b'], [180, 70, 'c']], [[0, 1, '', 1], [0, 2, '', 1]], 12) + T(140, 24, 'pre 1 · post 6', 's m') + T(60, 98, 'pre 2 · post 3', 's m', 'm') + T(180, 98, 'pre 4 · post 5', 's m', 'm'),
  /* DAG */ () => gr([[30, 62, 'a'], [100, 26, 'b'], [100, 98, 'c'], [170, 62, 'd'], [214, 62, 'e']], [[0, 1, '', 1], [0, 2, '', 1], [1, 3, '', 1], [2, 3, '', 1], [3, 4, '', 1]], 12) + cap(120, 118, 'no cycles'),
  /* Topological */ () => gr([[24, 86, 'a'], [72, 86, 'b'], [120, 86, 'c'], [168, 86, 'd'], [216, 86, 'e']], [], 11) + [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4]].map(function (p) { var x1 = 24 + p[0] * 48, x2 = 24 + p[1] * 48, h = 14 + (p[1] - p[0]) * 16; return PA('M' + (x1 + 6) + ',75 Q' + (x1 + x2) / 2 + ',' + (75 - h * 1.6) + ' ' + (x2 - 6) + ',73', 'a', 'C'); }).join('') + cap(120, 120, 'every edge points to the right', 'hh'),
  /* Partial order */ () => gr([[120, 100, 'x'], [60, 60, 'y'], [180, 60, 'z'], [120, 20, 'w']], [[0, 1, '', 1], [0, 2, '', 1], [1, 3, '', 1], [2, 3, '', 1]], 12) + cap(210, 106, 'y, z: no order', 's'),
  /* Component */ () => gr([[40, 40, 'a'], [90, 40, 'b'], [65, 88, 'c']], [[0, 1], [1, 2], [0, 2]], 11) + gr([[160, 40, 'd'], [210, 70, 'e']], [[0, 1]], 11) + '<rect x="18" y="16" width="96" height="94" rx="14" class="ln a d" fill="none"/><rect x="138" y="16" width="84" height="76" rx="14" class="ln h d" fill="none"/>' + cap(120, 118, 'two components'),
  /* Reachable */ () => gr([[24, 62, 'u', 'hl'], [80, 26], [80, 98], [140, 62], [200, 62, 'v', 'ok']], [[0, 1, 'g', 1], [1, 3, 'g', 1], [3, 4, 'g', 1], [0, 2, '', 1]], 12) + cap(120, 118, 'path from u to v: v is reachable', 'gg'),
  /* Free tree */ () => gr([[120, 20, 'a'], [60, 60, 'b'], [180, 60, 'c'], [30, 100, 'd'], [90, 100, 'e']], [[0, 1], [0, 2], [1, 3], [1, 4]], 12) + cap(200, 104, '5 vertices, 4 edges'),
  /* Rooted tree */ () => gr([[120, 18, 'root', 'hl'], [60, 62, 'b'], [180, 62, 'c'], [30, 104, 'd'], [90, 104, 'e']], [[0, 1, '', 1], [0, 2, '', 1], [1, 3, '', 1], [1, 4, '', 1]], 13)
],
f24: [
  /* Strongly connected */ () => gr([[60, 62, 'a'], [120, 24, 'b'], [180, 62, 'c'], [120, 100, 'd']], [[0, 1, 'h', 1], [1, 2, 'h', 1], [2, 3, 'h', 1], [3, 0, 'h', 1], [1, 3, 'a', 1]], 12) + cap(120, 126, 'every vertex reaches every other', 'hh'),
  /* SCC */ () => gr([[34, 34, 'a'], [80, 34, 'b'], [57, 84, 'c'], [160, 34, 'd'], [160, 90, 'e']], [[0, 1, '', 1], [1, 2, '', 1], [2, 0, '', 1], [1, 3, '', 1], [3, 4, '', 1], [4, 3, '', 1]], 11) + '<rect x="12" y="12" width="92" height="96" rx="14" class="ln a d" fill="none"/><rect x="136" y="12" width="48" height="108" rx="14" class="ln h d" fill="none"/>' + cap(214, 64, '2 SCCs', 'hh'),
  /* Semiconnected */ () => gr([[30, 62, 'a'], [90, 62, 'b'], [150, 62, 'c'], [210, 62, 'd']], [[0, 1, '', 1], [1, 2, '', 1], [2, 3, '', 1]], 12) + cap(120, 100, 'one direction is enough for every pair', 'hh'),
  /* Weakly */ () => gr([[40, 40, 'a'], [120, 40, 'b'], [200, 40, 'c'], [80, 92, 'd']], [[0, 1, '', 1], [2, 1, '', 1], [3, 1, '', 1]], 12) + cap(120, 118, 'connected if arrows are ignored'),
  /* Reversed */ () => gr([[24, 30, 'a'], [90, 30, 'b'], [57, 92, 'c']], [[0, 1, '', 1], [1, 2, '', 1]], 11) + arrow(106, 62, 134, 62, 'h') + gr([[150, 30, 'a'], [216, 30, 'b'], [183, 92, 'c']], [[1, 0, '', 1], [2, 1, '', 1]], 11) + cap(120, 118, 'every edge turned around', 'hh'),
  /* Finishing time */ () => gr([[120, 22, 'a'], [60, 70, 'b'], [180, 70, 'c']], [[0, 1, '', 1], [0, 2, '', 1]], 13) + T(150, 18, 'finish 6', 's hh') + T(14, 76, 'finish 3', 's hh') + T(190, 100, 'finish 5', 's hh') + cap(120, 118, 'time the vertex turns BLACK'),
  /* Component graph */ () => '<ellipse cx="40" cy="62" rx="30" ry="24" class="bx a"/><ellipse cx="120" cy="62" rx="30" ry="24" class="bx h"/><ellipse cx="200" cy="62" rx="30" ry="24" class="bx g"/>' + T(40, 66, 'C1', 'b', 'm') + T(120, 66, 'C2', 'b', 'm') + T(200, 66, 'C3', 'b', 'm') + arrow(72, 62, 86, 62) + arrow(152, 62, 166, 62) + cap(120, 112, 'one vertex per SCC: always a DAG', 'hh'),
  /* Kosaraju */ () => bx(8, 40, 64, 44, '', 'a') + T(40, 58, '1 DFS on G', 's', 'm') + T(40, 72, 'finish order', 's', 'm') + arrow(74, 62, 86, 62) + bx(88, 40, 64, 44, '', 'h') + T(120, 58, '2 reverse', 's', 'm') + T(120, 72, 'the edges', 's', 'm') + arrow(154, 62, 166, 62) + bx(168, 40, 64, 44, '', 'g') + T(200, 58, '3 DFS on Gᵀ', 's', 'm') + T(200, 72, 'trees = SCCs', 's', 'm')
],
f31: [
  /* Weighted path length */ () => gr([[24, 62, 's'], [96, 62, 'a'], [168, 62, 'b'], [216, 62, 't']], [[0, 1, 'g', 1, '4'], [1, 2, 'g', 1, '2'], [2, 3, 'g', 1, '5']], 12) + cap(120, 100, 'length = 4 + 2 + 5 = 11', 'gg') + cap(120, 114, '(not 3 edges)'),
  /* Shortest path */ () => gr([[24, 62, 's'], [100, 24, 'a'], [100, 100, 'b'], [200, 62, 't']], [[0, 1, 'g', 1, '1'], [1, 3, 'g', 1, '2'], [0, 2, '', 1, '4'], [2, 3, '', 1, '3']], 12) + cap(120, 118, 'smallest sum: 3 beats 7', 'gg'),
  /* Single source */ () => gr([[120, 22, 's', 'hl'], [50, 70, 'a'], [120, 100, 'b'], [190, 70, 'c']], [[0, 1, 'a', 1], [0, 2, 'a', 1], [0, 3, 'a', 1]], 12) + cap(210, 112, 's to everyone', 'aa'),
  /* Distance */ () => gr([[30, 62, 's'], [110, 62, 'a'], [190, 62, 'z']], [[0, 1, 'g', 1, '3']], 12) + T(110, 40, 'd = 3', 's gg', 'm') + T(190, 90, 'd(s,z) = ∞', 's rr', 'm') + cap(120, 116, 'unreachable: infinity'),
  /* Relaxation */ () => gr([[30, 40, 'u', 'ok'], [200, 40, 'v']], [[0, 1, 'a', 1, '2']], 12) + T(30, 66, 'd = 5', 's m', 'm') + T(200, 66, 'd = 9', 's m', 'm') + bx(40, 82, 160, 26, '5 + 2 < 9  →  d[v] = 7', 'h'),
  /* Settled */ () => gr([[30, 62, 's', 'ok'], [90, 28, 'a', 'ok'], [90, 98, 'b'], [160, 62, 'c'], [214, 62, 'd']], [[0, 1, '', 1], [0, 2, '', 1], [1, 3, '', 1], [2, 3, '', 1], [3, 4, '', 1]], 12) + cap(70, 118, 'green: final', 'gg'),
  /* Dijkstra */ () => ['s', 'a', 'b', 'c'].map((t, i) => bx(66 + i * 36, 8, 36, 20, t, 'a')).join('') + [[0, '∞', '∞', '∞'], [0, 4, 1, '∞'], [0, 3, '1', 5], [0, 3, 1, 4]].map((r, j) => r.map((v, i) => bx(66 + i * 36, 34 + j * 22, 36, 20, String(v), j === 3 ? 'g' : '')).join('')).join('') + cap(32, 48, 'init', '') + cap(32, 70, 'round 1') + cap(32, 92, 'round 2') + cap(32, 114, 'final', 'gg'),
  /* Negative */ () => gr([[120, 22, 'a'], [60, 92, 'b'], [180, 92, 'c']], [[0, 1, 'r', 1, '1'], [1, 2, 'r', 1, '−4', 0, 10], [2, 0, 'r', 1, '2']], 12) + cap(120, 70, 'sum −1 < 0', 'rr') + cap(120, 118, 'negative cycle: no shortest path', 'rr'),
  /* Bellman-Ford */ () => ['round 1', 'round 2', 'round 3'].map((t, i) => bx(20 + i * 74, 22, 66, 40, '', 'a') + T(53 + i * 74, 38, t, 's', 'm') + T(53 + i * 74, 52, 'all edges', 's', 'm')).join('') + cap(120, 90, 'n − 1 rounds, then one more:', '') + cap(120, 106, 'if it still improves → negative cycle', 'rr'),
  /* Priority queue */ () => gr([[120, 20, '1', 'hl'], [70, 62, '4'], [170, 62, '3'], [40, 102, '7'], [100, 102, '9'], [150, 102, '8']], [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5]], 13) + cap(214, 20, 'poll →', 'hh'),
  /* Predecessor */ () => gr([[24, 62, 's'], [88, 62, 'a'], [152, 62, 'b'], [216, 62, 't']], [[0, 1, '', 1], [1, 2, '', 1], [2, 3, '', 1]], 12) + [0, 1, 2].map(i => PA('M' + (216 - i * 64 - 4) + ',48 q-30,-26 -56,0', 'h', 'H')).join('') + cap(120, 108, 'pred[t] = b, pred[b] = a, pred[a] = s', 'hh')
],
f32: [
  /* All pairs */ () => ['a', 'b', 'c'].map((t, i) => T(66 + i * 34, 18, t, 'b', 'm') + T(40, 44 + i * 26, t, 'b', 'm')).join('') + [0, 1, 2].map(j => [0, 1, 2].map(i => bx(50 + i * 34, 28 + j * 26, 34, 24, i === j ? '0' : '?', i === j ? '' : 'a')).join('')).join('') + cap(180, 70, 'every pair', 'hh'),
  /* Intermediate */ () => gr([[30, 62, 'i'], [120, 62, 'k', 'hl'], [210, 62, 'j']], [[0, 1, 'h', 1], [1, 2, 'h', 1]], 13) + cap(120, 30, 'k is an intermediate vertex', 'hh') + cap(120, 100, 'i → k → j'),
  /* Recurrence */ () => [0, 1, 2, 3].map(j => [0, 1, 2, 3].map(i => bx(70 + i * 24, 14 + j * 22, 24, 22, '', i === 2 && j === 1 ? 'g' : i === 2 || j === 1 ? 'h' : '')).join('')).join('') + T(66, 80, 'k', 'hh b', 'e') + cap(188, 112, 'D[i][j] = min(D[i][j], D[i][k] + D[k][j])', 'hh').replace('text-anchor="middle"', 'text-anchor="middle"'),
  /* Distance matrix */ () => [['0', '4', '∞'], ['∞', '0', '2'], ['1', '∞', '0']].map((r, j) => r.map((v, i) => bx(54 + i * 44, 14 + j * 28, 44, 28, v, i === j ? 'g' : v === '∞' ? 'r' : 'a')).join('')).join('') + cap(120, 112, 'D[i][j]: best known distance', 'hh'),
  /* Closure */ () => gr([[30, 34, 'a'], [90, 34, 'b'], [60, 90, 'c']], [[0, 1, '', 1], [1, 2, '', 1]], 11) + arrow(110, 62, 134, 62, 'h') + gr([[150, 34, 'a'], [210, 34, 'b'], [180, 90, 'c']], [[0, 1, '', 1], [1, 2, '', 1], [0, 2, 'h', 1]], 11) + cap(120, 118, 'new edge: c is reachable from a', 'hh'),
  /* Time */ () => '<path d="M70,50 l60,-24 h60 l-60,24 z" class="bx a"/><path d="M70,50 v52 h60 v-52 z" class="bx"/><path d="M130,50 l60,-24 v52 l-60,24 z" class="bx h"/>' + T(100, 80, 'V', 'b', 'm') + T(160, 94, 'V', 'b', 'm') + T(194, 24, 'V', 'b', 'm') + cap(120, 118, 'three loops over V: Θ(V³)', 'hh')
],
f33: [
  /* Subgraph */ () => gr([[34, 34, 'a'], [100, 34, 'b'], [34, 90, 'c'], [100, 90, 'd']], [[0, 1], [0, 2], [1, 3], [2, 3]], 11) + arrow(120, 62, 140, 62, 'h') + gr([[156, 34, 'a'], [220, 34, 'b'], [156, 90, 'c']], [[0, 1], [0, 2]], 11),
  /* Connected */ () => gr(P5, [[0, 1], [0, 2], [1, 3], [3, 4]], 12) + cap(120, 118, 'a path between any two vertices'),
  /* Tree */ () => gr([[120, 20, 'a'], [60, 62, 'b'], [180, 62, 'c'], [30, 102, 'd'], [90, 102, 'e']], [[0, 1], [0, 2], [1, 3], [1, 4]], 12) + cap(200, 104, 'V − 1 edges, no cycle'),
  /* Spanning tree */ () => gr([[34, 30, 'a'], [120, 20, 'b'], [206, 30, 'c'], [60, 96, 'd'], [180, 96, 'e']], [[0, 1, 'g'], [1, 2, 'g'], [0, 3, 'g'], [3, 4, ''], [2, 4, 'g'], [1, 4, ''], [1, 3, '']], 12) + cap(120, 118, 'all vertices, V − 1 edges (green)', 'gg'),
  /* MST */ () => gr([[34, 30, 'a'], [120, 20, 'b'], [206, 30, 'c'], [60, 96, 'd'], [180, 96, 'e']], [[0, 1, 'g', 0, '1'], [1, 2, 'g', 0, '2'], [0, 3, 'g', 0, '3'], [3, 4, '', 0, '7'], [2, 4, 'g', 0, '4'], [1, 4, '', 0, '9', 10, 10], [1, 3, '', 0, '8', 10, 4]], 12) + cap(120, 118, 'total 1 + 2 + 3 + 4 = 10 (smallest)', 'gg'),
  /* Cut */ () => gr([[30, 30, 'a'], [30, 94, 'b'], [100, 62, 'c'], [150, 30, 'd'], [150, 94, 'e'], [210, 62, 'f']], [[0, 2], [1, 2], [2, 3, 'h'], [2, 4, 'h'], [3, 5], [4, 5]], 11) + '<line x1="126" y1="6" x2="126" y2="118" class="ln r d"/>' + cap(60, 116, 'S') + cap(190, 116, 'V \\ S') + T(132, 14, 'cut', 's rr'),
  /* Cut property */ () => gr([[30, 30, 'a'], [30, 94, 'b'], [100, 62, 'c'], [150, 30, 'd'], [150, 94, 'e']], [[0, 2], [1, 2], [2, 3, 'g', 0, '2'], [2, 4, 'h', 0, '5']], 11) + '<line x1="126" y1="6" x2="126" y2="118" class="ln r d"/>' + cap(120, 118, 'lightest crossing edge is safe', 'gg'),
  /* Kruskal */ () => ['1 a-b', '2 b-c', '3 a-d', '4 c-e', '7 d-e'].map((t, i) => bx(10, 8 + i * 22, 88, 20, t, i < 4 ? 'g' : 'r')).join('') + cap(176, 30, 'sorted edges', 'hh') + cap(176, 56, 'take it if it joins', '') + cap(176, 70, 'two components', '') + cap(176, 100, 'last: cycle, skip', 'rr'),
  /* Prim */ () => gr([[50, 30, 'a', 'ok'], [110, 62, 'b', 'ok'], [180, 30, 'c'], [180, 96, 'd'], [50, 96, 'e']], [[0, 1, 'g'], [1, 2, 'h'], [1, 3], [1, 4], [0, 4]], 12) + cap(120, 118, 'the tree grows by the lightest edge out', 'hh'),
  /* Union–find */ () => gr([[40, 30, 'a'], [20, 80, 'b'], [66, 80, 'c']], [[1, 0, '', 1], [2, 0, '', 1]], 11) + gr([[150, 30, 'd'], [150, 80, 'e']], [[1, 0, '', 1]], 11) + arrow(80, 36, 130, 36, 'h') + cap(120, 118, 'find(x) = the root · union joins roots', 'hh'),
  /* Greedy */ () => [0, 1, 2].map(i => bx(14 + i * 76, 38, 62, 28, ['best now', 'best now', 'best now'][i], 'g')).join('') + [0, 1].map(i => arrow(78 + i * 76, 52, 88 + i * 76, 52)).join('') + cap(120, 96, 'never reconsidered', 'hh')
],
f34: [
  /* BFS */ () => '<circle cx="120" cy="62" r="20" class="bx a"/><circle cx="120" cy="62" r="42" class="ln d"/><circle cx="120" cy="62" r="60" class="ln d"/>' + T(120, 66, 's', 'b', 'm') + T(120, 33, '1', 'b', 'm') + T(120, 15, '2', 'b', 'm') + cap(200, 100, 'layer by layer', 'hh'),
  /* Queue */ () => cells(['d', 'c', 'b', 'a'], 60, 46, 30, 30, { 3: 'h' }) + arrow(196, 61, 224, 61, 'a').replace('', '') + T(40, 40, 'in →', 's hh', 'm') + T(210, 40, 'out', 's aa', 'm') + cap(120, 100, 'first in, first out'),
  /* Level */ () => gr([[120, 20, 's', 'hl'], [60, 60, 'a'], [180, 60, 'b'], [30, 100, 'c'], [90, 100, 'd']], [[0, 1], [0, 2], [1, 3], [1, 4]], 12) + T(232, 24, 'level 0', 'hh b', 'e') + T(232, 64, 'level 1', 'hh b', 'e') + T(232, 104, 'level 2', 'hh b', 'e'),
  /* Unweighted shortest */ () => gr([[24, 62, 's'], [84, 26, 'a'], [84, 98, 'b'], [150, 62, 'c'], [214, 62, 't']], [[0, 1, 'g'], [0, 2], [1, 3, 'g'], [2, 3], [3, 4, 'g']], 12) + cap(120, 118, 'fewest edges: 3', 'gg'),
  /* Bipartite */ () => gr([[50, 24, 'a', 'hl'], [50, 62, 'b', 'hl'], [50, 100, 'c', 'hl'], [190, 24, 'x', 'ok'], [190, 62, 'y', 'ok'], [190, 100, 'z', 'ok']], [[0, 3], [0, 4], [1, 4], [2, 4], [2, 5]], 12) + cap(120, 118, 'edges only between the groups'),
  /* Two-colouring */ () => gr([[40, 62, '1', 'hl'], [100, 26, '2', 'ok'], [100, 98, '2', 'ok'], [160, 62, '1', 'hl'], [210, 62, '2', 'ok']], [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4]], 12) + cap(120, 118, 'neighbours get opposite colours', 'hh'),
  /* Colour when queued */ () => gr([[40, 40, 'a', 'k'], [110, 40, 'b', 'gr'], [180, 40, 'c', 'gr'], [110, 96, 'd']], [[0, 1, '', 1], [0, 2, '', 1], [0, 3, '', 1]], 12) + cap(160, 20, 'GRAY = already in the queue', 'hh') + cap(120, 118, 'so no vertex enters twice')
],
f35: [
  /* Articulation point */ () => gr([[30, 40, 'a'], [30, 90, 'b'], [100, 62, 'c', 'hl'], [170, 40, 'd'], [170, 90, 'e']], [[0, 1], [0, 2], [1, 2], [2, 3], [2, 4], [3, 4]], 11) + cap(120, 118, 'remove c: the graph falls apart', 'rr'),
  /* Bridge */ () => gr([[30, 40, 'a'], [30, 90, 'b'], [100, 62, 'c'], [160, 62, 'd'], [210, 40, 'e'], [210, 90, 'f']], [[0, 1], [0, 2], [1, 2], [2, 3, 'r'], [3, 4], [3, 5], [4, 5]], 11) + cap(130, 118, 'remove edge c–d: two parts', 'rr'),
  /* 2-connected */ () => gr([[60, 62, 'a'], [120, 24, 'b'], [180, 62, 'c'], [120, 100, 'd']], [[0, 1], [1, 2], [2, 3], [3, 0], [1, 3]], 12) + cap(120, 118, 'two separate paths between any pair', 'gg'),
  /* DFS tree */ () => gr([[120, 20, '1'], [60, 60, '2'], [180, 60, '4'], [60, 102, '3']], [[0, 1, 'g'], [1, 3, 'g'], [0, 2, 'g'], [3, 0, 'r d']], 12) + T(236, 112, 'dashed = back edge', 's rr', 'e'),
  /* num */ () => gr([[120, 20, '1'], [60, 60, '2'], [180, 60, '5'], [30, 102, '3'], [90, 102, '4']], [[0, 1], [0, 2], [1, 3], [1, 4]], 12) + cap(120, 120, 'num = order of discovery'),
  /* low */ () => gr([[120, 20, '1'], [60, 60, '2'], [30, 102, '3'], [100, 102, '4']], [[0, 1, 'g'], [1, 2, 'g'], [1, 3, 'g'], [2, 0, 'h d']], 12) + T(150, 62, 'low[3] = 1', 's hh') + T(150, 78, 'low[4] = 2', 's m') + cap(120, 120, 'highest vertex reachable'),
  /* Articulation test */ () => bx(20, 30, 200, 32, 'low[w] ≥ num[u]', 'h') + cap(120, 84, 'child w cannot get above u', '') + cap(120, 100, '→ u is an articulation point', 'rr'),
  /* Bridge test */ () => bx(20, 30, 200, 32, 'low[w] > num[u]', 'h') + cap(120, 84, 'strictly: w cannot even reach u', '') + cap(120, 100, '→ edge u–w is a bridge', 'rr'),
  /* Connectivity */ () => gr([[30, 62, 'a'], [100, 26, 'b'], [100, 98, 'c'], [170, 62, 'd']], [[0, 1], [0, 2], [1, 3], [2, 3]], 12) + cap(120, 118, 'k = smallest set whose removal disconnects', '')
],
f41: [
  /* Matching */ () => gr([[50, 22, 'a'], [50, 62, 'b'], [50, 102, 'c'], [190, 22, 'x'], [190, 62, 'y'], [190, 102, 'z']], [[0, 3, 'g'], [1, 4, 'g'], [1, 3], [2, 4], [2, 5, 'g']], 12) + cap(120, 120, 'no two chosen edges share a vertex', 'gg'),
  /* Matched/free */ () => gr([[50, 30, 'a', 'ok'], [50, 80, 'b'], [190, 30, 'x', 'ok'], [190, 80, 'y']], [[0, 2, 'g'], [1, 3, '']], 12) + cap(120, 116, 'green: matched · plain: free', ''),
  /* Maximum */ () => gr([[50, 22, 'a'], [50, 62, 'b'], [50, 102, 'c'], [190, 22, 'x'], [190, 62, 'y'], [190, 102, 'z']], [[0, 3, 'g'], [1, 4, 'g'], [2, 5, 'g']], 12) + cap(120, 120, 'as many edges as possible', 'gg'),
  /* Perfect */ () => gr([[50, 30, 'a', 'ok'], [50, 90, 'b', 'ok'], [190, 30, 'x', 'ok'], [190, 90, 'y', 'ok']], [[0, 2, 'g'], [1, 3, 'g']], 12) + cap(120, 118, 'every vertex is matched', 'gg'),
  /* Alternating */ () => gr([[20, 62, 'a'], [70, 62, 'b'], [120, 62, 'c'], [170, 62, 'd'], [220, 62, 'e']], [[0, 1, ''], [1, 2, 'g'], [2, 3, ''], [3, 4, 'g']], 11) + cap(120, 100, 'non-matching, matching, non-matching, …', ''),
  /* Augmenting */ () => gr([[20, 62, 'a', 'hl'], [70, 62, 'b'], [120, 62, 'c'], [170, 62, 'd'], [220, 62, 'e', 'hl']], [[0, 1, 'h'], [1, 2, 'g'], [2, 3, 'h'], [3, 4, 'g'], [3, 4, '']], 11) + cap(120, 100, 'starts and ends at free vertices', 'hh') + cap(120, 114, 'flip it: one more edge'),
  /* Berge */ () => bx(20, 28, 200, 30, 'no augmenting path', 'a') + arrow(120, 60, 120, 76, 'g') + bx(20, 78, 200, 30, 'matching is maximum', 'g'),
  /* Hall */ () => gr([[50, 30, 'a'], [50, 62, 'b'], [50, 94, 'c'], [190, 22, 'x'], [190, 62, 'y'], [190, 102, 'z']], [[0, 3], [1, 3], [1, 4], [2, 4], [2, 5]], 11) + '<rect x="30" y="14" width="40" height="54" rx="10" class="ln h d" fill="none"/>' + cap(110, 116, '|S| ≤ |neighbours of S|', 'hh'),
  /* Matching as flow */ () => gr([[16, 62, 's'], [76, 30, 'a'], [76, 94, 'b'], [150, 30, 'x'], [150, 94, 'y'], [214, 62, 't']], [[0, 1, 'a', 1], [0, 2, 'a', 1], [1, 3, '', 1], [2, 4, '', 1], [1, 4, '', 1], [3, 5, 'a', 1], [4, 5, 'a', 1]], 11) + cap(120, 120, 'every capacity is 1', 'aa')
],
f42: [
  /* Flow network */ () => gr([[20, 62, 's'], [90, 24, 'a'], [90, 100, 'b'], [166, 62, 'c'], [220, 62, 't']], [[0, 1, 'a', 1, '5', -4, -2], [0, 2, 'a', 1, '3', -4, 8], [1, 3, 'a', 1, '4', 2, -2], [2, 3, 'a', 1, '4', 2, 10], [3, 4, 'a', 1, '6']], 12),
  /* Capacity */ () => gr([[40, 62, 'u'], [200, 62, 'v']], [[0, 1, 'a', 1, 'c = 7']], 14) + cap(120, 96, 'at most 7 units pass', 'aa'),
  /* Flow */ () => gr([[20, 62, 's'], [100, 26, 'a'], [100, 98, 'b'], [180, 62, 't']], [[0, 1, 'g', 1, '3/5', -6, -2], [0, 2, 'g', 1, '2/3', -6, 10], [1, 3, 'g', 1, '3/4', 6, -2], [2, 3, 'g', 1, '2/4', 6, 10]], 12) + cap(120, 120, 'flow / capacity · in = out', 'gg'),
  /* Value */ () => gr([[40, 62, 's'], [120, 62, 'a'], [200, 62, 't']], [[0, 1, 'g', 1, '5'], [1, 2, 'g', 1, '5']], 13) + cap(120, 100, 'value = flow leaving s = 5', 'gg'),
  /* Max flow */ () => gr([[20, 62, 's'], [100, 26, 'a'], [100, 98, 'b'], [180, 62, 't']], [[0, 1, 'g', 1, '5/5', -6, -2], [0, 2, 'g', 1, '3/3', -6, 10], [1, 3, 'g', 1, '4/4', 6, -2], [2, 3, 'g', 1, '4/4', 6, 10], [1, 2, '', 1, '1/1']], 12) + cap(120, 120, 'no more flow fits: maximum', 'gg'),
  /* Residual capacity */ () => gr([[40, 50, 'u'], [200, 50, 'v']], [[0, 1, 'g', 1, 'c 7 · f 3']], 14) + cap(120, 82, 'forward: 7 − 3 = 4 left', 'gg') + cap(120, 98, 'backward: 3 can be cancelled', 'hh'),
  /* Residual graph */ () => gr([[30, 40, 's'], [120, 40, 'a'], [210, 40, 't']], [[0, 1, 'g', 1, '2'], [1, 2, 'g', 1, '1']], 12) + '<path d="M120,56 Q75,86 36,56" class="ln h" marker-end="' + MK('H') + '"/><path d="M210,56 Q165,86 126,56" class="ln h" marker-end="' + MK('H') + '"/>' + cap(120, 112, 'orange: reverse edges (flow to cancel)', 'hh'),
  /* Augmenting path */ () => gr([[20, 62, 's', 'hl'], [90, 26, 'a'], [90, 98, 'b'], [160, 62, 'c'], [214, 62, 't', 'hl']], [[0, 1, 'h', 1, '4'], [1, 3, 'h', 1, '2'], [3, 4, 'h', 1, '3'], [0, 2, '', 1], [2, 3, '', 1]], 12) + cap(120, 118, 'bottleneck = smallest = 2', 'hh'),
  /* Edmonds-Karp */ () => bx(8, 40, 64, 40, '', 'a') + T(40, 58, 'BFS finds', 's', 'm') + T(40, 72, 'shortest path', 's', 'm') + arrow(74, 60, 86, 60) + bx(88, 40, 64, 40, '', 'h') + T(120, 58, 'push the', 's', 'm') + T(120, 72, 'bottleneck', 's', 'm') + arrow(154, 60, 166, 60) + bx(168, 40, 64, 40, '', 'g') + T(200, 58, 'repeat until', 's', 'm') + T(200, 72, 'no path', 's', 'm') + cap(120, 106, 'O(V · E²)', 'hh'),
  /* s-t cut */ () => gr([[20, 62, 's'], [90, 28, 'a'], [90, 96, 'b'], [166, 62, 'c'], [220, 62, 't']], [[0, 1, 'a', 1, '5'], [0, 2, 'a', 1, '3'], [1, 3, 'a', 1, '4'], [2, 3, 'a', 1, '4'], [3, 4, 'a', 1, '6']], 12) + '<line x1="128" y1="6" x2="128" y2="118" class="ln r d"/>' + cap(128, 118, 'capacity 4 + 4 = 8', 'rr'),
  /* Max-flow min-cut */ () => bx(14, 40, 92, 36, 'max flow', 'g') + T(120, 63, '=', 'b', 'm') + bx(134, 40, 92, 36, 'min cut', 'r') + cap(120, 100, 'always equal', 'hh'),
  /* Edge-disjoint */ () => gr([[24, 62, 's'], [100, 24, 'a'], [100, 100, 'b'], [210, 62, 't']], [[0, 1, 'g', 1], [1, 3, 'g', 1], [0, 2, 'h', 1], [2, 3, 'h', 1]], 12) + cap(120, 120, '2 paths, no shared edge = flow 2', 'hh')
],
f43: [
  /* Brute force */ () => gr([[120, 14, ''], [60, 52, ''], [180, 52, ''], [30, 92, ''], [90, 92, ''], [150, 92, ''], [210, 92, '']], [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]], 9) + cap(120, 118, 'try every leaf', 'hh'),
  /* Greedy */ () => ['25', '10', '10', '5'].map((v, i) => R(20 + i * 52, 30, 44, 44, i < 3 ? 'g' : '')).join('') + ['25', '10', '10', '5'].map((v, i) => T(42 + i * 52, 57, v, 'b', 'm')).join('') + cap(120, 96, 'take the biggest coin that fits', 'hh'),
  /* D&C */ () => bx(80, 6, 80, 22, 'problem') + arrow(100, 30, 60, 50) + arrow(140, 30, 180, 50) + bx(20, 52, 80, 22, 'part 1', 'a') + bx(140, 52, 80, 22, 'part 2', 'a') + cap(120, 96, 'independent parts', 'hh') + cap(120, 110, 'solved recursively'),
  /* DP */ () => cells(['1', '1', '2', '3', '5'], 40, 40, 32, 30, { 4: 'g' }) + cap(120, 90, 'a table of sub-answers', 'hh') + cap(120, 106, 'small answers build big ones'),
  /* Optimal substructure */ () => bx(60, 8, 120, 28, 'best solution', 'g') + bx(30, 56, 80, 28, 'best part', 'g') + bx(130, 56, 80, 28, 'best part', 'g') + arrow(110, 36, 80, 54) + arrow(130, 36, 160, 54) + cap(120, 106, 'contains optimal sub-solutions', 'hh'),
  /* Overlapping */ () => gr([[120, 18, 'f5'], [76, 52, 'f4'], [164, 52, 'f3', 'hl'], [44, 92, 'f3', 'hl'], [108, 92, 'f2'], [196, 92, 'f2']], [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5]], 14) + cap(120, 118, 'f3 is computed twice', 'hh'),
  /* Backtracking */ () => gr([[120, 16, ''], [60, 52, ''], [180, 52, ''], [30, 92, ''], [90, 92, '✗', 'hl'], [150, 92, ''], [210, 92, '✓', 'ok']], [[0, 1], [0, 2], [1, 3], [1, 4, 'r'], [2, 5], [2, 6, 'g']], 11) + cap(120, 118, 'dead end: step back, try another', 'hh'),
  /* Decision tree */ () => gr([[120, 18, 'a&lt;b?'], [60, 60, 'b&lt;c?'], [180, 60, 'a&lt;c?'], [30, 102, '·'], [90, 102, '·'], [150, 102, '·'], [210, 102, '·']], [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]], 15) + cap(120, 126, 'one run = one path to a leaf', 'hh'),
  /* Lower bound */ () => bx(14, 40, 100, 38, 'n! leaves', 'a') + arrow(116, 59, 130, 59) + bx(132, 40, 100, 38, 'height ≥ log n!', 'h') + cap(120, 100, '= Ω(n log n) comparisons', 'hh'),
  /* ADT */ () => bx(40, 16, 160, 92, '', 'a') + T(120, 34, 'Set', 'b', 'm') + ['add(x)', 'remove(x)', 'contains(x)'].map((t, i) => T(120, 58 + i * 18, t, 'm', 'm')).join('') + cap(120, 120, 'what it does, not how', ''),
  /* Data structure */ () => cells(['7', '3', '9'], 16, 34, 40, 28, {}) + arrow(52, 48, 64, 48) + arrow(92, 48, 104, 48) + cap(120, 90, 'the way the data is stored', 'hh')
],
f51: [
  /* String */ () => 'string'.split('').map((c, i) => bx(30 + i * 30, 42, 30, 28, c, 'a') + T(45 + i * 30, 86, String(i), 's', 'm')).join('') + cap(120, 22, 'characters, counted from 0'),
  /* Substring */ () => 'banana'.split('').map((c, i) => bx(30 + i * 30, 42, 30, 28, c, i >= 1 && i <= 3 ? 'h' : '')).join('') + cap(120, 96, 'consecutive characters: "ana"', 'hh'),
  /* Prefix/suffix */ () => 'banana'.split('').map((c, i) => bx(30 + i * 30, 30, 30, 26, c, i < 3 ? 'a' : '')).join('') + 'banana'.split('').map((c, i) => bx(30 + i * 30, 70, 30, 26, c, i >= 3 ? 'h' : '')).join('') + cap(75, 20, 'prefix', 'aa') + cap(165, 112, 'suffix', 'hh'),
  /* Pattern and text */ () => 'abracadabra'.split('').map((c, i) => bx(26 + i * 18, 28, 18, 22, c, i >= 7 ? 'g' : '')).join('') + 'abra'.split('').map((c, i) => bx(26 + (7 + i) * 18, 62, 18, 22, c, 'g')).join('') + T(8, 43, 'T', 'b') + T(8, 77, 'P', 'b') + cap(120, 108, 'where does P occur in T?', 'hh'),
  /* Naive search */ () => cells(['a', 'a', 'a', 'a', 'b'], 40, 22, 32, 24, {}) + cells(['a', 'a', 'b'], 40, 56, 32, 24, { 2: 'r' }) + cells(['a', 'a', 'b'], 72, 88, 32, 24, { 2: 'r' }) + cap(190, 74, 'shift by 1', 'rr') + cap(190, 104, 'O(n · m)', 'rr'),
  /* Border */ () => 'abab'.split('').map((c, i) => bx(70 + i * 26, 40, 26, 26, c, i < 2 ? 'a' : i >= 2 ? 'h' : '')).join('') + cap(120, 90, 'prefix "ab" = suffix "ab"', 'hh') + cap(120, 24, 'border', 'b'),
  /* Prefix function */ () => ['a', 'b', 'a', 'b', 'c'].map((c, i) => bx(36 + i * 34, 28, 34, 26, c, '') + bx(36 + i * 34, 54, 34, 26, String([0, 0, 1, 2, 0][i]), 'a')).join('') + cap(120, 106, 'f[i] = longest border of P[0..i]', 'hh'),
  /* KMP */ () => cells(['a', 'b', 'a', 'b', 'c'], 30, 24, 30, 24, {}) + cells(['a', 'b', 'a', 'b', 'a'], 30, 54, 30, 24, { 4: 'r' }) + cells(['a', 'b', 'a'], 90, 84, 30, 24, { 0: 'g', 1: 'g', 2: 'g' }) + cap(120, 126, 'jump ahead: no restart', 'gg'),
  /* Period */ () => 'abcabcab'.split('').map((c, i) => bx(20 + i * 25, 40, 25, 26, c, i < 3 ? 'h' : '')).join('') + PA('M20,74 v6 h75 v-6', 'h') + cap(120, 100, 'period 3 = 8 − border 5', 'hh')
],
f52: [
  /* Suffix */ () => 'banana'.split('').map((c, i) => bx(30 + i * 30, 36, 30, 26, c, i >= 2 ? 'h' : '')).join('') + cap(120, 86, 'suffix from position 2: "nana"', 'hh'),
  /* Suffix array */ () => [['5', 'a'], ['3', 'ana'], ['1', 'anana'], ['0', 'banana'], ['4', 'na'], ['2', 'nana']].map((r, i) => bx(50, 6 + i * 19, 28, 18, r[0], 'a') + T(86, 19 + i * 19, r[1], 'm')).join('') + cap(188, 60, 'sorted suffixes', 'hh'),
  /* LCP */ () => [['a', '·'], ['ana', '1'], ['anana', '3'], ['banana', '0'], ['na', '0'], ['nana', '2']].map((r, i) => T(50, 19 + i * 19, r[0], 'm') + bx(120, 6 + i * 19, 30, 18, r[1], 'h')).join('') + cap(204, 46, 'shared prefix', '') + cap(204, 60, 'with the row', '') + cap(204, 74, 'above', ''),
  /* Search */ () => [['a', ''], ['ana', 'g'], ['anana', 'g'], ['banana', ''], ['na', ''], ['nana', '']].map((r, i) => bx(40, 6 + i * 19, 90, 18, r[0], r[1])).join('') + cap(184, 38, 'P = "an":', '') + cap(184, 54, 'one block of', 'gg') + cap(184, 68, 'suffixes', 'gg'),
  /* Trie */ () => gr([[120, 16, '·'], [60, 58, 'a'], [180, 58, 'b'], [30, 100, 'n'], [90, 100, 't'], [180, 100, 'e']], [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5]], 12) + T(8, 16, 'an, at, be', 's hh'),
  /* Suffix tree */ () => gr([[120, 16, '·'], [50, 62, ''], [120, 62, ''], [190, 62, '']], [[0, 1, '', 0, 'ana', -14, 0], [0, 2, '', 0, 'na', 10, 0], [0, 3, '', 0, 'banana$', 16, 0]], 9) + cap(120, 108, 'compressed paths', 'hh'),
  /* Compressed trie */ () => gr([[40, 20, ''], [40, 56, ''], [40, 92, '']], [[0, 1], [1, 2]], 9) + arrow(70, 56, 100, 56, 'h') + gr([[150, 20, ''], [150, 92, '']], [[0, 1, '', 0, 'abc', 18, 0]], 9) + cap(120, 118, 'one-child chains become one edge', 'hh'),
  /* Terminator */ () => 'ana'.split('').map((c, i) => bx(60 + i * 28, 40, 28, 26, c, 'a')).join('') + bx(144, 40, 28, 26, '$', 'h') + cap(120, 90, 'the end marker keeps every suffix', 'hh') + cap(120, 104, 'from being a prefix of another')
],
f53: [
  /* Edit operations */ () => bx(4, 16, 72, 24, 'insert +1') + bx(84, 16, 72, 24, 'delete +1') + bx(164, 16, 72, 24, 'replace +1') + cells(['c', 'a', 't'], 44, 66, 28, 24, {}) + cells(['c', 'u', 't'], 140, 66, 28, 24, { 1: 'h' }) + arrow(120, 78, 134, 78, 'h'),
  /* Edit distance */ () => bx(10, 44, 70, 30, 'kitten', 'a') + bx(160, 44, 70, 30, 'sitting', 'h') + arrow(82, 59, 158, 59) + cap(120, 50, '3 edits', 'hh') + cap(120, 100, 'fewest operations', ''),
  /* Table */ () => ['', '', 'a', 'b'].map((h, i) => T(60 + i * 30, 16, h, 'b', 'm')).join('') + [['', 0, 1, 2], ['a', 1, 0, 1], ['c', 2, 1, 1]].map((r, j) => T(34, 38 + j * 24, r[0], 'b', 'm') + [1, 2, 3].map(i => bx(36 + i * 30, 22 + j * 24, 30, 24, String(r[i]), j === 2 && i === 3 ? 'g' : '')).join('')).join('') + cap(198, 100, 'd[n][m] = answer', 'gg'),
  /* Recurrence */ () => bx(10, 12, 100, 28, 'd[i−1][j−1]') + bx(130, 12, 100, 28, 'd[i−1][j]') + bx(10, 56, 100, 28, 'd[i][j−1]') + bx(130, 56, 100, 28, 'd[i][j]', 'g') + arrow(98, 42, 134, 54, 'h') + arrow(180, 42, 180, 54, 'h') + arrow(112, 70, 128, 70, 'h') + cap(120, 104, 'replace · delete · insert', 'hh') + cap(120, 122, 'take the cheapest of the three', ''),
  /* Alignment */ () => cells(['c', 'a', '–', 't'], 60, 30, 30, 24, { 2: 'h' }) + cells(['c', 'u', 'p', 't'], 60, 60, 30, 24, {}) + cap(120, 102, 'gap = insert or delete', 'hh'),
  /* LCS */ () => cells(['a', 'b', 'c', 'b', 'd'], 40, 26, 32, 24, { 1: 'g', 3: 'g' }) + cells(['b', 'x', 'b', 'd'], 56, 62, 32, 24, { 0: 'g', 2: 'g' }) + cap(120, 106, 'common, in order: "bb"', 'gg'),
  /* Subsequence */ () => cells(['a', 'b', 'c', 'd', 'e'], 40, 36, 32, 26, { 0: 'a', 2: 'a', 4: 'a' }) + cap(120, 84, 'a c e: gaps allowed', 'aa') + cap(120, 100, '(a substring has no gaps)')
],
f54: [
  /* Multiple pattern */ () => 'ushers'.split('').map((c, i) => bx(40 + i * 28, 40, 28, 26, c, '')).join('') + cap(60, 24, 'she he hers', 'hh') + cap(120, 92, 'all patterns in one scan', 'hh'),
  /* Keyword trie */ () => gr([[120, 16, '·'], [60, 54, 'h'], [180, 54, 's'], [60, 96, 'e', 'ok'], [180, 96, 'h'], [214, 96, '']], [[0, 1], [0, 2], [1, 3], [2, 4]], 12) + cap(200, 118, 'he · she', ''),
  /* Failure link */ () => gr([[120, 16, '·'], [60, 56, 'h'], [180, 56, 's'], [60, 98, 'e', 'ok'], [180, 98, 'h']], [[0, 1], [0, 2], [1, 3], [2, 4]], 12) + '<path d="M168,104 Q110,120 72,102" class="ln h d" marker-end="' + MK('H') + '"/>' + cap(130, 120, 'failure link', 'hh'),
  /* Output link */ () => gr([[40, 62, 'she', 'ok'], [120, 62, 'he', 'ok'], [200, 62, '·']], [[0, 1, 'h', 1], [1, 2, 'h', 1]], 15) + cap(120, 100, 'after "she": also report "he"', 'hh'),
  /* Aho–Corasick */ () => bx(8, 40, 64, 44, '', 'a') + T(40, 58, 'build the', 's', 'm') + T(40, 72, 'trie', 's', 'm') + arrow(74, 62, 86, 62) + bx(88, 40, 64, 44, '', 'h') + T(120, 58, 'add failure', 's', 'm') + T(120, 72, 'links', 's', 'm') + arrow(154, 62, 166, 62) + bx(168, 40, 64, 44, '', 'g') + T(200, 58, 'scan the text', 's', 'm') + T(200, 72, 'once', 's', 'm')
],
f61: [
  /* RAM */ () => bx(14, 30, 90, 56, 'RAM', 'g') + bx(136, 30, 90, 56, 'disk', 'r') + cap(59, 102, 'fast · any cell', 'gg') + cap(181, 102, 'slow · big', 'rr'),
  /* External memory */ () => bx(14, 20, 70, 36, 'CPU') + bx(14, 70, 70, 36, 'RAM', 'g') + arrow(90, 88, 140, 88) + R(146, 60, 82, 50, 'r') + T(187, 90, 'disk', 'b', 'm') + cap(120, 80, 'blocks', 'hh'),
  /* Block */ () => [0, 1, 2, 3].map(j => [0, 1, 2, 3, 4, 5].map(i => R(30 + i * 30, 12 + j * 24, 28, 22, i === 2 && j === 1 ? 'h' : '')).join('')).join('') + cap(120, 118, 'one block is one disk access', 'hh'),
  /* Seek */ () => '<circle cx="86" cy="62" r="46" class="bx"/><circle cx="86" cy="62" r="30" class="ln"/><circle cx="86" cy="62" r="6" class="dt a"/>' + L(86, 62, 172, 26, 'h') + '<circle cx="132" cy="44" r="4" class="dt h"/>' + cap(190, 90, 'move head', 'hh') + cap(190, 104, '≈ 9 ms'),
  /* Sequential */ () => [0, 1, 2, 3, 4, 5].map(i => R(14 + i * 36, 40, 32, 30, 'g')).join('') + arrow(14, 90, 226, 90, 'g') + cap(120, 24, 'one seek, then straight on', 'gg'),
  /* Random */ () => [0, 1, 2, 3, 4, 5].map(i => R(14 + i * 36, 40, 32, 30, i % 2 ? 'r' : '')).join('') + PA('M30,36 q60,-30 120,0 t80,0', 'r', 'R') + cap(120, 100, 'a seek for every block', 'rr'),
  /* External merge sort */ () => [0, 1, 2, 3].map(i => bx(10 + i * 56, 14, 48, 22, 'run', 'a')).join('') + arrow(34, 40, 50, 60) + arrow(90, 40, 74, 60) + arrow(146, 40, 162, 60) + arrow(202, 40, 186, 60) + bx(24, 62, 100, 24, 'merge', 'h') + bx(136, 62, 100, 24, 'merge', 'h') + arrow(74, 88, 110, 100) + arrow(186, 88, 150, 100) + bx(70, 100, 100, 20, 'sorted', 'g'),
  /* Run */ () => cells(['2', '5', '8', '9'], 60, 40, 30, 28, { 0: 'a', 1: 'a', 2: 'a', 3: 'a' }) + cap(120, 90, 'a sorted piece written to disk', 'aa')
],
f62: [
  /* B-tree */ () => bx(80, 8, 80, 24, '30 · 60', 'h') + bx(10, 52, 66, 24, '10 · 20') + bx(86, 52, 66, 24, '40 · 50') + bx(162, 52, 66, 24, '70 · 80') + arrow(100, 34, 44, 50) + arrow(120, 34, 120, 50) + arrow(140, 34, 196, 50) + cap(120, 100, 'all leaves at the same depth', 'hh'),
  /* Key */ () => bx(50, 36, 140, 30, '10 · 20 · 30', 'a') + arrow(70, 68, 50, 90) + arrow(100, 68, 90, 90) + arrow(130, 68, 130, 90) + arrow(160, 68, 180, 90) + cap(120, 108, 'keys separate the children', ''),
  /* Too full */ () => bx(40, 36, 160, 30, 'a · b · c · d · e', 'r') + cap(120, 90, '2t − 1 keys: too many', 'rr'),
  /* Split */ () => bx(70, 8, 100, 24, 'c', 'h') + bx(20, 54, 90, 26, 'a · b', 'g') + bx(130, 54, 90, 26, 'd · e', 'g') + arrow(100, 34, 70, 52) + arrow(140, 34, 170, 52) + cap(120, 104, 'middle key moves up', 'hh'),
  /* Height */ () => bx(80, 8, 80, 22, '', 'h') + [0, 1, 2].map(i => bx(14 + i * 76, 48, 66, 22, '')).join('') + [0, 1, 2].map(i => bx(14 + i * 76, 88, 66, 22, '', 'a')).join('') + T(228, 20, 'h = 3', 's hh', 'e'),
  /* Why */ () => bx(12, 20, 100, 28, 'binary tree', 'r') + T(62, 66, '≈ 20 disk reads', 's rr', 'm') + bx(128, 20, 100, 28, 'B-tree', 'g') + T(178, 66, '≈ 3 disk reads', 's gg', 'm') + cap(120, 100, 'one node = one block', 'hh'),
  /* Operations */ () => ['search', 'insert', 'delete'].map((t, i) => bx(14 + i * 76, 36, 66, 30, t, 'a')).join('') + cap(120, 90, 'all O(log n) node accesses', 'hh'),
  /* Max keys */ () => bx(80, 8, 80, 22, '', 'h') + [0, 1, 2, 3].map(i => bx(10 + i * 56, 54, 48, 22, '')).join('') + [0, 1, 2, 3].map(i => bx(10 + i * 56, 94, 48, 22, '', 'a')).join('') + cap(120, 46, '(2t)ʰ − 1 keys at most', 'hh').replace('y="46"', 'y="44"')
]
};
