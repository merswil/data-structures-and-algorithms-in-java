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
  if (!jv) return '<p class="small">No program for this topic.</p>';
  var h = '';
  js = null;
  if (jv) {
    var vs = [{ id: 'plain', title: 'Java version', d: jv }];
    if (jv.tra) vs.push({ id: 'tra', title: 'The same topic with the course library (fi.uef.cs.tra)', d: jv.tra });
    vs.forEach(function (v) {
      h += '<div class="runbox javabox" data-v="' + v.id + '"><div class="runbar"><b class="jb">' + esc(v.title) + '</b><span class="grow"></span><button type="button" class="primary" data-ja="run">Run Java</button><button type="button" data-ja="reset">Reset</button><button type="button" data-ja="copy">Copy</button><button type="button" data-ja="dl">Download</button></div>' +
        '<p class="small">Real Java: your code is compiled and run in the browser by a Java virtual machine (CheerpJ). Edit anything and press <b>Run Java</b> (or Ctrl + Enter). The class must be called <code>Demo</code>.' + (v.id === 'tra' ? ' The course library <code>tra2017.jar</code> is already on the class path, so <code>import fi.uef.cs.tra.*;</code> works.' : '') + '</p>' +
        '<textarea class="exeditor jed" spellcheck="false" rows="18" aria-label="' + esc(v.title) + ' for ' + key + '">' + esc(v.d.code) + '</textarea><div class="runout jrun" aria-live="polite"><span class="small">Output appears here. The output of a run on a JDK is stored below for comparison.</span></div>' +
        '<details class="jstored"><summary>Output of a reference run on a JDK</summary><pre class="code jout">' + esc(v.d.out) + '</pre></details></div>';
    });
  }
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
  root.querySelectorAll('.javabox').forEach(function (box) {
    var vid = box.getAttribute('data-v'), vd = vid === 'tra' ? jv.tra : jv;
    var jed = ED.enhance(box.querySelector('.jed')), jr = box.querySelector('.jrun');
    var js2 = null; try { js2 = localStorage.getItem('dsa2-java-' + key + (vid === 'tra' ? '-tra' : '')); } catch (e) { }
    if (js2) jed.value = js2;
    function jrun() {
      jr.innerHTML = '<span class="small">Starting …</span>';
      runJava(jed.value, function (m) { jr.innerHTML = '<span class="small">' + esc(m) + '</span>'; }).then(function (r) {
        if (r.status === 'OK') jr.innerHTML = '<pre class="code">' + esc(r.text) + '</pre><p class="small good">Ran with exit status 0.</p>';
        else if (r.status === 'COMPILE_ERROR') jr.innerHTML = '<div class="exout bad"><b>Compile error</b><pre class="code">' + esc(r.text) + '</pre></div>';
        else if (r.status === 'RUNTIME_ERROR') jr.innerHTML = '<div class="exout bad"><b>The program stopped with an exception</b><pre class="code">' + esc(r.text) + '</pre></div>';
        else if (r.status === 'INTERNAL_ERROR') jr.innerHTML = '<div class="exout bad"><b>The Java runner failed</b><pre class="code">' + esc(r.text) + '</pre><p class="small">Send this message to your helper if it keeps happening.</p></div>';
        else if (r.text === 'NOHOST') jr.innerHTML = '<div class="callout warn"><b class="t">Open the hosted site</b>Real Java runs on the published website (GitHub Pages), because the Java runtime files are loaded from there. In this preview use the stored output below, or open <code>https://' + 'merswil.github.io/data-structures-and-algorithms-in-java/</code>.</div>';
        else jr.innerHTML = '<div class="exout bad"><b>The Java runtime could not start</b><p>' + esc(r.text === 'LOADER' ? 'The CheerpJ loader could not be downloaded. Check your internet connection and try again.' : r.text) + '</p><p class="small">If the problem stays, the files <code>java-runtime/runner.jar</code>, <code>ecj.jar</code>, <code>boot.jar</code> and <code>tra2017.jar</code> may be missing on the site.</p></div>';
      });
    }
    jed.oninput = function () { try { localStorage.setItem('dsa2-java-' + key + (vid === 'tra' ? '-tra' : ''), jed.value); } catch (e) { } };
    jed.onkeydown = function (ev) {
      if (ev.key === 'Tab') { ev.preventDefault(); var s = jed.selectionStart; jed.value = jed.value.slice(0, s) + '    ' + jed.value.slice(jed.selectionEnd); jed.selectionStart = jed.selectionEnd = s + 4; jed.oninput(); }
      if ((ev.ctrlKey || ev.metaKey) && ev.key === 'Enter') { ev.preventDefault(); jrun(); }
    };
    box.querySelectorAll('[data-ja]').forEach(function (b) {
      b.onclick = function () {
        var a = b.getAttribute('data-ja');
        if (a === 'run') jrun();
        else if (a === 'reset') { jed.value = vd.code; jed.oninput(); jr.innerHTML = '<span class="small">Original program restored.</span>'; }
        else if (a === 'copy') copyText(jed.value, jr);
        else if (a === 'dl') { try { exDownload('Demo.java', jed.value); jr.innerHTML = '<span class="small">If nothing was saved (some viewers block downloads), use Copy and paste into a file named Demo.java.</span>'; } catch (e) { jr.innerHTML = '<span class="small">Download blocked here: use Copy.</span>'; } }
      };
    });
  });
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
    var panels = {};
    SUBTABS.forEach(function (st) { var p = document.createElement('div'); p.className = 'panel'; p.setAttribute('data-p', st[0]); s.appendChild(p); panels[st[0]] = p; });
    /* theory */
    t.theory.forEach(function (el) { panels.theory.appendChild(el); });
    var fbox = factBox(t.key); if (fbox) panels.theory.appendChild(fbox);
    var dbox = defBox(t.key); if (dbox) { var first = panels.theory.querySelector('.callout, div[data-fig], .tw'); var lead = panels.theory.querySelector('p'); if (lead && lead.nextSibling) panels.theory.insertBefore(dbox, lead.nextSibling); else panels.theory.insertBefore(dbox, panels.theory.firstChild); }
    /* lab */
    t.labs.forEach(function (el) { panels.lab.appendChild(el); });
    /* code, exercises, questions, quiz */
    panels.code.innerHTML = codePanel(t.key);
    wireCodePanel(panels.code, t.key);
    mountExercises(panels.ex, EX.filter(function (e) { return e.topic === t.key; }));
    panels.q.innerHTML = questionsPanel(t.key);
    renderQuiz(panels.quiz, t.key);
    /* one page: a heading before every section, empty sections are dropped */
    var empty = { lab: !t.labs.length, ex: !EX.some(function (e) { return e.topic === t.key; }), quiz: !QZ.some(function (q) { return q.topic === t.key; }), q: /^<p class="small">No separate/.test(panels.q.innerHTML) };
    SUBTABS.forEach(function (st) {
      var p = panels[st[0]];
      if (empty[st[0]] || !p.innerHTML.trim() && !p.children.length) { p.remove(); return; }
      var h = document.createElement('h3'); h.className = 'sec'; h.id = t.key + '-' + st[0]; h.textContent = st[1]; p.insertBefore(h, p.firstChild);
    });
    /* previous / next */
    var nav = document.createElement('div'); nav.className = 'topicnav';
    var prev = TOPICS[idx - 1], next = TOPICS[idx + 1];
    nav.innerHTML = (prev ? '<a href="#t-' + prev.key + '">← ' + esc(prev.num + ' ' + prev.title) + '</a>' : '<span></span>') + (next ? '<a href="#t-' + next.key + '">' + esc(next.num + ' ' + next.title) + ' →</a>' : '<a href="#code">All exercises →</a>');
    s.appendChild(nav);
    main.insertBefore(s, firstOld);
  });
  for (w = 1; w <= 6; w++) { var old = document.getElementById('w' + w); if (old) old.remove(); }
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
  TOPICS.forEach(function (t) { var l = EX.filter(function (e) { return e.topic === t.key; }), n = l.filter(function (e) { return solved[e.id]; }).length; document.querySelectorAll('[data-bar="' + t.key + '"]').forEach(function (i) { i.style.width = (l.length ? Math.round(n / l.length * 100) : 0) + '%'; }); });
  var pill = document.getElementById('progressPill'); if (pill) pill.textContent = total + ' solved';
  var bar = document.getElementById('homeProg');
  if (bar) {
    var qs = {}; try { qs = JSON.parse(localStorage.getItem(QZ_KEY) || '{}'); } catch (e) { }
    var qa = 0, qr = 0; QZ.forEach(function (q, i) { if (qs[i] !== undefined) { qa++; if (qs[i] === q.a) qr++; } });
    bar.innerHTML = '<div class="pbar"><div style="width:' + Math.round(total / EX.length * 100) + '%"></div></div><p class="small">Exercises solved: <b>' + total + ' of ' + EX.length + '</b> · quiz answered: <b>' + qa + ' of ' + QZ.length + '</b> (' + qr + ' correct)</p>';
  }
}

