/* ---------- topic-based structure: one tab (page) per topic, with sub-tabs ---------- */
var GROUPS = { 1: 'Complexity', 2: 'Recursion and graphs', 3: 'Paths, trees and search', 4: 'Matching, flow and design', 5: 'Strings', 6: 'External memory' };
var TOPICS = [], TOPIC_BY = {};
function topicNum(k) { var t = TOPIC_BY[k]; return t ? t.num : k; }
function topicName(k) { var t = TOPIC_BY[k]; return t ? t.title : k; }

/* one-line summaries shown at the top of every topic, and used for the cheat sheet */
var GLANCE = {
  f11: { alg: 'Asymptotic notation O, Ω, Θ', idea: 'O is an upper bound, Ω a lower bound, Θ both. Drop constants and lower-order terms.', cost: 'not an algorithm', exam: 'True/false claims such as n² + 10n = O(n²); symmetry of Θ.' },
  f12: { alg: 'Ladder of growth classes', idea: '1 < log n < √n < n < n log n < n² < n³ < 2ⁿ < n!. Polynomial is eventually below exponential.', cost: 'not an algorithm', exam: 'Order a list of functions; decide whether f = o(g) or Θ(g).' },
  f13: { alg: 'Counting loop iterations', idea: 'Count the dots of the loop nest: rectangle, triangle or halving rows.', cost: 'Θ(n log n), Θ(n), Θ(n²) for the three typical nests', exam: 'Give Θ and the exact count for n = 16.' },
  f14: { alg: 'Predicting time from two measurements', idea: 'Run n and 2n; the ratio of times is 2ᵏ for time c·nᵏ.', cost: 'ratio 2, 4, 8 = linear, quadratic, cubic', exam: '2 s for n, 16 s for 2n: which class?' },
  f15: { alg: 'Best, worst, average case', idea: 'Linear search: 1 comparison at best, n at worst, (n+1)/2 on average.', cost: 'Θ(1) / Θ(n) / Θ(n)', exam: 'Say which case a statement is about.' },
  f21: { alg: 'Recursion tree', idea: 'Draw the tree, add the work per level, then multiply or compare the level sums.', cost: 'equal levels: Θ(n log n); growing: leaves win; shrinking: root wins', exam: 'T(n) = 2T(n/2) + n and variants; give the level sums.' },
  f22: { alg: 'Graph vocabulary, list and matrix', idea: 'Adjacency list stores real neighbours; matrix stores V × V cells.', cost: 'list Θ(V+E) memory, matrix Θ(V²)', exam: 'Choose list or matrix and justify with an algorithm.' },
  f23: { alg: 'Depth-first search (DFS)', idea: 'Colours WHITE, GRAY, BLACK. An edge to a GRAY vertex is a back edge: a cycle.', cost: 'Θ(V + E) with lists', exam: 'Cycle test, topological order, components in Java.' },
  f24: { alg: 'Strongly connected components', idea: 'DFS on G, then DFS on the reversed graph in decreasing finishing time.', cost: 'Θ(V + E)', exam: 'Find the components of a given digraph; draw the component DAG.' },
  f31: { alg: 'Dijkstra, Bellman–Ford', idea: 'Relax edges; Dijkstra always settles the closest frontier vertex (needs weights ≥ 0).', cost: 'Dijkstra O((V+E) log V); Bellman–Ford Θ(V·E)', exam: 'Table of tentative distances by hand; why negative edges break Dijkstra.' },
  f32: { alg: 'Floyd–Warshall', idea: 'D[i][j] = min(D[i][j], D[i][k] + D[k][j]) with k as the outer loop.', cost: 'Θ(V³)', exam: 'Fill the table round by round.' },
  f33: { alg: 'Kruskal and Prim (MST)', idea: 'Cut property: the cheapest edge across any cut is in some MST.', cost: 'O(E log V)', exam: 'List the accepted edges in order and the total weight.' },
  f34: { alg: 'Breadth-first search (BFS)', idea: 'A queue explores in layers; the first time a vertex is seen is along a fewest-edge path.', cost: 'Θ(V + E)', exam: 'Shortest path in edges, bipartite test, countWithin.' },
  f35: { alg: 'Articulation points', idea: 'num/low on a DFS tree: u is a cut vertex if a child has low[w] ≥ num[u].', cost: 'Θ(V + E)', exam: 'Compute num and low by hand and list the cut vertices.' },
  f41: { alg: 'Bipartite matching', idea: 'Find an augmenting path (free → matched → … → free) and flip it: the matching grows by one.', cost: 'O(V · E)', exam: 'Run augmenting paths on a small bipartite graph.' },
  f42: { alg: 'Maximum flow (Edmonds–Karp)', idea: 'Push the bottleneck along a BFS path in the residual graph until none is left.', cost: 'O(V · E²)', exam: 'Show every augmenting path and the min cut.' },
  f43: { alg: 'Divide and conquer, DP, greedy, backtracking', idea: 'DP stores answers of overlapping subproblems; divide and conquer has disjoint ones.', cost: 'depends: table size × work per cell', exam: 'Fill a DP table for f(n) = 1 + min{…}; explain DP versus D&C.' },
  f51: { alg: 'KMP string search', idea: 'The prefix function stores the longest border; after a mismatch the pattern shifts without re-reading text.', cost: 'Θ(n + m)', exam: 'Compute the prefix function of a given pattern.' },
  f52: { alg: 'Suffix array', idea: 'Sort all suffixes; a pattern is an interval found by binary search.', cost: 'search O(m log n)', exam: 'Write SA for banana/mississippi and search a pattern.' },
  f53: { alg: 'Edit distance', idea: 'd[i][j] = min(delete, insert, match or replace) over three neighbour cells.', cost: 'Θ(n · m)', exam: 'Fill the table and read one cheapest edit script.' },
  f54: { alg: 'Aho–Corasick', idea: 'Trie of all keys plus failure links; the text is read once.', cost: 'Θ(n + total key length + matches)', exam: 'Draw the trie with failure links and the output sets.' },
  f61: { alg: 'Disk model', idea: 'A seek costs about 10⁵ memory accesses, so count block accesses, and read neighbours.', cost: 'block accesses, not operations', exam: 'Compute I/O costs; why quicksort is poor on disk.' },
  f62: { alg: 'B-tree', idea: 'Wide nodes (one block each) keep the tree very low; splits keep leaves at one depth.', cost: 'O(log_t n) block reads', exam: 'Insert keys with t = 2 (split at 3 keys), draw the tree.' }
};

