/* ===== 5.1 KMP ===== */
FIGS.f51 = { cap: 'How KMP avoids re-reading the text. The pattern ababc is laid on the text abababc and fails at its fifth character after matching abab. The matched part abab has a border: its prefix ab (blue) equals its suffix ab (orange). So after the mismatch the pattern can slide right by 4 − 2 = 2 places and the two characters ab are already known to match, without looking at the text again. The text pointer never moves backwards, so the whole search costs O(n + m). The prefix function f stores, for each prefix of the pattern, the length of its longest border.', draw: function () {
  var b = '', T0 = 'abababc', P = 'ababc', i, x = function (k) { return 40 + k * 52; };
  b += T(40, 22, 'text T (positions 0–6)', 'b');
  for (i = 0; i < 7; i++) b += R(x(i), 30, 48, 32, '', 4) + T(x(i) + 24, 52, T0[i], 'b m', 'm');
  b += T(40, 92, 'pattern at shift 0: abab matches, c meets a', 'b');
  for (i = 0; i < 5; i++) b += R(x(i), 100, 48, 32, i < 2 ? 'a' : i < 4 ? 'h' : 'r', 4) + T(x(i) + 24, 122, P[i], 'b m', 'm');
  b += T(x(4) + 24, 150, 'mismatch', 's rr', 'm') + T(40, 170, 'border "ab" = prefix (blue) = suffix (orange)', 's');
  b += T(40, 196, 'pattern at shift 2: "ab" already matched, continue at text index 4', 'b');
  for (i = 0; i < 5; i++) b += R(x(i + 2), 204, 48, 32, i < 2 ? 'h' : 'g', 4) + T(x(i + 2) + 24, 226, P[i], 'b m', 'm');
  b += T(x(2) + 50, 254, 'known', 's hh', 'm') + T(x(5) + 24, 254, 'match found at 2', 's gg', 'm');
  b += T(470, 92, 'prefix function f of ababc', 'b');
  for (i = 0; i < 5; i++) b += R(470 + i * 44, 104, 40, 26, '', 3) + T(490 + i * 44, 122, P[i], 'b m', 'm') + R(470 + i * 44, 134, 40, 26, 'a', 3) + T(490 + i * 44, 152, [0, 0, 1, 2, 0][i], 'm', 'm');
  b += T(466, 120, 'P', 's', 'e') + T(466, 150, 'f', 's', 'e');
  b += T(470, 184, 'f[3] = 2: the longest border of', 's') + T(470, 200, '"abab" has length 2, so after a', 's') + T(470, 216, 'mismatch at index 4 set k = f[3] = 2.', 's');
  return SVG(720, 268, b, 'KMP shift by border');
} };

/* ===== 5.2 Suffix array ===== */
FIGS.f52 = { cap: 'The suffix array of the text banana. List every suffix with its starting position, sort the suffixes alphabetically, and keep only the starting positions: SA = [5, 3, 1, 0, 4, 2]. All suffixes that start with the same string are now neighbours, so searching for a pattern is a binary search on the sorted list (O(m log n)). For ana the two highlighted rows form the answer interval, and their SA values 3 and 1 are the positions where ana occurs in the text.', draw: function () {
  var s = 'banana', idx = [], i, b = '';
  for (i = 0; i < s.length; i++) idx.push(i);
  idx.sort(function (p, q) { var a = s.slice(p), c = s.slice(q); return a < c ? -1 : a > c ? 1 : 0; });
  b += T(20, 22, 'rank', 'b s') + T(80, 22, 'SA', 'b s') + T(150, 22, 'sorted suffix', 'b s');
  idx.forEach(function (p, r) { var hit = s.slice(p).indexOf('ana') === 0; b += R(14, 34 + r * 34, 46, 28, '', 3) + T(37, 53 + r * 34, r, 'm', 'm') + R(66, 34 + r * 34, 46, 28, hit ? 'h' : 'a', 3) + T(89, 53 + r * 34, p, 'b m', 'm') + R(118, 34 + r * 34, 190, 28, hit ? 'h' : '', 3) + T(130, 53 + r * 34, s.slice(p), 'm'); });
  var lo = 0; idx.forEach(function (p, r) { if (s.slice(p).indexOf('ana') === 0 && !lo) lo = r; });
  b += '<rect x="10" y="' + (30 + lo * 34) + '" width="302" height="72" rx="6" class="bx" style="fill:none;stroke:var(--hl);stroke-width:2.2;stroke-dasharray:6 4"/>' + T(322, 70 + lo * 34, '← interval of suffixes', 's hh') + T(322, 86 + lo * 34, 'starting with "ana"', 's hh');
  b += T(450, 22, 'the text and where "ana" occurs', 'b');
  for (i = 0; i < 6; i++) b += R(450 + i * 44, 34, 40, 30, '', 3) + T(470 + i * 44, 55, s[i], 'b m', 'm') + T(470 + i * 44, 78, i, 's', 'm');
  b += '<rect x="580" y="30" width="128" height="38" rx="5" class="bx" style="fill:none;stroke:var(--hl);stroke-width:2"/><rect x="492" y="27" width="128" height="44" rx="5" class="bx" style="fill:none;stroke:var(--accent);stroke-width:2;stroke-dasharray:4 3"/>';
  b += T(450, 108, 'occurrence at position 1 (blue)', 's aa') + T(450, 126, 'occurrence at position 3 (orange)', 's hh');
  b += T(450, 160, 'How to search for P (length m):', 'b') + T(450, 178, '1  binary search for the first suffix ≥ P', 's') + T(450, 194, '2  binary search for the last suffix starting with P', 's') + T(450, 210, '3  the SA values in between are the answers', 's') + T(450, 232, 'build time O(n log n) with sorting tricks;', 's') + T(450, 248, 'search O(m log n + occurrences)', 's');
  return SVG(720, 262, b, 'Suffix array for banana');
} };