function buildHome() {
  var grid = document.querySelector('#home .mapgrid'); if (!grid) return;
  var h = '', roman = ['I', 'II', 'III', 'IV', 'V', 'VI'];
  for (var w = 1; w <= 6; w++) {
    h += '<section class="part-card"><div class="part-head"><span class="part-id">Part ' + roman[w - 1] + '</span><h3>' + esc(GROUPS[w]) + '</h3></div><ul class="mod-list">';
    TOPICS.filter(function (t) { return t.w === w; }).forEach(function (t) {
      var n = EX.filter(function (e) { return e.topic === t.key; }).length;
      h += '<li class="mod-row"><a class="mod-link" href="#t-' + t.key + '"><span class="num">' + t.num + '</span><span class="t">' + esc(t.title) + '</span></a><a class="mod-practice" href="#t-' + t.key + '"><span class="bar"><i data-bar="' + t.key + '" style="width:0%"></i></span><span class="cnt">' + (n ? n + ' exercise' + (n > 1 ? 's' : '') : 'program + quiz') + '</span></a></li>';
    });
    h += '</ul></section>';
  }
  grid.className = 'curriculum';
  grid.innerHTML = h;
  var hs = document.getElementById('heroStats');
  if (hs) {
    var n = function (v, l) { return '<div class="stat"><b>' + v + '</b><span>' + l + '</span></div>'; };
    hs.innerHTML = n(TOPICS.length, 'topics') + n(typeof EX !== 'undefined' ? EX.length : 66, 'coding exercises') + n(typeof QZ !== 'undefined' ? QZ.length : 0, 'quiz questions') + n(23, 'runnable Java programs');
  }
}