/* classify any question (worked question, quiz question, past-exam question) into a topic by its week and its words */
var TOPIC_RULES = {
  1: [['f15', /best case|worst case|average case|linear search/i], ['f14', /ratio|seconds|measur|predict|doubl|2 s for|takes/i], ['f13', /loop|iteration|nest/i], ['f12', /order|ladder|slowest|fastest|polynomial|exponential/i]],
  2: [['f24', /strongly|SCC/i], ['f21', /recursion tree|recurrence|T\(n\)|nested loop|two calls|one call|ZZ/i], ['f22', /adjacency|free tree|special graph|bipartite|2-connected|degree|matrix|vocabular/i], ['f23', /DFS|depth|GRAY|cycle|DAG|topolog|component/i]],
  3: [['f35', /articulation|2-connected|cut vertex/i], ['f32', /Floyd|all pairs/i], ['f33', /spanning|Kruskal|Prim|cut property/i], ['f34', /BFS|breadth/i], ['f31', /Dijkstra|shortest|Bellman|negative|close circle/i]],
  4: [['f41', /matching|augmenting path/i], ['f42', /flow|cut|residual|Edmonds/i]],
  5: [['f54', /Aho|failure|many patterns|many keys/i], ['f52', /suffix/i], ['f53', /edit|flaw/i], ['f51', /KMP|prefix function|border/i]],
  6: [['f62', /B-tree|AVL|hash|height|Inserting a key/i], ['f61', /disk|mass storage|quicksort|external|merging|runs|block/i]]
};
var TOPIC_DEFAULT = { 1: 'f11', 2: 'f23', 3: 'f31', 4: 'f43', 5: 'f51', 6: 'f61' };
function topicOfText(text, w) {
  var rules = TOPIC_RULES[w] || [];
  for (var i = 0; i < rules.length; i++) if (rules[i][1].test(text)) return rules[i][0];
  return TOPIC_DEFAULT[w];
}

