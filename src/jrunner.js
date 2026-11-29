/* ---------- real Java in the browser (CheerpJ + the Eclipse compiler) ---------- */
var JRT = { state: 'idle', n: 0, err: '' };
function jrtBase() { var p = location.pathname; return p.slice(0, p.lastIndexOf('/') + 1); }
function jrtLoad() {
  if (JRT.p) return JRT.p;
  JRT.p = new Promise(function (res, rej) {
    if (location.protocol === 'file:' || /claude\.ai|claudeusercontent|anthropic/.test(location.hostname)) { rej(new Error('NOHOST')); return; }
    var s = document.createElement('script'); s.src = 'https://cjrtnc.leaningtech.com/5.0/loader.js';
    s.onload = function () { Promise.resolve(cheerpjInit({ version: 17 })).then(res, rej); };
    s.onerror = function () { rej(new Error('LOADER')); };
    document.head.appendChild(s);
  });
  return JRT.p;
}
/* resolves to { status: 'OK'|'COMPILE_ERROR'|'RUNTIME_ERROR'|'UNAVAILABLE', text } */
function runJava(code, onStage) {
  var n = ++JRT.n;
  onStage && onStage(JRT.state === 'ready' ? 'Compiling and running …' : 'Starting the Java runtime (first run downloads about 10 MB, later runs are quick) …');
  return jrtLoad().then(function () {
    JRT.state = 'ready';
    var base = '/app' + jrtBase() + 'java-runtime/';
    cheerpOSAddStringFile('/str/Demo' + n + '/Demo.java', code);
    var outp = '/files/out' + n + '.txt';
    return cheerpjRunMain('Runner', base + 'runner.jar:' + base + 'ecj.jar:' + base + 'tra2017.jar', '/str/Demo' + n + '/Demo.java', '/files/w' + n, outp)
      .then(function () { return cjFileBlob(outp); })
      .then(function (b) { return b ? b.text() : 'INTERNAL_ERROR\nThe Java runner finished without writing a result. Open the browser console (F12) for details. Check that java-runtime/ecj.jar, runner.jar and tra2017.jar all load (Network tab, no red 404 lines).'; })
      .then(function (t) {
        var i = t.indexOf('\n'), st = t.slice(0, i), body = t.slice(i + 1);
        body = body.split('\n').filter(function (l) { return !/^\s+at (java\.base\/jdk\.internal\.reflect|java\.base\/java\.lang\.reflect|Runner\.)/.test(l); }).join('\n');
        body = body.replace(/\/str\/Demo\d+\/Demo\.java/g, 'Demo.java');
        return { status: st, text: body };
      });
  }).catch(function (e) {
    var m = String(e && e.message || e);
    return { status: 'UNAVAILABLE', text: m === 'NOHOST' ? 'NOHOST' : m === 'LOADER' ? 'LOADER' : m };
  });
}
