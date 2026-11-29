/* ---------- runnable code exercises ---------- */
var EX_SOLVED = 'dsa2-ex-solved', EX_CODE = 'dsa2-ex-code-';
function exLoad(k, d) { try { var v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } }
function exSave(k, v) { try { localStorage.setItem(k, v); } catch (e) { } }
function exStarter(ex) {
  var doc = '// ' + ex.params.map(function (p) { return p.n + ': ' + p.t; }).join(',  ') + '   →   returns ' + ex.ret;
  return doc + '\nfunction ' + ex.name + '(' + ex.params.map(function (p) { return p.n; }).join(', ') + ') {\n  // TODO: write your solution here\n  \n}\n';
}
var EX_WORKER_SRC = 'self.onmessage=function(ev){var d=ev.data,fn;try{fn=(new Function(d.code+"\\n;return typeof "+d.name+"===\'function\'?"+d.name+":null;"))();}catch(e){self.postMessage({fatal:"Your code could not be loaded: "+e.message});return;}if(!fn){self.postMessage({fatal:"No function named "+d.name+" was found. Keep the function name from the template."});return;}var res=[];for(var i=0;i<d.tests.length;i++){var t=d.tests[i],got,err=null;try{got=fn.apply(null,JSON.parse(JSON.stringify(t.a)));}catch(e){err=String(e&&e.message||e);}if(err)res.push({ok:false,err:err});else{var gs=JSON.stringify(got);res.push({ok:gs===JSON.stringify(t.e),got:gs===undefined?"undefined":gs});}}self.postMessage({res:res});};';