/* ---------- running the JavaScript twin of a demo in the code box ---------- */
var DEMO_WORKER_SRC = 'self.onmessage=function(e){var out=[];function fmt(x){return typeof x==="string"?x:(typeof x==="object"&&x!==null?JSON.stringify(x):String(x));}var print=function(){out.push([].slice.call(arguments).map(fmt).join(" "));if(out.length>3000)throw new Error("too much output");};try{(new Function("print",e.data))(print);self.postMessage({out:out.join("\\n")});}catch(err){self.postMessage({out:out.join("\\n"),error:String(err&&err.message||err)});}};';
function runDemoJS(code, done) {
  var finished = false, worker = null, timer;
  function finish(r) { if (finished) return; finished = true; clearTimeout(timer); if (worker) { try { worker.terminate(); } catch (e) { } } done(r); }
  function inPage() {
    var out = [];
    function fmt(x) { return typeof x === 'string' ? x : (typeof x === 'object' && x !== null ? JSON.stringify(x) : String(x)); }
    try { (new Function('print', code))(function () { out.push([].slice.call(arguments).map(fmt).join(' ')); }); finish({ out: out.join('\n') }); } catch (e) { finish({ out: out.join('\n'), error: String(e && e.message || e) }); }
  }
  try {
    worker = new Worker(URL.createObjectURL(new Blob([DEMO_WORKER_SRC], { type: 'text/javascript' })));
    worker.onmessage = function (ev) { finish(ev.data); };
    worker.onerror = function () { worker = null; inPage(); };
    timer = setTimeout(function () { finish({ out: '', error: 'Time limit (6 seconds) exceeded: an endless loop?' }); }, 6000);
    worker.postMessage(code);
  } catch (e) { worker = null; inPage(); }
}
function copyText(t, msgEl) {
  function ok() { if (msgEl) msgEl.textContent = 'Copied.'; }
  function manual() { var ta = document.createElement('textarea'); ta.value = t; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); ok(); } catch (e) { if (msgEl) msgEl.textContent = 'Select the text and copy it by hand.'; } ta.remove(); }
  try { navigator.clipboard.writeText(t).then(ok, manual); } catch (e) { manual(); }
}

function codePanel(key) {
  var js = typeof JSDEMO !== 'undefined' && JSDEMO[key], jv = typeof JDEMO !== 'undefined' && JDEMO[key];
  if (!js && !jv) return '<p class="small">No program for this topic.</p>';
  var h = '<div class="callout"><b class="t">Run it right here</b>This is a small program that explains the topic. Press <b>Run</b> (or Ctrl + Enter): it executes in your browser and prints its steps. Edit anything and run again; <b>Reset</b> restores the original. The same program exists in <b>Java</b> below, because the exam is in Java.</div>';
  if (js) h += '<div class="runbox"><div class="runbar"><b>JavaScript version</b><span class="grow"></span><button type="button" class="primary" data-a="run">Run</button><button type="button" data-a="reset">Reset</button><button type="button" data-a="copyjs">Copy</button></div><textarea class="exeditor jsed" spellcheck="false" rows="16" aria-label="Program for ' + key + '">' + esc(js.code) + '</textarea><div class="runout" aria-live="polite"><span class="small">Output appears here.</span></div></div>';
  if (jv) h += '<details class="jcode"><summary>Java version <span class="small">Demo.java, ' + jv.code.split('\n').length + ' lines. Run it on your computer with <code>java Demo.java</code> (JDK 11 or newer)</span></summary>' +
    '<p class="small">A browser cannot run Java, so the output below was captured from a real run on a JDK. Copy or download the file and compare your own run with it.</p>' +
    '<div class="jbar"><button type="button" data-j="code" aria-pressed="true">Code</button><button type="button" data-j="out" aria-pressed="false">Output of the Java run</button><span class="grow"></span><button type="button" data-j="copy">Copy</button><button type="button" data-j="dl">Download Demo.java</button></div>' +
    '<textarea class="exeditor jed" spellcheck="false" rows="18" readonly aria-label="Demo.java for ' + key + '">' + esc(jv.code) + '</textarea><pre class="code jout" hidden>' + esc(jv.out) + '</pre><p class="small jmsg" aria-live="polite"></p></details>';
  return h;
}
function wireCodePanel(root, key) {
  var js = typeof JSDEMO !== 'undefined' && JSDEMO[key], jv = typeof JDEMO !== 'undefined' && JDEMO[key];
  var ed = root.querySelector('.jsed'), out = root.querySelector('.runout');
  var saved = null; try { saved = localStorage.getItem('dsa2-demo-' + key); } catch (e) { }
  if (ed && saved) ed.value = saved;
  function run() {
    out.innerHTML = '<span class="small">Running …</span>';
    runDemoJS(ed.value, function (r) { out.innerHTML = '<pre class="code">' + esc(r.out || '') + '</pre>' + (r.error ? '<div class="exout bad"><b>Problem:</b> ' + esc(r.error) + '</div>' : ''); });
  }
  if (ed) {
    ed.oninput = function () { try { localStorage.setItem('dsa2-demo-' + key, ed.value); } catch (e) { } };
    ed.onkeydown = function (ev) {
      if (ev.key === 'Tab') { ev.preventDefault(); var s = ed.selectionStart; ed.value = ed.value.slice(0, s) + '  ' + ed.value.slice(ed.selectionEnd); ed.selectionStart = ed.selectionEnd = s + 2; ed.oninput(); }
      if ((ev.ctrlKey || ev.metaKey) && ev.key === 'Enter') { ev.preventDefault(); run(); }
    };
  }
  root.querySelectorAll('.runbar button').forEach(function (b) {
    b.onclick = function () {
      var a = b.getAttribute('data-a');
      if (a === 'run') run();
      else if (a === 'reset') { ed.value = js.code; ed.oninput(); out.innerHTML = '<span class="small">Original program restored.</span>'; }
      else if (a === 'copyjs') copyText(ed.value, out);
    };
  });
  var box = root.querySelector('.jcode');
  if (box) {
    var jed = box.querySelector('.jed'), jout = box.querySelector('.jout'), msg = box.querySelector('.jmsg');
    box.querySelectorAll('.jbar button').forEach(function (b) {
      b.onclick = function () {
        var a = b.getAttribute('data-j');
        if (a === 'code' || a === 'out') { jed.hidden = a !== 'code'; jout.hidden = a !== 'out'; box.querySelector('[data-j=code]').setAttribute('aria-pressed', a === 'code'); box.querySelector('[data-j=out]').setAttribute('aria-pressed', a === 'out'); }
        else if (a === 'copy') copyText(jv.code, msg);
        else if (a === 'dl') { try { exDownload('Demo.java', jv.code); msg.textContent = 'If nothing was saved (some viewers block downloads), use Copy and paste into a file named Demo.java.'; } catch (e) { msg.textContent = 'Download blocked here: use Copy.'; } }
      };
    });
  }
}