/* definitions box: every term of the topic with its exact definition */
function defBox(key) {
  var L = (typeof DEFS !== 'undefined' && DEFS[key]) || null; if (!L) return null;
  var d = document.createElement('div'); d.className = 'defbox';
  var ci = (parseInt(String(key).charAt(1), 10) || 1) % 6;
  d.style.setProperty('--dc', 'var(--c' + ci + ')');
  d.innerHTML = '<div class="deft"><span class="defico">Aa</span><div><b>Definitions</b><span>' + L.length + ' terms, each with a picture</span></div></div><div class="defgrid">' + L.map(function (x, i) {
    var plain = x[0].replace(/<[^>]*>/g, '');
    var ill = (typeof renderIll === 'function') ? renderIll(key, i, plain) : '';
    return '<article class="defcard"><header><span class="defn">' + (i + 1) + '</span><h4>' + x[0] + '</h4></header>' +
      (ill ? '<figure class="defill">' + ill + '</figure>' : '') +
      '<p class="defd">' + x[1] + '</p>' + (x[2] ? '<p class="defex"><b>Example</b>' + x[2] + '</p>' : '') + '</article>';
  }).join('') + '</div>';
  return d;
}
/* key facts and formulas */
function factBox(key) {
  var L = (typeof FACTS !== 'undefined' && FACTS[key]) || null; if (!L) return null;
  var d = document.createElement('div'); d.className = 'defbox factbox';
  d.innerHTML = '<div class="deft"><span class="defico">&Sigma;</span><div><b>Key facts and formulas</b><span>' + L.length + ' rules the exam relies on</span></div></div><div class="factgrid">' + L.map(function (x, i) {
    var m = x.match(/^<b>([\s\S]*?)<\/b>\s*([\s\S]*)$/), ti = m ? m[1].replace(/[.:\s]+$/, '') : 'Remember', bo = m ? m[2] : x;
    return '<article class="factcard"><header><span class="defn">' + (i + 1) + '</span><h4>' + ti + '</h4></header><p>' + bo + '</p></article>';
  }).join('') + '</div>';
  return d;
}
function buildGlossary() {
  var host = document.getElementById('glossBox'); if (!host || typeof DEFS === 'undefined') return;
  var rows = [];
  TOPICS.forEach(function (t) { (DEFS[t.key] || []).forEach(function (x) { rows.push({ t: t, term: x[0], def: x[1], ex: x[2] }); }); });
  rows.sort(function (a, b) { return a.term.replace(/<[^>]*>/g, '').toLowerCase() < b.term.replace(/<[^>]*>/g, '').toLowerCase() ? -1 : 1; });
  host.innerHTML = '<input type="search" id="glossQ" class="glossq" placeholder="Search ' + rows.length + ' definitions (for example: cut, residual, border)"><div id="glossList"></div>';
  var list = host.querySelector('#glossList');
  function draw(q) {
    q = q.toLowerCase(); var n = 0;
    list.innerHTML = rows.filter(function (r) { return !q || (r.term + ' ' + r.def).toLowerCase().indexOf(q) >= 0; }).map(function (r) {
      n++; return '<div class="gl"><div class="glt"><b>' + r.term + '</b><a href="#t-' + r.t.key + '">' + r.t.num + ' ' + esc(r.t.title) + '</a></div><div>' + r.def + (r.ex ? ' <i class="defex2">Example: ' + r.ex + '</i>' : '') + '</div></div>';
    }).join('') || '<p class="small">No definition contains that.</p>';
  }
  draw('');
  host.querySelector('#glossQ').oninput = function () { draw(this.value); };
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
  buildGlossary();
  if (typeof traPage === 'function') traPage();
  refreshProgress();
}

