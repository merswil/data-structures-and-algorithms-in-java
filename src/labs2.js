/* ---------- custom (non-stepper) labs ---------- */
function bigfmt(x) {
  if (x < 1e6) return Math.round(x * 100) / 100 === Math.round(x) ? Math.round(x).toLocaleString('en-US') : x.toFixed(2);
  var e = Math.floor(Math.log10(x)); return (x / Math.pow(10, e)).toFixed(2) + '×10^' + e;
}
function plainCustom(host, title, intro, controls, render) {
  host.classList.add('lab');
  host.innerHTML = '<div class="lab-title">' + title + '</div><p class="lab-intro">' + intro + '</p><div class="opts">' + controls + '</div><div class="stage"></div>';
  var stage = host.querySelector('.stage');
  function paint() { try { stage.innerHTML = render(host); } catch (e) { stage.innerHTML = '<p class="msg">Please check the inputs (' + e.message + ').</p>'; } }
  host.querySelector('.opts').addEventListener('input', paint);
  host.querySelector('.opts').addEventListener('change', paint);
  paint(); return paint;
}
function val(host, id) { return host.querySelector('#' + id).value; }

var FUNCS = [
  { n: 'log n', l: function (n) { return Math.log10(Math.max(Math.log2(n), 1e-9)); }, f: function (n) { return Math.log2(n); } },
  { n: '√n', l: function (n) { return 0.5 * Math.log10(n); }, f: function (n) { return Math.sqrt(n); } },
  { n: 'n', l: function (n) { return Math.log10(n); }, f: function (n) { return n; } },
  { n: 'n log n', l: function (n) { return Math.log10(n) + Math.log10(Math.max(Math.log2(n), 1e-9)); }, f: function (n) { return n * Math.log2(n); } },
  { n: 'n²', l: function (n) { return 2 * Math.log10(n); }, f: function (n) { return n * n; } },
  { n: 'n³', l: function (n) { return 3 * Math.log10(n); }, f: function (n) { return n * n * n; } },
  { n: '2ⁿ', l: function (n) { return n * Math.log10(2); }, f: function (n) { return Math.pow(2, n); } },
  { n: 'n!', l: function (n) { return n < 20 ? Math.log10(fact(n)) : n * Math.log10(n / Math.E) + 0.5 * Math.log10(2 * Math.PI * n); }, f: function (n) { return fact(n); } }
];
function fact(n) { var r = 1; for (var i = 2; i <= n; i++) r *= i; return r; }
var CURVECOL = ['#4cc38a', '#9aa8b5', '#58a6ff', '#c08af0', '#f0b252', '#ff7b5c', '#ff5d5d', 'var(--ink)'];