function exRun(ex, code, done) {
  var payload = { code: code, name: ex.name, tests: ex.tests }, finished = false, timer, worker = null;
  function finish(r) { if (finished) return; finished = true; clearTimeout(timer); if (worker) { try { worker.terminate(); } catch (e) { } } done(r); }
  function inPage() {
    var blob = null;
    try { var fn = (new Function(code + '\n;return typeof ' + ex.name + "==='function'?" + ex.name + ':null;'))(); } catch (e) { return finish({ fatal: 'Your code could not be loaded: ' + e.message }); }
    if (!fn) return finish({ fatal: 'No function named ' + ex.name + ' was found. Keep the function name from the template.' });
    var res = ex.tests.map(function (t) { try { var g = JSON.stringify(fn.apply(null, JSON.parse(JSON.stringify(t.a)))); return { ok: g === JSON.stringify(t.e), got: g === undefined ? 'undefined' : g }; } catch (e) { return { ok: false, err: String(e && e.message || e) }; } });
    finish({ res: res });
  }
  try {
    worker = new Worker(URL.createObjectURL(new Blob([EX_WORKER_SRC], { type: 'text/javascript' })));
    worker.onmessage = function (ev) { finish(ev.data); };
    worker.onerror = function () { worker = null; inPage(); };
    timer = setTimeout(function () { finish({ fatal: 'Time limit (6 seconds) exceeded: an endless loop, or an algorithm that is too slow (for example recursion without a table).' }); }, 6000);
    worker.postMessage(payload);
  } catch (e) { worker = null; inPage(); }
}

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
    host.innerHTML = '<div class="exintro"><b>Write the function, then press Run tests</b> (or Ctrl + Enter). The code runs here in your browser against hidden tests; nothing is uploaded. Use <b>Try your own input</b> to see what your function returns for any input of your choice, next to the reference answer.</div>' +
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
    var ex = vis[cur], code = exLoad(EX_CODE + ex.id, exStarter(ex));
    var sample = JSON.stringify(ex.tests[0].a);
    box.innerHTML = '<div class="exd"><h3>' + esc(ex.title) + ' <span class="pill">' + esc(topicName(ex.topic)) + ' · ' + EX_LVL[ex.lvl] + '</span></h3>' + ex.statement +
      '<pre class="code ex-example">' + esc(ex.example) + '</pre>' +
      '<textarea class="exeditor excode" spellcheck="false" aria-label="Your JavaScript solution">' + esc(code) + '</textarea>' +
      '<div class="exbtns"><button type="button" class="primary exrun">Run tests</button><button type="button" class="exhint">Hint</button><button type="button" class="exsol">Show solution</button><button type="button" class="exreset">Reset code</button>' +
      (ex.jsOnly ? '' : '<button type="button" class="exjava">Download Java version (Task.java)</button><button type="button" class="exjavasrc">Show Java source</button>') + '</div>' +
      '<div class="extry"><label>Try your own input <span class="small">(a JSON list of the ' + ex.params.length + ' argument' + (ex.params.length > 1 ? 's' : '') + ': ' + esc(ex.params.map(function (p) { return p.n; }).join(', ')) + ')</span></label><div class="extryrow"><input type="text" class="extryin" spellcheck="false" value="' + esc(sample) + '"><button type="button" class="extrybtn">Run on this input</button></div><div class="extryout" role="status"></div></div>' +
      '<div class="exhints"></div><div class="exout" role="status" aria-live="polite"></div><div class="exsolbox"></div><div class="exjavabox"></div></div>';
    var ta = box.querySelector('.excode'), out = box.querySelector('.exout');
    ta.oninput = function () { exSave(EX_CODE + ex.id, ta.value); };
    ta.onkeydown = function (ev) {
      if (ev.key === 'Tab') { ev.preventDefault(); var s = ta.selectionStart; ta.value = ta.value.slice(0, s) + '  ' + ta.value.slice(ta.selectionEnd); ta.selectionStart = ta.selectionEnd = s + 2; ta.oninput(); }
      if ((ev.ctrlKey || ev.metaKey) && ev.key === 'Enter') { ev.preventDefault(); run(); }
    };
    function run() {
      out.className = 'exout'; out.textContent = 'Running ' + ex.tests.length + ' tests …';
      exRun(ex, ta.value, function (r) {
        if (r.fatal) { out.className = 'exout bad'; out.innerHTML = '<b>Problem:</b> ' + esc(r.fatal); return; }
        var pass = r.res.filter(function (x) { return x.ok; }).length, fails = [];
        r.res.forEach(function (x, i) { if (!x.ok && fails.length < 3) fails.push(i); });
        var html = '<div class="exsum">' + pass + ' / ' + ex.tests.length + ' tests passed' + (pass === ex.tests.length ? ' <b>All correct.</b>' : '') + '</div>';
        fails.forEach(function (i) { var t = ex.tests[i], x = r.res[i]; html += '<div class="exfail"><b>Test ' + (i + 1) + ' failed.</b><br>Input: <code>' + esc(exShort(ex.name + '(' + t.a.map(function (v) { return JSON.stringify(v); }).join(', ') + ')')) + '</code><br>Expected: <code>' + esc(exShort(JSON.stringify(t.e))) + '</code><br>' + (x.err ? 'Your code threw: <code>' + esc(x.err) + '</code>' : 'Your result: <code>' + esc(exShort(x.got)) + '</code>') + '</div>'; });
        if (pass === ex.tests.length) { solved[ex.id] = 1; exSave(EX_SOLVED, JSON.stringify(solved)); html += '<p>Expected cost: <b>' + esc(ex.cx) + '</b>. Next, compare with the reference solution' + (ex.jsOnly ? '.' : ' and try the Java version.') + '</p>'; drawList(); }
        out.className = 'exout ' + (pass === ex.tests.length ? 'good' : 'bad'); out.innerHTML = html;
      });
    }
    box.querySelector('.exrun').onclick = run;
    box.querySelector('.exreset').onclick = function () { ta.value = exStarter(ex); ta.oninput(); out.textContent = ''; };
    box.querySelector('.exhint').onclick = function () { var n = hintN[ex.id] || 0; if (n < ex.hints.length) hintN[ex.id] = ++n; box.querySelector('.exhints').innerHTML = ex.hints.slice(0, n).map(function (h, i) { return '<div class="exhint"><b>Hint ' + (i + 1) + ' of ' + ex.hints.length + '.</b> ' + esc(h) + '</div>'; }).join(''); };
    box.querySelector('.exsol').onclick = function () {
      var sb = box.querySelector('.exsolbox'); if (sb.innerHTML) { sb.innerHTML = ''; return; }
      sb.innerHTML = '<div class="exsol"><b>Reference solution (JavaScript)</b><pre class="code">' + esc(ex.solJS) + '</pre>' + (ex.solJava ? '<b>Reference solution (Java, goes inside Task.java)</b><pre class="code">' + esc(ex.solJava) + '</pre>' : '') + '<p>Cost: <b>' + esc(ex.cx) + '</b></p></div>';
    };
    box.querySelector('.extrybtn').onclick = function () {
      var o = box.querySelector('.extryout'), args;
      try { args = JSON.parse(box.querySelector('.extryin').value); if (!Array.isArray(args)) throw new Error('write the arguments as a JSON list, e.g. [3, 5]'); } catch (e) { o.className = 'extryout bad'; o.textContent = 'Input problem: ' + e.message; return; }
      var ref; try { ref = (new Function(ex.solJS + '\n;return ' + ex.name + ';'))(); ref = ref.apply(null, JSON.parse(JSON.stringify(args))); } catch (e) { o.className = 'extryout bad'; o.textContent = 'The reference solution rejected this input: ' + e.message; return; }
      o.className = 'extryout'; o.textContent = 'Running …';
      exRun({ name: ex.name, tests: [{ a: args, e: ref }] }, ta.value, function (r) {
        if (r.fatal) { o.className = 'extryout bad'; o.textContent = r.fatal; return; }
        var x = r.res[0];
        o.className = 'extryout ' + (x.ok ? 'good' : 'bad');
        o.innerHTML = 'Your function: <code>' + esc(x.err ? 'threw ' + x.err : exShort(x.got)) + '</code><br>Reference answer: <code>' + esc(exShort(JSON.stringify(ref))) + '</code> ' + (x.ok ? '<b>same</b>' : '<b>different</b>');
      });
    };
    box.querySelector('.extryin').onkeydown = function (ev) { if (ev.key === 'Enter') box.querySelector('.extrybtn').click(); };
    if (!ex.jsOnly) {
      box.querySelector('.exjava').onclick = function () { exDownload('Task.java', javaTask(ex, javaStarter(ex))); };
      box.querySelector('.exjavasrc').onclick = function () {
        var jb = box.querySelector('.exjavabox'); if (jb.innerHTML) { jb.innerHTML = ''; return; }
        jb.innerHTML = '<p class="small">If the download button does nothing in your viewer, copy this into a file named <code>Task.java</code> and run <code>java Task.java</code>.</p><textarea class="exeditor" readonly rows="14" aria-label="Task.java source">' + esc(javaTask(ex, javaStarter(ex))) + '</textarea>';
      };
    }
  }
  frame();
}

/* the page that lists all exercises of all topics */
function renderCode() {
  var host = document.getElementById('codeBox'); if (!host || typeof EX === 'undefined') return;
  mountExercises(host, EX, { groups: true });
}