/* ---------- worked questions, quiz and past-exam questions of one topic ---------- */
function qaHtml(q, label) { return '<details class="qa"><summary>' + esc(label) + '<span class="qpts">' + q.pts + ' points</span></summary><div class="body"><p>' + q.q + '</p><div class="ans"><b>Solution</b>' + q.a() + '</div></div></details>'; }

function tagQuestions() {
  Object.keys(QA).forEach(function (wk) { QA[wk].forEach(function (q) { q.topic = topicOfText((q.title || '') + ' ' + q.q, +wk.slice(1)); }); });
  QZ.forEach(function (q) { q.topic = topicOfText(q.q, q.w); });
  BANK.forEach(function (q) { q.topic = topicOfText(q.title + ' ' + q.variants[0].text, q.w); });
}

function questionsPanel(key) {
  var h = '', n = 0;
  Object.keys(QA).forEach(function (wk) { QA[wk].forEach(function (q, i) { if (q.topic === key) { n++; h += qaHtml(q, 'Worked question ' + n + (q.title ? ' · ' + q.title : '')); } }); });
  var bank = '';
  BANK.forEach(function (q, i) { if (q.topic === key) bank += bankCard(q, i); });
  if (h) h = '<h4>Practice questions with full solutions</h4>' + h;
  if (bank) h += '<h4>From the real past papers</h4>' + bank;
  return h || '<p class="small">No separate written questions for this topic. Use the exercises and the quiz.</p>';
}

/* ---------- build everything ---------- */
var SUBTABS = [['theory', 'Theory'], ['lab', 'Visual lab'], ['code', 'Program'], ['ex', 'Exercises'], ['q', 'Questions'], ['quiz', 'Quiz']];
var TOPIC_TAB = {};