function labGrowth(host) {
  plainCustom(host, 'Lab 1.1 · Growth rates: which class wins, and by how much',
    'Move the slider to change how far the chart reaches. Use the log scale to see the exponential curves; switch it off to feel how quickly n² and 2ⁿ leave the others behind. The table converts the classes into running time on a computer doing 10⁹ steps per second.',
    '<label class="opt"><span>Chart reaches n =</span><input type="range" id="gN" min="4" max="60" value="30"><span class="ov" id="gNv">30</span></label>' +
    '<label class="opt"><span>Log scale</span><input type="checkbox" id="gLog" checked></label>' +
    '<label class="opt"><span>Table for n =</span><select id="gT"><option>10</option><option>100</option><option selected>1000</option><option>10000</option><option>1000000</option><option>1000000000</option></select></label>',
    function (hh) {
      var N = +val(hh, 'gN'), log = hh.querySelector('#gLog').checked, T = +val(hh, 'gT');
      hh.querySelector('#gNv').textContent = N;
      var W = 600, H = 300, pl = 44, pb = 24, pt = 10, pr = 60, ymax = 0;
      var pts = FUNCS.map(function (F) { var a = []; for (var n = 1; n <= N; n++) a.push([n, F.l(n)]); return a; });
      var lmax = Math.max.apply(null, pts.slice(0, 7).map(function (a) { return a[a.length - 1][1]; }));
      var ytop = log ? Math.ceil(lmax) : 0, lin = Math.pow(10, FUNCS[4].l(N)) * 1.0;
      function X(n) { return pl + (n - 1) / (N - 1) * (W - pl - pr); }
      function Y(l) { var v; if (log) v = (l - 0) / ytop; else v = Math.pow(10, l) / lin; v = Math.max(0, Math.min(1.02, v)); return H - pb - v * (H - pb - pt); }
      var s = '<svg class="plot" viewBox="0 0 ' + W + ' ' + H + '"><rect x="' + pl + '" y="' + pt + '" width="' + (W - pl - pr) + '" height="' + (H - pb - pt) + '" class="pframe"/>';
      if (log) for (var e = 0; e <= ytop; e += Math.max(1, Math.ceil(ytop / 6))) s += '<line class="grid" x1="' + pl + '" x2="' + (W - pr) + '" y1="' + Y(e) + '" y2="' + Y(e) + '"/><text class="ax" x="' + (pl - 5) + '" y="' + (Y(e) + 4) + '" text-anchor="end">10^' + e + '</text>';
      else s += '<text class="ax" x="' + (pl - 5) + '" y="' + (pt + 8) + '" text-anchor="end">' + bigfmt(lin) + '</text><text class="ax" x="' + (pl - 5) + '" y="' + (H - pb) + '" text-anchor="end">0</text>';
      [1, Math.round(N / 2), N].forEach(function (n) { s += '<text class="ax" x="' + X(n) + '" y="' + (H - 6) + '" text-anchor="middle">' + n + '</text>'; });
      pts.forEach(function (a, i) {
        s += '<polyline fill="none" style="stroke:' + CURVECOL[i] + '" stroke-width="2" points="' + a.map(function (p) { return X(p[0]).toFixed(1) + ',' + Y(p[1]).toFixed(1); }).join(' ') + '"/>';
        var ly = Y(a[a.length - 1][1]); s += '<text class="ax" style="fill:' + CURVECOL[i] + '" x="' + (W - pr + 4) + '" y="' + (ly + 4) + '">' + FUNCS[i].n + '</text>';
      });
      s += '</svg>';
      var rows = FUNCS.map(function (F, i) {
        var l = F.l(T), ops = l > 15 ? '10^' + Math.round(l) : bigfmt(Math.pow(10, l)), sec = l - 9, t;
        if (sec > 8) t = '10^' + Math.round(sec - 7.5) + ' years'; else t = human(Math.pow(10, sec));
        return ['<span class="dot" style="background:' + CURVECOL[i] + '"></span>' + F.n, ops, t];
      });
      return s + '<p class="small">Each line is f(n) for n = 1…' + N + (log ? ' on a log axis (a straight line there means polynomial; a curve bending upward means faster than polynomial).' : ' on a linear axis, clipped at the height of n² at n = ' + N + '.') + '</p>' + '<b>Steps and running time for n = ' + T.toLocaleString('en-US') + ' at 10⁹ steps per second</b>' + tbl(['class', 'steps', 'time'], rows);
    });
}