/* top navigation: highlight the current section */
function setTop() {
  var id = (location.hash || '#home').slice(1); if (/^t-/.test(id)) id = 'home';
  document.querySelectorAll('#topnav a').forEach(function (a) { if (a.getAttribute('data-top') === id) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
}
window.addEventListener('hashchange', setTop); setTop();

/* Diagrams fill their box, and their text is kept at the same visible size as the page text:
   the font size inside the SVG is divided by the scale the SVG is drawn at (clamped so labels still fit). */
function fitSvgs(root) {
  (root || document).querySelectorAll('svg.figsvg, svg.gsvg, svg.plot').forEach(function (s) {
    var vb = (s.getAttribute('viewBox') || '').split(/[ ,]+/), w = parseFloat(vb[2]), cw = s.clientWidth;
    if (!w || !cw) return;
    var k = cw / w, rootPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    var r = Math.max(0.62, Math.min(1.3, 0.85 * rootPx / k / 13));     // 13 = the designed font size in SVG units
    var v = r.toFixed(3);
    if (s.getAttribute('data-r') !== v) { s.setAttribute('data-r', v); s.style.setProperty('--fs', (13 * r).toFixed(2) + 'px'); s.style.setProperty('--fs2', (14 * r).toFixed(2) + 'px'); }
  });
}
(function () {
  var pend = false;
  function soon() { if (pend) return; pend = true; requestAnimationFrame(function () { pend = false; fitSvgs(); }); }
  function go() { fitSvgs(); window.addEventListener('resize', soon); try { new MutationObserver(soon).observe(document.body, { childList: true, subtree: true }); } catch (e) { } window.addEventListener('hashchange', function () { setTimeout(soon, 50); }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else setTimeout(go, 0);
})();
