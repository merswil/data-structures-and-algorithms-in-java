/* ---------- runnable code exercises ---------- */
var EX_SOLVED = 'dsa2-ex-solved', EX_CODE = 'dsa2-ex-code-';
function exLoad(k, d) { try { var v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } }
function exSave(k, v) { try { localStorage.setItem(k, v); } catch (e) { } }
function exShort(s) { s = String(s); return s.length > 160 ? s.slice(0, 157) + '…' : s; }
function exDownload(name, text) {
  var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: 'text/plain' })); a.download = name; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
}


/* shared state: which exercises are solved (kept in localStorage) */
var EX_STATE = { solved: null };
function exSolved() { if (!EX_STATE.solved) { try { EX_STATE.solved = JSON.parse(exLoad(EX_SOLVED, '{}')); } catch (e) { EX_STATE.solved = {}; } } return EX_STATE.solved; }
var EX_LVL = ['', 'easy', 'medium', 'harder'];

/* mounts the exercise runner into any host element; list = the exercises to show, opts.groups = show category chips */
function mountExercises(host, list, opts) {
  opts = opts || {};
  if (!host || !list.length) { if (host) host.innerHTML = '<p class="small">No exercises for this topic yet.</p>'; return; }
  var solved = exSolved(), cur = 0, groupF = 0, hintN = {};
  function inList() { return list.filter(function (e) { return !groupF || e.w === groupF; }); }
  function frame() {
    host.innerHTML = '<div class="exintro"><b>Write the Java method, then press Run tests</b> (or Ctrl + Enter). Your code is compiled and run as real Java in your browser against the tests; nothing is uploaded. The first run downloads the Java runtime (a few seconds), later runs are quick.</div>' +
      '<p class="small exprog"></p><div class="tabs exgroups" role="group" aria-label="Filter by subject"></div><div class="exlist"></div><div class="exdetail"></div>';
    host.querySelector('.exgroups').style.display = opts.groups ? '' : 'none';
    host.querySelector('.exgroups').onclick = function (ev) { var w = ev.target.getAttribute && ev.target.getAttribute('data-w'); if (w === null || w === undefined) return; groupF = +w; cur = 0; drawList(); drawDetail(); };
    host.querySelector('.exlist').onclick = function (ev) { var b = ev.target.closest('button'); if (!b) return; cur = +b.getAttribute('data-i'); drawList(); drawDetail(); };
    drawList(); drawDetail();
  }
  function drawList() {
    var vis = inList();
    host.querySelector('.exprog').textContent = 'Solved ' + list.filter(function (e) { return solved[e.id]; }).length + ' of ' + list.length + ' exercises' + (opts.groups ? ' (all subjects)' : ' in this topic') + '.';
    if (opts.groups) host.querySelector('.exgroups').innerHTML = ['All subjects'].concat([1, 2, 3, 4, 5, 6].map(function (w) { return GROUPS[w]; })).map(function (n, i) { return '<button data-w="' + i + '" aria-pressed="' + (i === groupF) + '">' + esc(n) + '</button>'; }).join('');
    host.querySelector('.exlist').innerHTML = vis.map(function (e, i) { return '<button type="button" data-i="' + i + '" class="exchip' + (i === cur ? ' sel' : '') + (solved[e.id] ? ' done' : '') + '"><span class="exw">' + esc(topicNum(e.topic)) + '</span> ' + esc(e.title) + (solved[e.id] ? ' <span class="tick">✓</span>' : '') + '</button>'; }).join('');
    if (typeof refreshProgress === 'function') refreshProgress();
  }
  function drawDetail() {
    var vis = inList(), box = host.querySelector('.exdetail');
    if (!vis.length) { box.innerHTML = ''; return; }
    if (cur >= vis.length) cur = 0;
    var ex = vis[cur], code = exLoad(EX_CODE + 'j-' + ex.id, javaStarter(ex));
    box.innerHTML = '<div class="exd"><h3>' + esc(ex.title) + ' <span class="pill">' + esc(topicName(ex.topic)) + ' · ' + EX_LVL[ex.lvl] + '</span></h3>' + ex.statement +
      (ex.javaNote ? '<p class="small"><b>Java note.</b> ' + esc(ex.javaNote) + '</p>' : '') +
      '<p class="small">' + (ex.tra ? 'Example (the graph is written as lists here to show its shape; in Java it arrives as G):' : 'Example:') + '</p><pre class="code ex-example">' + esc(ex.example) + '</pre>' +
      '<p class="small">Write the Java method below. The test harness (the <code>main</code> method and the tests) is added around it automatically; you only edit the method. Java 8 syntax.</p>' +
      '<textarea class="exeditor excode" spellcheck="false" aria-label="Your Java solution">' + esc(code) + '</textarea>' +
      '<div class="exbtns"><button type="button" class="primary exrun">▶ Run tests</button><button type="button" class="exhint">Hint</button><button type="button" class="exsol">Show solution</button><button type="button" class="exreset">Reset code</button><button type="button" class="exjava">Download Task.java</button></div>' +
      '<div class="exhints"></div><pre class="exout jout" role="status" aria-live="polite"></pre><div class="exsolbox"></div></div>';
    var ta = ED.enhance(box.querySelector('.excode')), out = box.querySelector('.exout'), busy = false;
    out.style.display = 'none';
    ta.oninput = function () { exSave(EX_CODE + 'j-' + ex.id, ta.value); };
    ta.onkeydown = function (ev) {
      if (ev.key === 'Tab') { ev.preventDefault(); var s = ta.selectionStart; ta.value = ta.value.slice(0, s) + '    ' + ta.value.slice(ta.selectionEnd); ta.selectionStart = ta.selectionEnd = s + 4; ta.oninput(); }
      if ((ev.ctrlKey || ev.metaKey) && ev.key === 'Enter') { ev.preventDefault(); run(); }
    };
    function show(cls, text) { out.style.display = ''; out.className = 'exout jout ' + cls; out.textContent = text; }
    function run() {
      if (busy) return; busy = true;
      var src = javaTask(ex, ta.value).replace('public class Task', 'public class Demo');
      var skip = src.split('// ===== YOUR CODE STARTS HERE =====')[0].split('\n').length, mine = ta.value.split('\n').length;
      function mapLines(t) { return t.replace(/\(at line (\d+)\)/g, function (m, n) { n = +n - skip; return n >= 1 && n <= mine ? '(at line ' + n + ' of your code)' : m; }); }
      show('', 'Starting …');
      runJava(src, function (m) { show('', m); }).then(function (r) {
        busy = false;
        if (r.status === 'UNAVAILABLE') { show('bad', 'The Java runtime needs to be loaded from the internet (CheerpJ). Open the site online, not from a local file, and try again.'); return; }
        if (r.status === 'COMPILE_ERROR') { show('bad', 'Compile error:\n' + mapLines(r.text)); return; }
        if (r.status !== 'OK' && r.status !== 'RUNTIME_ERROR') { show('bad', r.text); return; }
        var m = /(\d+) \/ (\d+) tests passed/.exec(r.text), all = m && m[1] === m[2];
        if (all) { solved[ex.id] = 1; exSave(EX_SOLVED, JSON.stringify(solved)); drawList(); out = box.querySelector('.exout'); }
        show(all ? 'good' : 'bad', r.text.trim() + (all ? '\n\nExpected cost: ' + ex.cx + '. Now compare with the reference solution.' : ''));
      }, function (e) { busy = false; show('bad', String(e && e.message || e)); });
    }
    box.querySelector('.exrun').onclick = run;
    box.querySelector('.exreset').onclick = function () { ta.value = javaStarter(ex); ta.oninput(); out.style.display = 'none'; };
    box.querySelector('.exhint').onclick = function () { var n = hintN[ex.id] || 0; if (n < ex.hints.length) hintN[ex.id] = ++n; box.querySelector('.exhints').innerHTML = ex.hints.slice(0, n).map(function (h, i) { return '<div class="exhint"><b>Hint ' + (i + 1) + ' of ' + ex.hints.length + '.</b> ' + esc(h) + '</div>'; }).join(''); };
    box.querySelector('.exsol').onclick = function () {
      var sb = box.querySelector('.exsolbox'); if (sb.innerHTML) { sb.innerHTML = ''; return; }
      sb.innerHTML = '<div class="exsol"><b>Reference solution (Java)</b><pre class="code">' + ED.highlight(ex.solJava) + '</pre><p>Cost: <b>' + esc(ex.cx) + '</b></p></div>';
    };
    box.querySelector('.exjava').onclick = function () { exDownload('Task.java', javaTask(ex, ta.value)); };
  }
  frame();
}

/* the page that lists all exercises of all topics */
function renderCode() {
  var host = document.getElementById('codeBox'); if (!host || typeof EX === 'undefined') return;
  mountExercises(host, EX, { groups: true });
}