/* ===== 5.3 Edit distance ===== */
FIGS.f53 = { cap: 'Edit distance of flaw → lawn as a table. Cell (i, j) holds the fewest edits needed to turn the first i characters of flaw into the first j characters of lawn. Each cell is the minimum of three neighbours plus their cost: the cell above plus 1 (delete a character), the cell to the left plus 1 (insert a character), the diagonal cell plus 0 if the two characters are equal and 1 otherwise (match or replace). The orange path is the way back from the corner to the start and reads off one cheapest edit script.', draw: function () {
  var a = 'flaw', c = 'lawn', D = [], i, j, b = '';
  for (i = 0; i <= 4; i++) { D.push([]); for (j = 0; j <= 4; j++) D[i].push(i === 0 ? j : j === 0 ? i : Math.min(D[i - 1][j] + 1, D[i][j - 1] + 1, D[i - 1][j - 1] + (a[i - 1] === c[j - 1] ? 0 : 1))); }
  var path = {}, ops = []; i = 4; j = 4; path[i + ',' + j] = 1;
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && D[i][j] === D[i - 1][j - 1] + (a[i - 1] === c[j - 1] ? 0 : 1)) { ops.push(a[i - 1] === c[j - 1] ? 'keep ' + a[i - 1] : 'replace ' + a[i - 1] + ' by ' + c[j - 1]); i--; j--; }
    else if (i > 0 && D[i][j] === D[i - 1][j] + 1) { ops.push('delete ' + a[i - 1]); i--; }
    else { ops.push('insert ' + c[j - 1]); j--; }
    path[i + ',' + j] = 1;
  }
  ops.reverse();
  var x0 = 110, y0 = 60, cs = 52;
  b += T(x0 + 2 * cs, 20, 'target: l  a  w  n', 'b s', 'm');
  for (j = 0; j <= 4; j++) b += T(x0 + j * cs + cs / 2, y0 - 8, j === 0 ? '·' : c[j - 1], 'b m', 'm');
  for (i = 0; i <= 4; i++) { b += T(x0 - 10, y0 + i * cs + 32, i === 0 ? '·' : a[i - 1], 'b m', 'e'); for (j = 0; j <= 4; j++) b += R(x0 + j * cs, y0 + i * cs, cs - 3, cs - 3, path[i + ',' + j] ? 'h' : (i === 0 || j === 0) ? 'a' : '', 4) + T(x0 + j * cs + cs / 2 - 1, y0 + i * cs + 30, D[i][j], 'b m' + (i === 4 && j === 4 ? ' hh' : ''), 'm'); }
  b += T(30, y0 + 120, 'source', 's b', 'm');
  b += T(420, 50, 'D[i][j] = min(', 'b m') + T(440, 70, 'D[i−1][j] + 1,', 'm') + T(440, 88, 'D[i][j−1] + 1,', 'm') + T(440, 106, 'D[i−1][j−1] + (a[i] ≠ b[j]) )', 'm');
  b += T(420, 134, '↑ delete    ← insert    ↖ keep / replace', 's');
  b += T(420, 170, 'Distance = ' + D[4][4], 'b gg') + T(420, 192, 'one cheapest script:', 's');
  ops.forEach(function (o, k) { b += T(440, 210 + k * 16, (k + 1) + '. ' + o, 's m'); });
  b += T(420, 300, 'Time and space Θ(n · m) for lengths n and m.', 's');
  return SVG(720, 336, b, 'Edit distance table');
} };

