/* ---------- real Java in the browser (CheerpJ + the Eclipse compiler) ---------- */
var JRT = { state: 'idle', n: 0 };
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
  JRT.p.catch(function () { JRT.p = null; });
  return JRT.p;
}
/* fetch with retries: GitHub Pages sometimes answers 5xx for a few seconds, right after a new version was published */
function jrtGet(url, opts, tries) {
  tries = tries || 4;
  return fetch(url, opts).then(function (r) {
    if (r.status >= 500 && tries > 1) return new Promise(function (ok) { setTimeout(ok, 1500 * (5 - tries) + 800); }).then(function () { return jrtGet(url, opts, tries - 1); });
    return r;
  }, function (e) {
    if (tries > 1) return new Promise(function (ok) { setTimeout(ok, 1200); }).then(function () { return jrtGet(url, opts, tries - 1); });
    throw e;
  });
}
/* the four jar files must exist on the site; resolves to a list of problems (empty = fine) */
function jrtCheckFiles() {
  var names = ['runner.jar', 'ecj.jar', 'tra2017.jar', 'boot.jar'];
  return Promise.all(names.map(function (f) {
    return jrtGet(jrtBase() + 'java-runtime/' + f, { method: 'HEAD', cache: 'no-store' }).then(function (r) { return r.ok ? '' : f + (r.status >= 500 ? ' could not be loaded right now (HTTP ' + r.status + '): the site is probably still updating, wait a minute and press Run again' : ' is missing on the site (HTTP ' + r.status + ')'); }, function () { return f + ' could not be fetched'; });
  })).then(function (a) { return a.filter(Boolean); });
}
/* the core-classes jar (for the compiler) and the TRA library go into CheerpJ's memory file system, once per page */
function jrtFetchJars() {
  if (JRT.jars) return JRT.jars;
  JRT.jars = Promise.all(['boot.jar', 'tra2017.jar'].map(function (f) {
    return jrtGet(jrtBase() + 'java-runtime/' + f).then(function (r) { if (!r.ok) throw new Error(f + (r.status >= 500 ? ' could not be loaded right now (HTTP ' + r.status + '): the site is probably still updating, wait a minute and press Run again' : ' is missing on the site (HTTP ' + r.status + ')')); return r.arrayBuffer(); })
      .then(function (b) { cheerpOSAddStringFile('/str/' + f, new Uint8Array(b)); });
  }));
  JRT.jars.catch(function () { JRT.jars = null; });
  return JRT.jars;
}
/* resolves to { status: 'OK'|'COMPILE_ERROR'|'RUNTIME_ERROR'|'INTERNAL_ERROR'|'UNAVAILABLE', text } */
function runJava(code, onStage) {
  var n = ++JRT.n, logs = [], orig = {};
  ['log', 'info', 'warn', 'error'].forEach(function (m) { orig[m] = console[m]; console[m] = function () { try { logs.push(Array.prototype.join.call(arguments, ' ')); } catch (e) { } return orig[m].apply(console, arguments); }; });
  function restore() { ['log', 'info', 'warn', 'error'].forEach(function (m) { console[m] = orig[m]; }); }
  function tail() { return logs.slice(-12).join('\n').slice(0, 1800); }
  onStage && onStage(JRT.state === 'ready' ? 'Compiling and running …' : 'Starting the Java runtime (first run downloads about 10 MB, later runs are quick) …');
  var exitCode = null;
  return jrtLoad().then(function () { onStage && !JRT.jars && onStage('Downloading the Java libraries (about 6 MB, only the first time) …'); return jrtFetchJars(); }).then(function () {
    JRT.state = 'ready';
    var base = '/app' + jrtBase() + 'java-runtime/', src = '/str/Demo' + n + '.java', outp = '/files/out' + n + '.txt';
    cheerpOSAddStringFile(src, code);
    return cheerpjRunMain('Runner', base + 'runner.jar:' + base + 'ecj.jar', src, '/files/w' + n, outp)
      .then(function (c) { exitCode = c; return cjFileBlob(outp); })
      .then(function (b) { return b ? b.text() : null; });
  }).then(function (t) {
    if (t === null) {
      return jrtCheckFiles().then(function (bad) {
        return { status: 'INTERNAL_ERROR', text: 'The Java runner did not write a result (exit code ' + exitCode + ').\n' + (bad.length ? 'PROBLEM: ' + bad.join('; ') + '\n' : 'The four jar files are present on the site.\n') + (tail() ? '\nBrowser console:\n' + tail() : '') };
      });
    }
    var i = t.indexOf('\n'), st = t.slice(0, i), body = t.slice(i + 1);
    body = body.split('\n').filter(function (l) { return !/^\s+at (java\.base\/jdk\.internal\.reflect|java\.base\/java\.lang\.reflect|Runner\.)/.test(l); }).join('\n');
    body = body.replace(/\/files\/w\d+\/src\//g, '').replace(/\/str\/Demo\d+\.java/g, 'Demo.java');
    return { status: st, text: body };
  }).catch(function (e) {
    var m = String(e && e.message || e);
    if (m === 'NOHOST' || m === 'LOADER') return { status: 'UNAVAILABLE', text: m };
    return jrtCheckFiles().then(function (bad) { return { status: 'INTERNAL_ERROR', text: m + '\n' + (bad.length ? 'PROBLEM: ' + bad.join('; ') + '\n' : '') + (tail() ? '\nBrowser console:\n' + tail() : '') }; });
  }).then(function (r) { restore(); return r; }, function (e) { restore(); throw e; });
}