function labLoops(host) {
  var opts = LOOPS.map(function (l, i) { return '<option value="' + i + '">' + esc(l.name) + '</option>'; }).join('');
  plainCustom(host, 'Lab 1.2 · Counting loop iterations',
    'Choose a loop. The page really runs it and counts how often count++ executes. Doubling n shows the class: a count that doubles is linear, that quadruples is quadratic, that gains a constant is logarithmic.',
    '<label class="opt"><span>Loop</span><select id="lpS">' + opts + '</select></label><label class="opt"><span>n</span><select id="lpN"><option>16</option><option selected>64</option><option>256</option><option>1024</option></select></label>',
    function (hh) {
      var L = LOOPS[+val(hh, 'lpS')], n = +val(hh, 'lpN');
      var ns = [8, 16, 32, 64, 128, 256, 512, 1024], rows = [], prev = null;
      ns.forEach(function (m) { var c = L.run(m); rows.push([m, c.toLocaleString('en-US'), prev === null ? '–' : (c / prev).toFixed(2)]); prev = c; });
      return '<pre class="code">' + esc(L.code) + '</pre><p><b>For n = ' + n + ', count = ' + L.run(n).toLocaleString('en-US') + '. Class: ' + L.cls + '.</b> ' + L.why + '</p>' + tbl(['n', 'count', 'ratio to the previous row (n doubled)'], rows);
    });
}

function labRatio(host) {
  plainCustom(host, 'Lab 1.3 · Predicting running time from one measurement',
    'The unknown constant factor cancels when you divide: new time = old time × f(new n) / f(old n).',
    '<label class="opt"><span>Measured time (s)</span><input type="text" id="rT" value="4" style="width:5em"></label><label class="opt"><span>at n =</span><input type="text" id="rN0" value="10000" style="width:7em"></label><label class="opt"><span>predict for n =</span><input type="text" id="rN1" value="1000000" style="width:7em"></label><label class="opt"><span>class</span><select id="rC"><option value="0">Θ(n)</option><option value="1" selected>Θ(n log n)</option><option value="2">Θ(n²)</option><option value="3">Θ(n³)</option></select></label>',
    function (hh) {
      var t = +val(hh, 'rT'), a = +val(hh, 'rN0'), b = +val(hh, 'rN1'), c = +val(hh, 'rC');
      if (!(t > 0 && a > 0 && b > 0)) throw new Error('positive numbers only');
      var f = [function (n) { return n; }, function (n) { return n * Math.log2(n); }, function (n) { return n * n; }, function (n) { return n * n * n; }][c], names = ['n', 'n log n', 'n²', 'n³'];
      var ratio = f(b) / f(a), tn = t * ratio;
      return '<p>Ratio f(' + b.toLocaleString('en-US') + ') / f(' + a.toLocaleString('en-US') + ') for f = ' + names[c] + ' is <b>' + bigfmt(ratio) + '</b>, so the predicted time is ' + t + ' s × ' + bigfmt(ratio) + ' = <b>' + human(tn) + '</b>.</p>';
    });
}