/* ===== 5.4 Aho–Corasick ===== */
FIGS.f54 = { cap: 'Aho–Corasick searches for many keys (he, she, his, hers) in one pass. All keys are stored in a trie, one node per distinct prefix (solid arrows, labelled with the next letter). Double circles are nodes where a key ends. Dashed orange arrows are failure links: the link of a node points to the node for the longest proper suffix of its string that is also a prefix of some key, for example she → he and his → s. When the next letter has no solid edge, the search follows failure links instead of going back in the text, so the text is read once. Output at a node includes the outputs of the nodes along its failure links: standing in she reports she and he.', draw: function () {
  var b = '', P = { r: [360, 32], h: [200, 100], s: [520, 100], he: [130, 170], hi: [270, 170], her: [130, 240], hers: [130, 308], his: [270, 240], sh: [520, 170], she: [520, 240] };
  var ed = [['r', 'h', 'h'], ['r', 's', 's'], ['h', 'he', 'e'], ['h', 'hi', 'i'], ['he', 'her', 'r'], ['her', 'hers', 's'], ['hi', 'his', 's'], ['s', 'sh', 'h'], ['sh', 'she', 'e']];
  ed.forEach(function (e) { var a = P[e[0]], c = P[e[1]]; b += E(a, c, '', 'A', 17) + T((a[0] + c[0]) / 2 + (c[0] < a[0] ? -12 : 12), (a[1] + c[1]) / 2 + 4, e[2], 'b m aa', 'm'); });
  b += PA('M 503 247 Q 330 345 145 182', 'h d', 'H') + PA('M 503 164 Q 360 118 217 104', 'h d', 'H') + PA('M 287 232 Q 440 170 506 114', 'h d', 'H') + PA('M 147 306 Q 640 340 538 116', 'h d', 'H');
  Object.keys(P).forEach(function (k) { var out = ['he', 'she', 'his', 'hers'].indexOf(k) >= 0; b += '<circle cx="' + P[k][0] + '" cy="' + P[k][1] + '" r="17" class="nd ' + (out ? 'ok' : '') + '"/>' + (out ? '<circle cx="' + P[k][0] + '" cy="' + P[k][1] + '" r="21" class="nd" style="fill:none"/>' : '') + '<text x="' + P[k][0] + '" y="' + (P[k][1] + 4.5) + '" text-anchor="middle" class="nl">' + (k === 'r' ? 'ε' : k) + '</text>'; });
  b += T(60, 174, 'out {he}', 's gg', 'm') + T(320, 244, 'out {his}', 's gg', 'm') + T(130, 340, 'out {hers}', 's gg', 'm') + T(560, 244, 'out {she, he}', 's gg') + T(560, 258, '(he inherited by link)', 's');
  b += T(700, 40, 'keys: he, she, his, hers', 'b', 'e') + T(700, 58, 'solid: trie edge', 's aa', 'e') + T(700, 74, 'dashed: failure link', 's hh', 'e') + T(700, 92, '(links to the root not drawn)', 's', 'e');
  b += T(20, 20, 'trie of the keys', 'b');
  return SVG(720, 352, b, 'Aho Corasick trie with failure links');
} };