function buildTopics() {
  var main = document.querySelector('main'), firstOld = document.getElementById('home').nextElementSibling;
  for (var w = 1; w <= 6; w++) {
    var sec = document.getElementById('w' + w); if (!sec) continue;
    var cur = null;
    Array.prototype.slice.call(sec.children).forEach(function (el) {
      if (el.tagName === 'H3') {
        var m = el.textContent.match(/^(\d)\.(\d)\s+(.*)$/);
        cur = m ? { key: 'f' + m[1] + m[2], w: w, num: m[1] + '.' + m[2], title: m[3], theory: [], labs: [] } : null;
        if (cur) { TOPICS.push(cur); TOPIC_BY[cur.key] = cur; }
        return;
      }
      if (!cur) return;
      if (el.hasAttribute('data-lab')) cur.labs.push(el); else cur.theory.push(el);
    });
  }
  TOPICS.forEach(function (t, idx) {
    var s = document.createElement('section'); s.className = 'page topic'; s.id = 't-' + t.key;
    var g = GLANCE[t.key] || {};
    var head = document.createElement('div'); head.className = 'thead';
    head.innerHTML = '<span class="pill">' + esc(GROUPS[t.w]) + '</span><span class="pill">Topic ' + t.num + '</span><h2><span class="badge">' + t.num + '</span>' + esc(t.title) + '</h2>';
    s.appendChild(head);
    var tabs = document.createElement('div'); tabs.className = 'tabs subtabs'; tabs.setAttribute('role', 'tablist'); s.appendChild(tabs);
    var panels = {};
    SUBTABS.forEach(function (st) { var p = document.createElement('div'); p.className = 'panel'; p.setAttribute('data-p', st[0]); p.hidden = true; s.appendChild(p); panels[st[0]] = p; });
    /* theory */
    if (g.idea) { var gl = document.createElement('div'); gl.className = 'glance'; gl.innerHTML = '<div><b>In one line</b>' + esc(g.idea) + '</div><div><b>Cost</b>' + esc(g.cost) + '</div><div><b>In the exam</b>' + esc(g.exam) + '</div>'; panels.theory.appendChild(gl); }
    t.theory.forEach(function (el) { panels.theory.appendChild(el); });
    /* lab */
    t.labs.forEach(function (el) { panels.lab.appendChild(el); });
    /* code, exercises, questions, quiz */
    panels.code.innerHTML = codePanel(t.key);
    wireCodePanel(panels.code, t.key);
    mountExercises(panels.ex, EX.filter(function (e) { return e.topic === t.key; }));
    panels.q.innerHTML = questionsPanel(t.key);
    renderQuiz(panels.quiz, t.key);
    /* sub-tab buttons (hide the ones that are empty) */
    var counts = { lab: t.labs.length, ex: EX.filter(function (e) { return e.topic === t.key; }).length, quiz: QZ.filter(function (q) { return q.topic === t.key; }).length };
    SUBTABS.forEach(function (st) {
      if (counts[st[0]] === 0) return;
      var b = document.createElement('button'); b.type = 'button'; b.setAttribute('role', 'tab'); b.setAttribute('data-t', st[0]);
      b.innerHTML = st[1] + (counts[st[0]] ? ' <span class="cnt">' + counts[st[0]] + '</span>' : '');
      tabs.appendChild(b);
    });
    tabs.onclick = function (ev) { var b = ev.target.closest('button'); if (!b) return; showTab(t.key, b.getAttribute('data-t')); };
    /* previous / next */
    var nav = document.createElement('div'); nav.className = 'topicnav';
    var prev = TOPICS[idx - 1], next = TOPICS[idx + 1];
    nav.innerHTML = (prev ? '<a href="#t-' + prev.key + '">← ' + esc(prev.num + ' ' + prev.title) + '</a>' : '<span></span>') + (next ? '<a href="#t-' + next.key + '">' + esc(next.num + ' ' + next.title) + ' →</a>' : '<a href="#code">All exercises →</a>');
    s.appendChild(nav);
    main.insertBefore(s, firstOld);
  });
  for (w = 1; w <= 6; w++) { var old = document.getElementById('w' + w); if (old) old.remove(); }
  TOPICS.forEach(function (t) { showTab(t.key, 'theory'); });
}
function showTab(key, tab) {
  var s = document.getElementById('t-' + key); if (!s) return;
  TOPIC_TAB[key] = tab;
  s.querySelectorAll('.subtabs button').forEach(function (b) { b.setAttribute('aria-selected', String(b.getAttribute('data-t') === tab)); b.setAttribute('aria-pressed', String(b.getAttribute('data-t') === tab)); });
  s.querySelectorAll(':scope > .panel').forEach(function (p) { p.hidden = p.getAttribute('data-p') !== tab; });
}