function labRec(host) {
  var presets = [['2,2,1', 'T(n) = 2T(n/2) + n (merge sort)'], ['3,2,1', 'T(n) = 3T(n/2) + n (the YY example)'], ['1,2,1', 'T(n) = T(n/2) + n'], ['4,2,1', 'T(n) = 4T(n/2) + n'], ['2,2,2', 'T(n) = 2T(n/2) + n²'], ['1,2,0', 'T(n) = T(n/2) + 1 (binary search)'], ['3,3,1', 'T(n) = 3T(n/3) + n']];
  plainCustom(host, 'Lab 2.0 · Recursion trees and level sums',
    'Pick a recurrence. The table lists, for every level of the tree, the number of calls and the work per call; the bars show the level sums. If the sums grow, the bottom level decides; if they stay equal, multiply by the number of levels; if they shrink, the top level decides.',
    '<label class="opt"><span>Preset</span><select id="rP">' + presets.map(function (p, i) { return '<option value="' + p[0] + '">' + esc(p[1]) + '</option>'; }).join('') + '<option value="custom">custom (set a, b, c below)</option><option value="sub">T(n) = a·T(n−1) + n^c (size drops by one)</option></select></label>' +
    '<label class="opt"><span>a (calls)</span><input type="text" id="rA" value="2" style="width:3em"></label><label class="opt"><span>b (size divisor)</span><input type="text" id="rB" value="2" style="width:3em"></label><label class="opt"><span>c (work n^c)</span><input type="text" id="rCc" value="1" style="width:3em"></label><label class="opt"><span>levels k</span><input type="range" id="rK" min="2" max="10" value="6"><span class="ov" id="rKv">6</span></label>',
    function (hh) {
      var p = val(hh, 'rP'), a, b, c, k = +val(hh, 'rK');
      hh.querySelector('#rKv').textContent = k;
      if (p === 'custom' || p === 'sub') { a = +val(hh, 'rA'); b = +val(hh, 'rB'); c = +val(hh, 'rCc'); }
      else { var q = p.split(',').map(Number); a = q[0]; b = q[1]; c = q[2]; hh.querySelector('#rA').value = a; hh.querySelector('#rB').value = b; hh.querySelector('#rCc').value = c; }
      if (!(a >= 1 && c >= 0)) throw new Error('a ≥ 1 and c ≥ 0');
      var levels, verdict, head;
      if (p === 'sub') {
        var n = k + 2; levels = []; for (var i = 0; i < n; i++) levels.push({ i: i, calls: Math.pow(a, i), size: n - i, work: Math.pow(n - i, c), sum: Math.pow(a, i) * Math.pow(n - i, c) });
        var th = a === 1 ? 'Θ(n<sup>' + fmtExp(c + 1) + '</sup>)' : 'Θ(' + a + '<sup>n</sup>)';
        verdict = 'Here n = ' + n + ' and the size shrinks by 1 per level, so there are n levels. ' + (a === 1 ? 'With one call per level the level sums are n^c, (n−1)^c, … and add to a polynomial of degree c + 1.' : 'The number of calls multiplies by ' + a + ' at every level and the tree has n levels, so the bottom level has ' + a + '^(n−1) calls: exponential.') + ' <b>Answer: ' + th + '.</b>';
      } else {
        if (!(b > 1)) throw new Error('b > 1');
        var r = recTree(a, b, c, k); levels = r.levels;
        var reg = { grow: 'The level sums GROW by the factor a / b^c = ' + (a / Math.pow(b, c)).toFixed(2) + ' per level, so the last level dominates.', equal: 'The level sums are all EQUAL (a = b^c), so multiply one level sum by the number of levels (log n).', shrink: 'The level sums SHRINK by the factor a / b^c = ' + (a / Math.pow(b, c)).toFixed(2) + ' per level, so the first level dominates.' }[r.regime];
        verdict = 'log_b a = ' + fmtExp(r.crit) + ' compared with c = ' + c + '. ' + reg + ' <b>Answer: ' + r.theta + '.</b> (Master theorem: ' + (r.regime === 'grow' ? 'case 1' : r.regime === 'equal' ? 'case 2' : 'case 3') + '.) The exact T(n) for n = ' + bigfmt(r.n) + ' with T(1) = 1 is ' + bigfmt(r.total) + '.';
      }
      var mx = Math.max.apply(null, levels.map(function (l) { return l.sum; }));
      var rows = levels.map(function (l) {
        var w = Math.max(1, Math.round(l.sum / mx * 100));
        return [l.i, bigfmt(l.calls), bigfmt(l.size), bigfmt(l.work), bigfmt(l.sum), '<div class="bar"><i style="width:' + w + '%"></i></div>'];
      });
      var tree = '';
      if (p !== 'sub' && a <= 3 && k >= 2) {
        var depth = Math.min(3, k), W = 600, Hh = 40 + depth * 62, s = '<svg class="plot" viewBox="0 0 ' + W + ' ' + Hh + '">';
        var lv = []; for (var d = 0; d <= depth; d++) { var cnt = Math.pow(a, d); lv.push(Array.from({ length: cnt }, function (_, j) { return [(j + 0.5) / cnt * (W - 80) + 80, 24 + d * 62]; })); }
        for (d = 0; d < depth; d++) lv[d].forEach(function (pp, j) { for (var q2 = 0; q2 < a; q2++) { var cc = lv[d + 1][j * a + q2]; s += '<line class="edge" x1="' + pp[0] + '" y1="' + pp[1] + '" x2="' + cc[0] + '" y2="' + cc[1] + '"/>'; } });
        for (d = 0; d <= depth; d++) { lv[d].forEach(function (pp) { s += '<g class="node w"><circle cx="' + pp[0] + '" cy="' + pp[1] + '" r="' + (d === 3 ? 7 : 10) + '"/></g>'; }); s += '<text class="ax" x="4" y="' + (lv[d][0][1] + 4) + '">' + (d === 0 ? 'n' : 'n/' + Math.pow(b, d)) + ' · ' + bigfmt(Math.pow(a, d)) + ' call' + (d ? 's' : '') + '</text>'; }
        tree = s + '</svg><p class="small">Top ' + (depth + 1) + ' levels of the tree. Each node costs (size)^' + c + ' in its own work.</p>';
      }
      return '<p>' + verdict + '</p>' + tree + tbl(['level', 'calls', 'size per call', 'work per call', 'level sum', ''], rows);
    });
}