/* ===== 6.1 Disk model ===== */
FIGS.f61 = { cap: 'Why disk algorithms count block accesses. A file is stored as consecutive blocks. Reading a block that is far from the previous one costs a seek and rotation of several milliseconds, but reading the next neighbouring block costs only the short transfer time. With the typical values used here (9 ms to reach a block, 0.04 ms to transfer a 4 KB block) reading 100 scattered blocks takes about 904 ms, while reading 100 consecutive blocks takes about 13 ms, nearly seventy times faster. Main memory answers in about 100 ns, so one seek is of the order of 10⁵ memory accesses.', draw: function () {
  var b = '', i;
  b += T(20, 20, 'random access: four blocks far apart, four seeks', 'b');
  for (i = 0; i < 12; i++) b += R(20 + i * 52, 44, 48, 28, [1, 5, 8, 10].indexOf(i) >= 0 ? 'r' : '', 3) + T(44 + i * 52, 63, i + 1, 's m', 'm');
  [[1, 5], [5, 8], [8, 10]].forEach(function (p) { var x1 = 44 + p[0] * 52, x2 = 44 + p[1] * 52; b += PA('M ' + x1 + ' 42 Q ' + ((x1 + x2) / 2) + ' 6 ' + (x2 - 4) + ' 42', 'r', 'R'); });
  b += T(20, 100, 'sequential access: one seek, then neighbouring blocks', 'b');
  for (i = 0; i < 12; i++) b += R(20 + i * 52, 110, 48, 28, i >= 3 && i <= 7 ? 'g' : '', 3) + T(44 + i * 52, 129, i + 1, 's m', 'm');
  b += L(44 + 3 * 52, 148, 44 + 7 * 52, 148, 'g', 'G') + T(44 + 5 * 52, 164, 'one seek, then 4 cheap transfers', 's gg', 'm');
  b += T(20, 200, '100 scattered blocks:', 'b') + '<rect x="190" y="186" width="452" height="20" rx="3" class="bx r"/>' + T(650, 201, '≈ 904 ms', 'b rr');
  b += T(20, 234, '100 consecutive blocks:', 'b') + '<rect x="190" y="220" width="6.5" height="20" rx="2" class="bx g"/>' + T(206, 235, '≈ 13 ms (9 + 100 × 0.04)', 'b gg');
  b += T(20, 266, 'Design rule: count block transfers, read in long runs, use big buffers,', 's') + T(20, 282, 'avoid jumping around the file (so quicksort is bad, external merge sort is good).', 's');
  return SVG(720, 292, b, 'Random versus sequential disk access');
} };

/* ===== 6.2 B-tree ===== */
FIGS.f62 = { cap: 'B-tree with minimum degree t = 2: every node holds at most 3 keys (2t − 1) and a node with k keys has k + 1 children. Top: insertion into a full leaf. The leaf [5 8 11] has reached 3 keys, so it is split: the middle key 8 moves up into the parent, the other keys form two nodes. If the parent overflows it is split in turn, and splitting the root is the only way the tree grows taller, which keeps all leaves at the same depth. Bottom: searching for 14 reads one node per level (orange): root, then the middle child. One node is one disk block, so a real B-tree with hundreds of keys per node needs only 3 or 4 block reads for a billion keys.', draw: function () {
  var b = '';
  function node(cx, y, keys, cls) { var w = 14 + keys.length * 28; return R(cx - w / 2, y, w, 28, cls, 4) + keys.map(function (k, i) { return T(cx - w / 2 + 21 + i * 28, y + 19, k, 'b m', 'm'); }).join(''); }
  b += T(20, 18, 'insert: the leaf overflows (3 keys) and is split', 'b');
  b += L(140, 46, 90, 78, 'f') + L(140, 46, 215, 78, 'f') + node(140, 20, [20], 'a') + node(90, 80, [5, 8, 11], 'r') + node(215, 80, [25], '');
  b += T(90, 128, '3 keys = 2t − 1: full', 's rr', 'm');
  b += L(300, 94, 370, 94, 'f', 'A') + T(335, 84, 'split', 's', 'm') + T(335, 114, '8 moves up', 's hh', 'm');
  b += L(520, 46, 440, 78, 'f') + L(520, 46, 520, 78, 'f') + L(520, 46, 600, 78, 'f') + node(520, 20, [8, 20], 'h') + node(440, 80, [5], 'g') + node(520, 80, [11], 'g') + node(600, 80, [25], '');
  b += T(520, 128, 'height unchanged, all leaves at one depth', 's', 'm');
  b += T(20, 170, 'search for 14: one node (disk block) per level', 'b');
  b += L(360, 196, 200, 246, 'f') + L(360, 196, 360, 246, 'h', 'H') + L(360, 196, 520, 246, 'f') + node(360, 180, [8, 20], 'h') + node(200, 248, [5], '') + node(360, 248, [11, 14], 'h') + node(520, 248, [25, 30], '');
  b += T(130, 206, '14 > 8, 14 < 20:', 's', 'm') + T(130, 222, 'take the middle child', 's', 'm') + T(450, 296, 'found: 2 block reads', 'b gg', 'm');
  b += T(20, 312, 'Height ≤ log_t((n+1)/2); search, insert and delete each touch one root-to-leaf path: O(log_t n) block accesses.', 's');
  return SVG(720, 326, b, 'B-tree split and search');
} };

/* ---------- renderer ---------- */
function renderFigs() {
  var uid = 0;
  document.querySelectorAll('[data-fig]').forEach(function (el) {
    var f = FIGS[el.getAttribute('data-fig')];
    if (!f) return;
    try { FU = ++uid; el.innerHTML = '<figure class="fig">' + f.draw() + '<figcaption>' + f.cap + '</figcaption></figure>'; } catch (e) { el.textContent = 'Figure failed: ' + e.message; }
  });
}