function buildNav() {
  var nav = document.getElementById('navTopics'); if (!nav) return;
  var h = '';
  for (var w = 1; w <= 6; w++) {
    h += '<div class="navgroup"><div class="navhead">' + esc(GROUPS[w]) + '</div>';
    TOPICS.filter(function (t) { return t.w === w; }).forEach(function (t) {
      h += '<a href="#t-' + t.key + '" data-k="' + t.key + '"><span class="tn">' + t.num + '</span><span class="tt">' + esc(t.title) + '</span><span class="dot" data-dot="' + t.key + '"></span></a>';
    });
    h += '</div>';
  }
  nav.innerHTML = h;
  var q = document.getElementById('navSearch');
  if (q) q.oninput = function () {
    var v = q.value.trim().toLowerCase();
    nav.querySelectorAll('a').forEach(function (a) {
      var t = TOPIC_BY[a.getAttribute('data-k')], g = GLANCE[t.key] || {};
      var hay = (t.num + ' ' + t.title + ' ' + (g.alg || '') + ' ' + (g.idea || '')).toLowerCase();
      a.style.display = !v || hay.indexOf(v) >= 0 ? '' : 'none';
    });
    nav.querySelectorAll('.navgroup').forEach(function (g) { var any = Array.prototype.some.call(g.querySelectorAll('a'), function (a) { return a.style.display !== 'none'; }); g.style.display = any ? '' : 'none'; });
  };
}

function refreshProgress() {
  var solved = exSolved();
  TOPICS.forEach(function (t) {
    var list = EX.filter(function (e) { return e.topic === t.key; }), n = list.filter(function (e) { return solved[e.id]; }).length;
    document.querySelectorAll('[data-dot="' + t.key + '"]').forEach(function (d) { d.textContent = list.length ? n + '/' + list.length : ''; d.className = 'dot' + (list.length && n === list.length ? ' full' : n ? ' part' : ''); });
  });
  var total = EX.filter(function (e) { return solved[e.id]; }).length;
  var bar = document.getElementById('homeProg');
  if (bar) {
    var qs = {}; try { qs = JSON.parse(localStorage.getItem(QZ_KEY) || '{}'); } catch (e) { }
    var qa = 0, qr = 0; QZ.forEach(function (q, i) { if (qs[i] !== undefined) { qa++; if (qs[i] === q.a) qr++; } });
    bar.innerHTML = '<div class="pbar"><div style="width:' + Math.round(total / EX.length * 100) + '%"></div></div><p class="small">Exercises solved: <b>' + total + ' of ' + EX.length + '</b> · quiz answered: <b>' + qa + ' of ' + QZ.length + '</b> (' + qr + ' correct)</p>';
  }
}

function buildHome() {
  var grid = document.querySelector('#home .mapgrid'); if (!grid) return;
  var h = '';
  for (var w = 1; w <= 6; w++) {
    h += '<div class="gblock"><h4>' + esc(GROUPS[w]) + '</h4>';
    TOPICS.filter(function (t) { return t.w === w; }).forEach(function (t) { var g = GLANCE[t.key] || {}; h += '<a href="#t-' + t.key + '"><b>' + t.num + ' · ' + esc(t.title) + '</b><span>' + esc(g.idea || '') + '</span></a>'; });
    h += '</div>';
  }
  grid.className = 'topicgrid';
  grid.innerHTML = h;
  var hs = document.getElementById('heroStats');
  if (hs) {
    var n = function (v, l) { return '<div class="stat"><b>' + v + '</b><span>' + l + '</span></div>'; };
    hs.innerHTML = n(TOPICS.length, 'topics') + n(typeof EX !== 'undefined' ? EX.length : 66, 'coding exercises') + n(typeof QZ !== 'undefined' ? QZ.length : 0, 'quiz questions') + n(23, 'runnable Java programs');
  }
}

function buildCheat() {
  var host = document.getElementById('cheatBox'); if (!host) return;
  var h = '<div class="tw"><table><thead><tr><th>Topic</th><th>Idea in one line</th><th>Cost</th><th>In the exam</th></tr></thead><tbody>';
  TOPICS.forEach(function (t) { var g = GLANCE[t.key] || {}; h += '<tr><td><a href="#t-' + t.key + '"><b>' + t.num + '</b> ' + esc(g.alg || t.title) + '</a></td><td>' + esc(g.idea) + '</td><td>' + esc(g.cost) + '</td><td>' + esc(g.exam) + '</td></tr>'; });
  host.innerHTML = h + '</tbody></table></div>';
}

function appInit() {
  tagQuestions();
  buildTopics();
  buildNav();
  buildHome();
  buildCheat();
  refreshProgress();
}