function labDisk(host) {
  plainCustom(host, 'Lab 6.2 · Disk access arithmetic',
    'Disks move data in blocks and a block access costs milliseconds, so the NUMBER of block accesses decides the speed. The B-tree part shows why high branching degree keeps the tree shallow.',
    '<label class="opt"><span>Records</span><input type="text" id="dN" value="1000000" style="width:8em"></label><label class="opt"><span>Record bytes</span><input type="text" id="dR" value="100" style="width:5em"></label><label class="opt"><span>Block bytes</span><input type="text" id="dB" value="4096" style="width:5em"></label><label class="opt"><span>Seek ms</span><input type="text" id="dS" value="8" style="width:4em"></label><label class="opt"><span>Transfer ms/block</span><input type="text" id="dX" value="0.04" style="width:4em"></label><label class="opt"><span>B-tree t</span><input type="text" id="dT" value="500" style="width:4em"></label><label class="opt"><span>B-tree keys</span><input type="text" id="dK" value="100000000" style="width:9em"></label>',
    function (hh) {
      var N = +val(hh, 'dN'), R = +val(hh, 'dR'), B = +val(hh, 'dB'), S = +val(hh, 'dS'), X = +val(hh, 'dX'), t = +val(hh, 'dT'), K = +val(hh, 'dK');
      if (!(N > 0 && R > 0 && B >= R && S > 0 && X > 0 && t >= 2 && K > 0)) throw new Error('positive numbers, block ≥ record, t ≥ 2');
      var per = Math.floor(B / R), blocks = Math.ceil(N / per), rnd = N * S / 1000, seq = (S + blocks * X) / 1000;
      var hb = Math.log((K + 1) / 2) / Math.log(t), bin = Math.log2(K);
      return '<p>One block holds ⌊' + B + ' / ' + R + '⌋ = <b>' + per + ' records</b>, so the file occupies ' + blocks.toLocaleString('en-US') + ' blocks.</p><p>Random order (one seek per record): ' + N.toLocaleString('en-US') + ' × ' + S + ' ms = <b>' + human(rnd) + '</b>.<br>Sequential order (one seek, then ' + blocks.toLocaleString('en-US') + ' block transfers): <b>' + human(seq) + '</b>. Speed-up ≈ ' + bigfmt(rnd / seq) + ' ×.</p><p>B-tree with t = ' + t + ' and ' + K.toLocaleString('en-US') + ' keys: height h ≤ log<sub>t</sub>((n+1)/2) = ' + hb.toFixed(2) + ', so at most <b>' + Math.floor(hb) + ' levels below the root</b>. With the root in main memory a search needs ≤ ' + Math.floor(hb) + ' disk accesses. A balanced binary tree would need about log₂ n = ' + bin.toFixed(1) + ' accesses (' + (bin / Math.max(1, Math.floor(hb))).toFixed(1) + ' times more).</p>';
    });
}
