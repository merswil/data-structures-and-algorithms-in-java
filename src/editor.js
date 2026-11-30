/* A small code editor for the Java boxes: syntax colours, auto-complete (with the course library), auto-indent,
   auto-closing brackets and live hints about typical mistakes. No external libraries. */
var ED = (function () {
  var KW = 'abstract boolean break byte case catch char class continue default do double else enum extends final finally float for if implements import instanceof int interface long new null package private protected public return short static super switch this throw throws true false try void while'.split(' ');
  var KWSET = {}; KW.forEach(function (k) { KWSET[k] = 1; });
  var TYPEWORDS = 'String Integer Long Double Boolean Character Math System Object List ArrayList LinkedList Map HashMap TreeMap Set HashSet TreeSet Arrays Collections Deque ArrayDeque Queue Stack Iterator Iterable Comparator Comparable StringBuilder Optional Exception RuntimeException DiGraph Graph AbstractGraph Vertex Edge Tree TreeNode BTree BTreeNode TraLinkedList TraSet LinkedQueue LinkedStack LinkedDeque AssignablePriorityQueue AdjustablePriorityQueue GraphException'.split(' ');
  var TYPESET = {}; TYPEWORDS.forEach(function (k) { TYPESET[k] = 1; });
  var GRAPHM = [['addVertex(', 'label', 'Vertex'], ['vertices()', '', 'Iterable<Vertex>'], ['edges()', '', 'Iterable<Edge>'], ['vertexIterator()', '', 'Iterator<Vertex>'], ['edgeIterator()', '', 'Iterator<Edge>'], ['firstVertex()', '', 'Vertex'], ['removeVertex(', 'v', 'void'], ['size()', '', 'int'], ['vertexCount()', '', 'int'], ['isDiGraph()', '', 'boolean']];
  var COLORS = ['WHITE', 'GRAY', 'GREY', 'BLACK', 'RED', 'GREEN', 'BLUE', 'NaN'];
  var M = {
    Vertex: [['getLabel()', '', 'String'], ['setLabel(', 's', 'String'], ['getColor()', '', 'int'], ['setColor(', 'color', 'int'], ['getIndex()', '', 'int'], ['setIndex(', 'i', 'int'], ['getWeight()', '', 'float'], ['setWeight(', 'w', 'float'], ['addEdge(', 'to', 'Edge'], ['getEdge(', 'to', 'Edge'], ['neighbors()', '', 'Iterable<Vertex>'], ['edges()', '', 'Iterable<Edge>'], ['neighborIterator()', '', 'Iterator<Vertex>'], ['edgeIterator()', '', 'Iterator<Edge>'], ['isAdjacent(', 'v', 'boolean'], ['removeEdge(', 'e', 'boolean'], ['removeEdges()', '', 'void']],
    Edge: [['getStartPoint()', '', 'Vertex'], ['getEndPoint()', '', 'Vertex'], ['goesOut(', 'v', 'boolean'], ['getWeight()', '', 'float'], ['setWeight(', 'w', 'float'], ['getColor()', '', 'int'], ['setColor(', 'color', 'int'], ['getLabel()', '', 'String']],
    Graph: GRAPHM,
    String: [['length()', '', 'int'], ['charAt(', 'i', 'char'], ['substring(', 'from, to', 'String'], ['indexOf(', 's', 'int'], ['equals(', 'o', 'boolean'], ['startsWith(', 's', 'boolean'], ['contains(', 's', 'boolean'], ['isEmpty()', '', 'boolean'], ['toCharArray()', '', 'char[]'], ['compareTo(', 's', 'int']],
    List: [['add(', 'x', 'boolean'], ['get(', 'i', 'E'], ['size()', '', 'int'], ['isEmpty()', '', 'boolean'], ['remove(', 'i', 'E'], ['contains(', 'x', 'boolean'], ['set(', 'i, x', 'E'], ['clear()', '', 'void'], ['indexOf(', 'x', 'int'], ['addAll(', 'c', 'boolean']],
    Map: [['put(', 'k, v', 'V'], ['get(', 'k', 'V'], ['containsKey(', 'k', 'boolean'], ['getOrDefault(', 'k, d', 'V'], ['keySet()', '', 'Set'], ['values()', '', 'Collection'], ['entrySet()', '', 'Set'], ['remove(', 'k', 'V'], ['size()', '', 'int']],
    Set: [['add(', 'x', 'boolean'], ['contains(', 'x', 'boolean'], ['remove(', 'x', 'boolean'], ['size()', '', 'int'], ['isEmpty()', '', 'boolean'], ['first()', '', 'E'], ['last()', '', 'E'], ['pollFirst()', '', 'E']],
    Deque: [['add(', 'x', 'boolean'], ['remove()', '', 'E'], ['poll()', '', 'E'], ['peek()', '', 'E'], ['push(', 'x', 'void'], ['pop()', '', 'E'], ['isEmpty()', '', 'boolean'], ['size()', '', 'int'], ['addFirst(', 'x', 'void'], ['addLast(', 'x', 'void'], ['pollFirst()', '', 'E'], ['pollLast()', '', 'E']],
    Arrays: [['fill(', 'a, v', 'void'], ['sort(', 'a', 'void'], ['copyOf(', 'a, n', 'T[]'], ['asList(', '…', 'List'], ['toString(', 'a', 'String'], ['deepToString(', 'a', 'String'], ['equals(', 'a, b', 'boolean']],
    Math: [['max(', 'a, b', 'int'], ['min(', 'a, b', 'int'], ['abs(', 'x', 'int'], ['pow(', 'a, b', 'double'], ['sqrt(', 'x', 'double'], ['log(', 'x', 'double'], ['floor(', 'x', 'double'], ['ceil(', 'x', 'double'], ['round(', 'x', 'long']],
    Integer: [['MAX_VALUE', '', 'int'], ['MIN_VALUE', '', 'int'], ['parseInt(', 's', 'int'], ['valueOf(', 'x', 'Integer'], ['compare(', 'a, b', 'int']],
    Collections: [['sort(', 'list', 'void'], ['reverse(', 'list', 'void'], ['min(', 'c', 'T'], ['max(', 'c', 'T']],
    out: [['println(', 'x', 'void'], ['print(', 'x', 'void']],
    StringBuilder: [['append(', 'x', 'StringBuilder'], ['toString()', '', 'String'], ['length()', '', 'int'], ['reverse()', '', 'StringBuilder'], ['insert(', 'i, x', 'StringBuilder']],
    array: [['length', '', 'int']]
  };
  var ALIAS = { DiGraph: 'Graph', AbstractGraph: 'Graph', ArrayList: 'List', LinkedList: 'List', Iterable: 'List', HashMap: 'Map', TreeMap: 'Map', HashSet: 'Set', TreeSet: 'Set', ArrayDeque: 'Deque', Queue: 'Deque', Stack: 'Deque', LinkedQueue: 'Deque', LinkedStack: 'Deque', LinkedDeque: 'Deque', TraSet: 'Set', TraLinkedList: 'List' };
  var VERTEX_METHODS = ['getLabel', 'getColor', 'getIndex', 'getWeight', 'neighbors', 'edges', 'vertices', 'getStartPoint', 'getEndPoint', 'firstVertex', 'vertexCount', 'isAdjacent'];

  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

  /* ---------- colouring ---------- */
  function highlight(src, opt) {
    opt = opt || {};
    var out = '', i = 0, n = src.length, prev = '', prevPrev = '';
    function put(cls, t) { out += cls ? '<span class="' + cls.split(' ').map(function (x) { return 'tk-' + x; }).join(' ') + '">' + esc(t) + '</span>' : esc(t); }
    while (i < n) {
      var c = src[i], m;
      if (c === '/' && src[i + 1] === '/') { m = src.indexOf('\n', i); if (m < 0) m = n; var t = src.slice(i, m); put(/TODO/.test(t) ? 'todo' : 'c', t); i = m; continue; }
      if (c === '/' && src[i + 1] === '*') { m = src.indexOf('*/', i + 2); m = m < 0 ? n : m + 2; put('c', src.slice(i, m)); i = m; continue; }
      if (c === '"' || c === "'") { var j = i + 1; while (j < n && src[j] !== c && src[j] !== '\n') { if (src[j] === '\\') j++; j++; } j = Math.min(n, j + 1); put('s', src.slice(i, j)); i = j; prevPrev = prev; prev = 'lit'; continue; }
      if (/[0-9]/.test(c)) { m = /^[0-9][0-9a-zA-Z_.]*/.exec(src.slice(i))[0]; put('n', m); i += m.length; prevPrev = prev; prev = 'lit'; continue; }
      if (/[A-Za-z_$]/.test(c)) {
        m = /^[A-Za-z_$][\w$]*/.exec(src.slice(i))[0];
        var rest = src.slice(i + m.length, i + m.length + 40), next = /^\s*\(/.test(rest);
        var cls = '';
        if (KWSET[m]) cls = m === 'true' || m === 'false' || m === 'null' ? 'n' : 'k';
        else if (next) cls = (prev && prev !== '.' && prev !== 'new' && /^[A-Za-z_$\]>]/.test(prev) && !KWSET[prev] || prev === 'void' || prev === 'int' || prev === 'boolean') && prev !== 'return' && prev !== 'else' && prev !== 'new' ? 'd' : (m === 'main' ? 'd' : 'm');
        else if (/^[A-Z][A-Z0-9_]+$/.test(m)) cls = 'u';
        else if (/^[A-Z]/.test(m)) cls = 't';
        if (cls === 'd' && prev === 'new') cls = 't';
        if (KWSET[m] && /^(int|boolean|char|double|float|long|short|byte|void)$/.test(m)) cls = 't2';
        if (opt.word && m === opt.word && !KWSET[m]) cls = (cls ? cls + ' ' : '') + 'tk-occ'.slice(3);
        put(cls, m); i += m.length; prevPrev = prev; prev = m; continue;
      }
      if (/\s/.test(c)) { out += esc(c); i++; continue; }
      if (opt.br && (i === opt.br[0] || i === opt.br[1])) put(opt.br[1] < 0 ? 'brbad' : 'br', c); else put('', c);
      prevPrev = prev; prev = c; i++;
    }
    return out;
  }

  /* ---------- helpers ---------- */
  function stripped(src) {   // same length, strings and comments blanked: for bracket counting and the hints
    return src.replace(/\/\*[\s\S]*?\*\/|\/\/[^\n]*|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'/g, function (s) { return s.replace(/[^\n]/g, ' '); });
  }
  function lineOf(src, idx) { return src.slice(0, idx).split('\n').length; }
  function dist(a, b) {
    var d = [], i, j; for (i = 0; i <= a.length; i++) { d[i] = [i]; } for (j = 1; j <= b.length; j++) d[0][j] = j;
    for (i = 1; i <= a.length; i++) for (j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1].toLowerCase() === b[j - 1].toLowerCase() ? 0 : 1));
    return d[a.length][b.length];
  }
  function declType(src, name) {
    var re = new RegExp('\\b([A-Z][A-Za-z0-9_]*)\\s*(?:<[^;(){}]*?>)?\\s*(\\[\\s*\\])*\\s+' + name + '\\b', 'g'), m, last = null;
    while ((m = re.exec(src))) last = m;
    if (!last) { var a = new RegExp('\\b(int|char|long|double|boolean)\\s*\\[\\s*\\]\\s+' + name + '\\b').exec(src); return a ? 'array' : null; }
    return last[2] ? 'array' : last[1];
  }

  /* ---------- hints while typing ---------- */
  function hints(src) {
    var s = stripped(src), out = [], m, re;
    function add(line, text, fix) { out.push({ line: line, text: text, fix: fix || null }); }
    // brackets
    var pairs = { ')': '(', ']': '[', '}': '{' }, stack = [], i, bad = null;
    for (i = 0; i < s.length; i++) {
      var ch = s[i];
      if ('([{'.indexOf(ch) >= 0) stack.push([ch, i]);
      else if (pairs[ch]) { var top = stack.pop(); if (!top) { bad = [lineOf(s, i), 'Extra "' + ch + '" on line ' + lineOf(s, i) + ': it closes nothing.']; break; } if (top[0] !== pairs[ch]) { bad = [lineOf(s, i), 'Line ' + lineOf(s, top[1]) + ' opens "' + top[0] + '" but line ' + lineOf(s, i) + ' closes it with "' + ch + '". Check for a "{" typed where "}" was meant.']; break; } }
    }
    if (!bad && stack.length) bad = [lineOf(s, stack[stack.length - 1][1]), '"' + stack[stack.length - 1][0] + '" opened on line ' + lineOf(s, stack[stack.length - 1][1]) + ' is never closed.'];
    if (bad) add(bad[0], bad[1]);
    // methods written like fields
    re = new RegExp('\\.(' + VERTEX_METHODS.join('|') + ')\\b(?!\\s*\\()', 'g');
    while ((m = re.exec(s))) add(lineOf(s, m.index), m[1] + ' is a method, write ' + m[1] + '().', { re: '\\.' + m[1] + '\\b(?!\\s*\\()', to: '.' + m[1] + '()' });
    // unknown class names (typos)
    var declared = {}; re = /\b(?:class|interface|enum)\s+([A-Z]\w*)/g; while ((m = re.exec(s))) declared[m[1]] = 1;
    var seen = {}; re = /\b([A-Z][A-Za-z0-9_]*)\s*(?:<[^;(){}]*?>)?\s*(?:\[\s*\])*\s+[a-z_]\w*\s*(?=[;=,):])|\bnew\s+([A-Z]\w*)/g;
    while ((m = re.exec(s))) {
      var t = m[1] || m[2];
      if (TYPESET[t] || declared[t] || seen[t] || /^[A-Z][A-Z0-9_]*$/.test(t)) continue;
      seen[t] = 1;
      var best = null, bd = 99; TYPEWORDS.forEach(function (w) { var d = dist(t, w); if (d < bd) { bd = d; best = w; } });
      add(lineOf(s, m.index), '"' + t + '" is not a known class' + (bd <= 2 ? '. Did you mean ' + best + '?' : '. Check the spelling, or add an import.'), bd <= 2 ? { re: '\\b' + t + '\\b', to: best } : null);
    }
    // int parameter changed inside a void method: the caller never sees it
    re = /\b(void)\s+(\w+)\s*\(([^)]*)\)\s*\{/g;
    while ((m = re.exec(s))) {
      var j = m.index + m[0].length, depth = 1; while (j < s.length && depth) { if (s[j] === '{') depth++; else if (s[j] === '}') depth--; j++; }
      var body = s.slice(m.index + m[0].length, j), mm = m;
      m[3].split(',').forEach(function (p) {
        var pm = /\b(int|long|double|boolean)\s+(\w+)\s*$/.exec(p.trim()); if (!pm) return;
        if (new RegExp('\\b' + pm[2] + '\\s*(\\+\\+|--|\\+=|-=)|(\\+\\+|--)\\s*' + pm[2] + '\\b').test(body))
          add(lineOf(s, mm.index), 'Java passes ' + pm[1] + ' "' + pm[2] + '" by value, so changing it inside ' + mm[2] + '() is lost when the method returns. Make the method return the number (return ' + pm[2] + ';) or keep the counter in a field or an array.');
      });
    }
    return out.slice(0, 8);
  }

  /* ---------- brackets ---------- */
  function matchBracket(src, pos) {            // returns [i, j] (j = -1: no partner) for the bracket at/before the caret, or null
    var s = stripped(src), open = '([{', close = ')]}', at = -1;
    if (pos < s.length && (open.indexOf(s[pos]) >= 0 || close.indexOf(s[pos]) >= 0)) at = pos;
    else if (pos > 0 && (open.indexOf(s[pos - 1]) >= 0 || close.indexOf(s[pos - 1]) >= 0)) at = pos - 1;
    if (at < 0) return null;
    var c = s[at], o = open.indexOf(c), depth = 0, i;
    if (o >= 0) { var cl = close[o]; for (i = at; i < s.length; i++) { if (s[i] === c) depth++; else if (s[i] === cl) { depth--; if (!depth) return [at, i]; } } return [at, -1]; }
    var op = open[close.indexOf(c)];
    for (i = at; i >= 0; i--) { if (s[i] === c) depth++; else if (s[i] === op) { depth--; if (!depth) return [i, at]; } }
    return [at, -1];
  }

  /* ---------- Reformat code: one statement per line, indentation from the brackets ---------- */
  function reformat(src) {
    var n = src.length, i = 0, out = '', stack = [], par = 0, prevSig = '', word = '', lastWord = '', afterDo = false;
    function nl() { out = out.replace(/[ \t]+$/, ''); if (!/\n$/.test(out)) out += '\n'; }
    function nextSig(k) { while (k < n && /\s/.test(src[k])) k++; return src.slice(k, k + 8); }
    while (i < n) {
      var c = src[i], t;
      if (c === '/' && src[i + 1] === '/') { var e = src.indexOf('\n', i); if (e < 0) e = n; out += (/\n[ \t]*$/.test(out) || !out ? '' : ' ') + src.slice(i, e).replace(/\s+$/, ''); nl(); i = e; continue; }
      if (c === '/' && src[i + 1] === '*') { var e2 = src.indexOf('*/', i + 2); e2 = e2 < 0 ? n : e2 + 2; out += src.slice(i, e2); i = e2; continue; }
      if (c === '"' || c === "'") { var j = i + 1; while (j < n && src[j] !== c && src[j] !== '\n') { if (src[j] === '\\') j++; j++; } j = Math.min(n, j + 1); out += src.slice(i, j); i = j; prevSig = 'x'; word = ''; continue; }
      if (c === '\n') {
        var k = i, nls = 0; while (k < n && /\s/.test(src[k])) { if (src[k] === '\n') nls++; k++; }
        if (/\}[ \t]*$/.test(out) && (/^(else|catch|finally)\b/.test(src.slice(k, k + 8)) || (afterDo && /^while\b/.test(src.slice(k, k + 6))))) { out = out.replace(/[ \t]+$/, '') + ' '; i = k; continue; }
        nl(); if (nls > 1) out += '\n'; i = k; continue;
      }
      if (c === ' ' || c === '\t') { if (!/[ \n]$/.test(out) && out) out += ' '; i++; continue; }
      if (/[\w$]/.test(c)) { var w = /^[\w$]+/.exec(src.slice(i))[0]; out += w; i += w.length; prevSig = 'x'; lastWord = w; continue; }
      if (c === '(') par++; if (c === ')') par = Math.max(0, par - 1);
      if (c === '{') {
        var arr = stack.length && stack[stack.length - 1].arr || /[=\],(]/.test(prevSig);
        stack.push({ arr: arr, doBlock: lastWord === 'do' && prevSig === 'x' });
        if (!arr && /[^\s({]$/.test(out)) out += ' ';
        out += c; i++; prevSig = '{';
        if (!arr) { var tc = /^[ \t]*(\/\/[^\n]*)/.exec(src.slice(i)); if (tc) { out += ' ' + tc[1].replace(/\s+$/, ''); i += tc[0].length; } nl(); }
        continue;
      }
      if (c === '}') {
        var top = stack.pop() || {};
        if (!top.arr) { nl(); out += '}'; i++; var nx = nextSig(i);
          if (top.doBlock) afterDo = true;
          if (/^(else|catch|finally)\b/.test(nx) || (afterDo && /^while\b/.test(nx)) || /^[),;.]/.test(nx)) { /* stays on the line */ } else nl();
          if (/^while\b/.test(nx)) afterDo = false;
        } else { out += '}'; i++; }
        prevSig = '}'; continue;
      }
      if (c === ';') {
        out += ';'; i++; prevSig = ';';
        if (par === 0 && !(stack.length && stack[stack.length - 1].arr)) { var tc2 = /^[ \t]*(\/\/[^\n]*)/.exec(src.slice(i)); if (tc2) { out += ' ' + tc2[1].replace(/\s+$/, ''); i += tc2[0].length; } nl(); }
        else out += ' ';
        continue;
      }
      out += c; i++; if (!/\s/.test(c)) prevSig = c;
    }
    // indentation
    var lines = out.replace(/\n+$/, '').split('\n'), res = [], depth = 0, ctrl = 0, cont = false, inBlockComment = false;
    lines.forEach(function (ln) {
      var t = ln.trim();
      if (!t) { res.push(''); return; }
      if (inBlockComment) { res.push(' '.repeat(depth * 4) + (t[0] === '*' ? ' ' : '') + t); if (t.indexOf('*/') >= 0) inBlockComment = false; return; }
      var d = depth - (t[0] === '}' ? 1 : 0);
      var extra = 0;
      if (cont) extra = 2; else if (ctrl) extra = ctrl;
      res.push(' '.repeat(Math.max(0, (d + extra)) * 4) + t);
      if (/^\/\*/.test(t) && t.indexOf('*/') < 0) inBlockComment = true;
      var code = t.replace(/\/\/.*$/, '').replace(/"(?:\\.|[^"\\])*"/g, '""').replace(/'(?:\\.|[^'\\])*'/g, "''").trim();
      var opens = (code.match(/\{/g) || []).length, closes = (code.match(/\}/g) || []).length;
      depth += opens - closes;
      var ended = /[;{}]$/.test(code) || /^\/\//.test(t) || /^\/\*/.test(t) || code === '' || /:$/.test(code);
      var control = /^(if|for|while|else\s+if)\b.*\)$/.test(code) || /^else$/.test(code) || /^(for|while|if)\s*\(.*\)\s*$/.test(code);
      if (cont && ended) cont = false;
      if (control && !/[;{]$/.test(code)) { ctrl = ctrl + 1; cont = false; return; }
      if (ctrl && ended && !control) ctrl = 0;
      else if (!ended && !control && /[+\-*\/%&|^=<>?,(.]$/.test(code)) cont = true;
    });
    return res.join('\n') + '\n';
  }

  /* ---------- the editor ---------- */
  function enhance(ta) {
    if (ta._ed) return ta;
    ta._ed = true;
    var wrap = document.createElement('div'); wrap.className = 'ced';
    var gut = document.createElement('pre'); gut.className = 'ced-gut'; gut.setAttribute('aria-hidden', 'true');
    var gcode = document.createElement('code'); gut.appendChild(gcode);
    var hl = document.createElement('pre'); hl.className = 'ced-hl'; hl.setAttribute('aria-hidden', 'true');
    var code = document.createElement('code'); hl.appendChild(code);
    var pop = document.createElement('div'); pop.className = 'ced-pop'; pop.style.display = 'none'; pop.setAttribute('role', 'listbox');
    var hint = document.createElement('div'); hint.className = 'ced-hints'; hint.setAttribute('aria-live', 'polite');
    ta.parentNode.insertBefore(wrap, ta); wrap.appendChild(gut); wrap.appendChild(hl); wrap.appendChild(ta); wrap.appendChild(pop);
    wrap.parentNode.insertBefore(hint, wrap.nextSibling);
    ta.setAttribute('wrap', 'off'); ta.setAttribute('autocomplete', 'off'); ta.setAttribute('autocapitalize', 'off'); ta.spellcheck = false;
    var proto = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value');
    Object.defineProperty(ta, 'value', { get: function () { return proto.get.call(ta); }, set: function (v) { proto.set.call(ta, v); paint(); lintSoon(); } });
    var items = [], sel = 0, open = false, timer = null;
    var TPL = [['sout', 'System.out.println(|);'], ['psvm', 'public static void main(String[] args) {\n    |\n}'], ['fori', 'for (int i = 0; i < |; i++) {\n    \n}'], ['for', 'for (int i = 0; i < |; i++) {\n    \n}'], ['iter', 'for (Vertex v : G.vertices()) {\n    |\n}'], ['foreach', 'for (Vertex v : G.vertices()) {\n    |\n}'], ['itar', 'for (int i = 0; i < arr.length; i++) {\n    int x = arr[i];\n    |\n}'], ['if', 'if (|) {\n    \n}'], ['ifn', 'if (| == null) {\n    \n}'], ['ife', 'if (|) {\n    \n} else {\n    \n}'], ['while', 'while (|) {\n    \n}'], ['dowhile', 'do {\n    |\n} while ();']];

    var cur = document.createElement('div'); cur.className = 'ced-cur'; wrap.insertBefore(cur, wrap.firstChild);
    var status = document.createElement('div'); status.className = 'ced-status';
    status.innerHTML = '<span class="ced-pos"></span><span class="ced-sp"></span><button type="button" class="ced-btn" data-a="fmt" title="Reformat code (Ctrl+Alt+L)">Reformat</button><button type="button" class="ced-btn" data-a="help" title="Keyboard shortcuts">Shortcuts</button>';
    var help = document.createElement('div'); help.className = 'ced-help'; help.style.display = 'none';
    help.innerHTML = '<table>' + [
      ['Ctrl + Space', 'Show suggestions'], ['Tab / Shift+Tab', 'Indent / unindent the selected lines (or expand a template such as sout, fori, iter)'],
      ['Ctrl + /', 'Comment or uncomment the line(s)'], ['Ctrl + D', 'Duplicate the line or selection'], ['Ctrl + Y', 'Delete the line'],
      ['Alt + Shift + ↑ / ↓', 'Move the line up or down'], ['Ctrl + Alt + L', 'Reformat the code (one statement per line, indentation fixed)'],
      ['Ctrl + Shift + Enter', 'Complete the statement (closes brackets, adds ; or a { } block)'], ['Shift + Enter', 'Start a new line below'], ['Ctrl + Alt + Enter', 'Start a new line above'],
      ['Home', 'First character of the line, press again for the true start'], ['( [ { " with text selected', 'Surround the selection'], ['Ctrl + Enter', 'Run']
    ].map(function (r) { return '<tr><td><kbd>' + esc(r[0]) + '</kbd></td><td>' + esc(r[1]) + '</td></tr>'; }).join('') + '</table>';
    wrap.parentNode.insertBefore(status, wrap.nextSibling); status.parentNode.insertBefore(help, status.nextSibling);
    var curHints = [];

    function lineMetrics() { var cs = getComputedStyle(ta); return { lh: parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.62, pt: parseFloat(cs.paddingTop) || 0 }; }
    function caretInfo() { var v = ta.value, p = ta.selectionStart, before = v.slice(0, p), ln = before.split('\n').length, col = p - (before.lastIndexOf('\n') + 1) + 1; return { ln: ln, col: col, p: p }; }
    function wordAt(v, p) {
      var l = p, r = p; while (l > 0 && /[\w$]/.test(v[l - 1])) l--; while (r < v.length && /[\w$]/.test(v[r])) r++;
      var w = v.slice(l, r); return (w.length > 1 && /^[A-Za-z_$]/.test(w) && !KWSET[w]) ? w : null;
    }
    var lastN = 0;
    function paint() {
      var v = ta.value, n = v.split('\n').length, ci = caretInfo(), focus = document.activeElement === ta, o = {};
      if (ta.selectionStart === ta.selectionEnd) { o.br = matchBracket(v, ci.p) || undefined; o.word = focus ? wordAt(v, ci.p) : null; }
      code.innerHTML = highlight(v, o) + '\n';
      var bad = {}; curHints.forEach(function (h) { bad[h.line] = h.text; });
      var g = ''; for (var i = 1; i <= n; i++) g += (bad[i] ? '<span class="ced-gerr" title="' + esc(bad[i]) + '">' + i + '</span>' : (i === ci.ln && focus ? '<span class="ced-gcur">' + i + '</span>' : i)) + '\n';
      gcode.innerHTML = g; wrap.style.setProperty('--gd', String(Math.max(2, String(n).length)));
      lastN = n;
      var lm = lineMetrics(); cur.style.top = (lm.pt + (ci.ln - 1) * lm.lh - ta.scrollTop) + 'px'; cur.style.height = lm.lh + 'px'; cur.style.display = (focus && ta.selectionStart === ta.selectionEnd) ? '' : 'none';
      var sl = ta.selectionEnd - ta.selectionStart;
      status.firstChild.textContent = 'Ln ' + ci.ln + ', Col ' + ci.col + ' · ' + n + ' line' + (n === 1 ? '' : 's') + (sl ? ' · ' + sl + ' selected' : '');
      sync();
    }
    function sync() { code.style.transform = 'translate(' + (-ta.scrollLeft) + 'px,' + (-ta.scrollTop) + 'px)'; gcode.style.transform = 'translateY(' + (-ta.scrollTop) + 'px)'; var lm = lineMetrics(), ci = caretInfo(); cur.style.top = (lm.pt + (ci.ln - 1) * lm.lh - ta.scrollTop) + 'px'; }
    function lintSoon() { clearTimeout(timer); timer = setTimeout(lint, 450); }
    function lint() {
      curHints = hints(ta.value);
      hint.innerHTML = curHints.map(function (h, i) { return '<div class="ced-hint" data-i="' + i + '"><a class="ced-goto" href="#">Line ' + h.line + '</a> ' + esc(h.text) + (h.fix ? ' <button type="button" class="ced-fix" data-i="' + i + '">Fix it</button>' : '') + '</div>'; }).join('');
      hint.style.display = curHints.length ? '' : 'none';
      paint();
    }
    function lineBounds(ln) { var v = ta.value, p = 0; for (var i = 1; i < ln; i++) p = v.indexOf('\n', p) + 1; var e = v.indexOf('\n', p); return [p, e < 0 ? v.length : e]; }
    hint.addEventListener('mousedown', function (ev) { if (ev.target.closest('.ced-fix') || ev.target.closest('.ced-goto')) ev.preventDefault(); });
    hint.addEventListener('click', function (ev) {
      var f = ev.target.closest('.ced-fix'), gt = ev.target.closest('.ced-goto');
      if (f) { var h = curHints[+f.getAttribute('data-i')]; if (!h || !h.fix) return; var lb = lineBounds(h.line), old = ta.value.slice(lb[0], lb[1]), nw = old.replace(new RegExp(h.fix.re, 'g'), h.fix.to); ta.focus(); ta.setSelectionRange(lb[0], lb[1]); insertText(nw); lint(); }
      else if (gt) { ev.preventDefault(); var b2 = lineBounds(curHints[+gt.parentNode.getAttribute('data-i')].line); ta.focus(); ta.setSelectionRange(b2[0], b2[0]); var lm = lineMetrics(), want = (curHints[+gt.parentNode.getAttribute('data-i')].line - 3) * lm.lh; if (want < ta.scrollTop || want > ta.scrollTop + ta.clientHeight - 4 * lm.lh) ta.scrollTop = Math.max(0, want); paint(); }
    });
    status.addEventListener('mousedown', function (ev) { if (ev.target.closest('button')) ev.preventDefault(); });
    status.addEventListener('click', function (ev) { var b3 = ev.target.closest('button'); if (!b3) return; if (b3.getAttribute('data-a') === 'fmt') doReformat(); else help.style.display = help.style.display === 'none' ? '' : 'none'; });
    function metrics() {
      var cs = getComputedStyle(ta), probe = document.createElement('span');
      probe.style.cssText = 'position:absolute;visibility:hidden;white-space:pre;font:' + cs.font; probe.textContent = 'MMMMMMMMMM'; wrap.appendChild(probe);
      var cw = probe.getBoundingClientRect().width / 10; wrap.removeChild(probe);
      return { cw: cw, lh: parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.6, pl: parseFloat(cs.paddingLeft), pt: parseFloat(cs.paddingTop) };
    }
    function context() {
      var pos = ta.selectionStart, before = ta.value.slice(0, pos);
      var m = /([A-Za-z_$][\w$]*)\s*\.\s*([A-Za-z_$]*)$/.exec(before);
      if (m) return { dot: true, recv: m[1], prefix: m[2], start: pos - m[2].length, before: before };
      m = /([A-Za-z_$][\w$]*)$/.exec(before);
      if (m) return { dot: false, prefix: m[1], start: pos - m[1].length, before: before };
      return null;
    }
    function candidates(cx) {
      var src = ta.value, list = [], pre = cx.prefix.toLowerCase();
      if (cx.dot) {
        var r = cx.recv, t = null;
        if (r === 'out') t = 'out';
        else if (/^[A-Z]/.test(r)) { t = TYPESET[r] ? r : null; if (r === 'DiGraph' || r === 'Graph' || r === 'AbstractGraph') { COLORS.forEach(function (c) { list.push({ name: c, sig: c, kind: 'const', detail: 'int' }); }); t = null; } }
        else t = declType(src, r);
        if (t === 'out') list = list.concat(M.out.map(mk));
        else if (t) { var key = M[t] ? t : ALIAS[t]; if (key && M[key]) list = list.concat(M[key].map(mk)); }
        if (!list.length) { // unknown receiver (for example the result of a call): offer the library methods
          var seen = {}; ['Vertex', 'Edge', 'Graph', 'List', 'String'].forEach(function (k) { M[k].forEach(function (e) { if (!seen[e[0]]) { seen[e[0]] = 1; list.push(mk(e)); } }); });
        }
      } else {
        KW.forEach(function (k) { list.push({ name: k, sig: k, kind: 'keyword' }); });
        TYPEWORDS.forEach(function (k) { list.push({ name: k, sig: k, kind: 'class' }); });
        var words = {}, re = /[A-Za-z_$][\w$]*/g, w; while ((w = re.exec(src))) { if (w.index + w[0].length !== cx.start + cx.prefix.length && w[0].length > 2) words[w[0]] = 1; }
        Object.keys(words).forEach(function (k) { if (!KWSET[k] && !TYPESET[k]) list.push({ name: k, sig: k, kind: 'name' }); });
        TPL.forEach(function (t) { list.push({ name: t[0] + '  →  ' + t[1].split('\n')[0].replace('|', ''), sig: t[0], kind: 'snippet', tpl: t[1] }); });
        list.push({ name: 'new ArrayList<>()', sig: 'newal', kind: 'snippet', snippet: 'new ArrayList<>()', caret: 0 });
        list.push({ name: 'new ArrayDeque<>()', sig: 'newad', kind: 'snippet', snippet: 'new ArrayDeque<>()', caret: 0 });
      }
      var seenN = {}, out = [];
      list.forEach(function (e) {
        var key = e.name + '|' + e.kind; if (seenN[key]) return; seenN[key] = 1;
        var nm = (e.sig || e.name).toLowerCase(); if (pre && nm.indexOf(pre) !== 0 && !(e.kind === 'snippet' && e.name.toLowerCase().indexOf(pre) === 0)) return;
        if (!cx.dot && e.name === cx.prefix) return;
        out.push(e);
      });
      var rank = { snippet: 0, method: 1, const: 1, class: 2, keyword: 3, name: 4 };
      out.sort(function (a, b) { return (rank[a.kind] - rank[b.kind]) || a.name.localeCompare(b.name); });
      return out.slice(0, 9);
      function mk(e) { var hasArgs = e[0].slice(-1) === '('; return { name: hasArgs ? e[0] + e[1] + ')' : e[0], sig: e[0].replace(/\($/, ''), kind: e[0].indexOf('(') < 0 ? 'field' : 'method', detail: e[2], insert: hasArgs ? e[0].slice(0, -1) + '()' : e[0], caretIn: hasArgs }; }
    }
    function show() {
      var cx = context(); if (!cx || (!cx.dot && cx.prefix.length < 1)) return close();
      items = candidates(cx); if (!items.length) return close();
      sel = 0; open = true; renderPop(cx);
    }
    function renderPop(cx) {
      pop.innerHTML = items.map(function (e, i) { return '<div class="ced-it' + (i === sel ? ' on' : '') + '" data-i="' + i + '" role="option"><span class="ced-k ced-k-' + e.kind + '">' + ({ method: 'm', field: 'f', const: 'c', class: 'C', keyword: 'k', name: 'v', snippet: '⌘' }[e.kind] || '') + '</span><span class="ced-n">' + esc(e.name) + '</span>' + (e.detail ? '<span class="ced-d">' + esc(e.detail) + '</span>' : '') + '</div>'; }).join('') + '<div class="ced-tip">↑ ↓ choose · Tab or Enter insert · Esc close</div>';
      pop.style.display = '';
      var mt = metrics(), before = ta.value.slice(0, cx.start), lines = before.split('\n'), line = lines.length - 1, col = lines[line].replace(/\t/g, '    ').length;
      var left = mt.pl + col * mt.cw - ta.scrollLeft, top = mt.pt + (line + 1) * mt.lh - ta.scrollTop;
      left = Math.max(4, Math.min(left, wrap.clientWidth - pop.offsetWidth - 6));
      if (top + pop.offsetHeight > wrap.clientHeight + 40) top = Math.max(4, mt.pt + line * mt.lh - ta.scrollTop - pop.offsetHeight);
      pop.style.left = left + 'px'; pop.style.top = top + 'px';
    }
    function expand(tpl) {                          // the abbreviation (or the typed prefix) is already selected
      var v = ta.value, ls = v.lastIndexOf('\n', ta.selectionStart - 1) + 1, ind = /^[ \t]*/.exec(v.slice(ls))[0];
      var t = tpl.replace(/\n/g, '\n' + ind), i = t.indexOf('|'), head = i < 0 ? t : t.slice(0, i), tail = i < 0 ? '' : t.slice(i + 1);
      insertText(head + tail); var p = ta.selectionStart - tail.length; ta.setSelectionRange(p, p);
    }
    function close() { open = false; pop.style.display = 'none'; }
    function insertText(t) { ta.focus(); if (!document.execCommand('insertText', false, t)) { ta.setRangeText(t, ta.selectionStart, ta.selectionEnd, 'end'); ta.dispatchEvent(new Event('input', { bubbles: true })); } }
    function accept(i) {
      var e = items[i], cx = context(); if (!e || !cx) return close();
      ta.setSelectionRange(cx.start, ta.selectionStart);
      if (e.tpl) { expand(e.tpl); close(); return; }
      var text = e.snippet || e.insert || e.name;
      insertText(text);
      if (e.snippet && e.caret) { var p = ta.selectionStart + e.caret; ta.setSelectionRange(p, p); }
      else if (e.caretIn) { var q = ta.selectionStart - 1; ta.setSelectionRange(q, q); }
      close();
    }
    pop.addEventListener('mousedown', function (ev) { var it = ev.target.closest('.ced-it'); if (it) { ev.preventDefault(); accept(+it.getAttribute('data-i')); } });
    ta.addEventListener('input', function () { paint(); lintSoon(); if (ta._typing) show(); ta._typing = false; });
    ta.addEventListener('scroll', function () { sync(); if (open) close(); });
    ta.addEventListener('blur', function () { setTimeout(close, 120); paint(); });
    ta.addEventListener('focus', paint);
    ['click', 'mouseup', 'keyup', 'select'].forEach(function (nm) { ta.addEventListener(nm, function (ev) { if (nm === 'click') close(); paint(); }); });

    /* ---- editing commands (all go through insertText so Ctrl+Z still undoes them) ---- */
    function put(a, b, text, sa, sb) { ta.focus(); ta.setSelectionRange(a, b); insertText(text); ta.setSelectionRange(sa, sb === undefined ? sa : sb); paint(); lintSoon(); }
    function block() {                                // the whole lines touched by the selection
      var v = ta.value, s = ta.selectionStart, e = ta.selectionEnd, last = (e > s && v[e - 1] === '\n') ? e - 1 : e;
      var a = v.lastIndexOf('\n', s - 1) + 1, b = v.indexOf('\n', last); if (b < 0) b = v.length;
      return { a: a, b: b, text: v.slice(a, b), s: s, e: e };
    }
    function indentLines(dir) {
      var bl = block(), lines = bl.text.split('\n'), first = 0, total = 0;
      var out = lines.map(function (ln, i) {
        var r = ln, d = 0;
        if (dir > 0) { if (ln.trim()) { r = '    ' + ln; d = 4; } }
        else { var m = /^( {1,4}|\t)/.exec(ln); if (m) { r = ln.slice(m[0].length); d = -m[0].length; } }
        if (i === 0) first = d; total += d; return r;
      });
      var multi = bl.s !== bl.e;
      put(bl.a, bl.b, out.join('\n'), multi ? bl.a : Math.max(bl.a, bl.s + first), multi ? bl.a + out.join('\n').length : undefined);
    }
    function toggleComment() {
      var bl = block(), lines = bl.text.split('\n'), real = lines.filter(function (l) { return l.trim(); });
      var all = real.length && real.every(function (l) { return /^\s*\/\//.test(l); }), ind = Math.min.apply(null, real.map(function (l) { return /^ */.exec(l)[0].length; }).concat([99])), first = 0;
      var out = lines.map(function (ln, i) {
        var r = ln, d = 0;
        if (all) { r = ln.replace(/^(\s*)\/\/ ?/, '$1'); d = r.length - ln.length; }
        else if (ln.trim()) { r = ln.slice(0, ind) + '// ' + ln.slice(ind); d = 3; }
        if (i === 0) first = d; return r;
      });
      var multi = bl.s !== bl.e;
      put(bl.a, bl.b, out.join('\n'), multi ? bl.a : Math.max(bl.a, bl.s + first), multi ? bl.a + out.join('\n').length : undefined);
    }
    function duplicate() {
      var v = ta.value, s = ta.selectionStart, e = ta.selectionEnd;
      if (s === e) { var bl = block(); put(bl.b, bl.b, '\n' + bl.text, s + bl.text.length + 1); }
      else put(e, e, v.slice(s, e), e, e + (e - s));
    }
    function deleteLine() {
      var bl = block(), v = ta.value, a = bl.a, b = bl.b;
      if (b < v.length) b++; else if (a > 0) a--;
      put(a, b, '', Math.min(a, v.length - (b - a)));
    }
    function moveLine(dir) {
      var bl = block(), v = ta.value;
      if (dir < 0) { if (bl.a === 0) return; var pa = v.lastIndexOf('\n', bl.a - 2) + 1, prev = v.slice(pa, bl.a - 1); put(pa, bl.b, bl.text + '\n' + prev, bl.s - prev.length - 1, bl.e - prev.length - 1); }
      else { if (bl.b >= v.length) return; var nb = v.indexOf('\n', bl.b + 1); if (nb < 0) nb = v.length; var next = v.slice(bl.b + 1, nb); put(bl.a, nb, next + '\n' + bl.text, bl.s + next.length + 1, bl.e + next.length + 1); }
    }
    function newLine(above) {
      var bl = block(), v = ta.value, ind = /^[ \t]*/.exec(bl.text)[0];
      if (above) put(bl.a, bl.a, ind + '\n', bl.a + ind.length);
      else { var more = bl.text.trimRight().slice(-1) === '{' ? '    ' : ''; put(bl.b, bl.b, '\n' + ind + more, bl.b + 1 + ind.length + more.length); }
    }
    function completeStatement() {
      var bl = block(), v = ta.value, ln = bl.text.replace(/\s+$/, ''), ind = /^[ \t]*/.exec(ln)[0], t = ln.trim();
      var sc = stripped(ln), op = (sc.match(/[(\[]/g) || []).length - (sc.match(/[)\]]/g) || []).length;
      var close = ''; for (var i = 0; i < op; i++) close += ')';
      if (/^(\}|\/\/)/.test(t) || !t) { newLine(false); return; }
      if (/[;{]$/.test(sc.trim()) && !op) { put(bl.b, bl.b, '\n' + ind, bl.b + 1 + ind.length); return; }
      var isBlock = /^(if|for|while|switch|else|do|try|catch|finally|synchronized)\b/.test(t) || /^(public|private|protected|static|final|abstract)?\s*(static\s+)?[\w<>\[\],.?]+\s+\w+\s*\([^;]*\)?$/.test(t) && !/=/.test(t);
      var head = ln + close;
      if (isBlock && !/\)\s*$/.test(head) && /^(if|for|while|switch|catch)\b/.test(t)) head += ')';
      if (isBlock) { var text = head + ' {\n' + ind + '    \n' + ind + '}'; put(bl.a, bl.b, text, bl.a + head.length + 2 + ind.length + 4); }
      else put(bl.a, bl.b, head + ';\n' + ind, bl.a + head.length + 2 + ind.length);
    }
    function doReformat() {
      var v = ta.value, w = reformat(v); if (w === v) return;
      var cnt = 0, i; for (i = 0; i < ta.selectionStart; i++) if (!/\s/.test(v[i])) cnt++;
      var pos = 0; for (i = 0; i < w.length && cnt > 0; i++) { if (!/\s/.test(w[i])) cnt--; pos = i + 1; }
      put(0, v.length, w, pos);
    }
    ta._reformat = doReformat;
    function surround(open, close) { var s = ta.selectionStart, e = ta.selectionEnd, t = ta.value.slice(s, e); put(s, e, open + t + close, s + 1, e + 1); }
    function tryTemplate() {
      var v = ta.value, s = ta.selectionStart, m = /[A-Za-z]+$/.exec(v.slice(0, s)); if (!m) return false;
      var t = TPL.filter(function (x) { return x[0] === m[0]; })[0]; if (!t) return false;
      ta.setSelectionRange(s - m[0].length, s); expand(t[1]); return true;
    }

    ta.addEventListener('keydown', function (ev) {
      var k = ev.key, mod = ev.ctrlKey || ev.metaKey;
      function eat() { ev.preventDefault(); ev.stopImmediatePropagation(); }
      if (open) {
        if (k === 'ArrowDown') { eat(); sel = (sel + 1) % items.length; renderPop(context() || { start: ta.selectionStart }); return; }
        if (k === 'ArrowUp') { eat(); sel = (sel + items.length - 1) % items.length; renderPop(context() || { start: ta.selectionStart }); return; }
        if (k === 'Enter' || k === 'Tab') { eat(); accept(sel); return; }
        if (k === 'Escape') { eat(); close(); return; }
      }
      if (mod && k === ' ') { ev.preventDefault(); show(); return; }
      if (mod && ev.altKey && (k === 'l' || k === 'L')) { eat(); doReformat(); return; }
      if (mod && ev.shiftKey && k === 'Enter') { eat(); completeStatement(); return; }
      if (mod && ev.altKey && k === 'Enter') { eat(); newLine(true); return; }
      if (mod && !ev.altKey && !ev.shiftKey && (k === '/' || k === '?')) { eat(); toggleComment(); return; }
      if (mod && !ev.altKey && !ev.shiftKey && (k === 'd' || k === 'D')) { eat(); duplicate(); return; }
      if (mod && !ev.altKey && !ev.shiftKey && (k === 'y' || k === 'Y')) { eat(); deleteLine(); return; }
      if (ev.altKey && ev.shiftKey && !mod && (k === 'ArrowUp' || k === 'ArrowDown')) { eat(); moveLine(k === 'ArrowUp' ? -1 : 1); return; }
      if (mod || ev.altKey) return;
      var v = ta.value, s = ta.selectionStart, e = ta.selectionEnd, nextCh = v[e] || '', prevCh = v[s - 1] || '';
      if (k === 'Tab') {
        eat(); close();
        if (ev.shiftKey) { indentLines(-1); return; }
        if (s !== e && v.slice(s, e).indexOf('\n') >= 0) { indentLines(1); return; }
        if (s === e && tryTemplate()) return;
        var col = s - (v.lastIndexOf('\n', s - 1) + 1); insertText(' '.repeat(4 - (col % 4))); return;
      }
      if (k === 'Enter' && ev.shiftKey) { eat(); newLine(false); return; }
      if (k === 'Enter' && s === e) {
        var ls = v.lastIndexOf('\n', s - 1) + 1, indent = /^[ \t]*/.exec(v.slice(ls, s))[0], trimmed = v.slice(ls, s).trimRight();
        var more = trimmed.slice(-1) === '{' ? '    ' : '';
        eat();
        if (more && nextCh === '}') { insertText('\n' + indent + more + '\n' + indent); var p = ta.selectionStart - indent.length - 1; ta.setSelectionRange(p, p); }
        else insertText('\n' + indent + more);
        return;
      }
      if (k === 'Home' && !ev.shiftKey) {
        var l0 = v.lastIndexOf('\n', s - 1) + 1, fn = l0 + /^[ \t]*/.exec(v.slice(l0))[0].length, tgt = (s === fn) ? l0 : fn;
        eat(); ta.setSelectionRange(tgt, tgt); paint(); return;
      }
      if (k === 'Backspace' && s === e && s > 0) {
        var l1 = v.lastIndexOf('\n', s - 1) + 1, pre = v.slice(l1, s);
        if (({ '(': ')', '[': ']', '{': '}', '"': '"' })[prevCh] === nextCh && nextCh) { eat(); put(s - 1, s + 1, '', s - 1); return; }
        if (pre.length > 0 && /^ +$/.test(pre)) { var del = pre.length % 4 || 4; eat(); put(s - del, s, '', s - del); return; }
      }
      var closers = { '(': ')', '[': ']', '{': '}', '"': '"', "'": "'" };
      if (closers[k] && s !== e) { eat(); surround(k, closers[k]); return; }
      if (closers[k] && s === e) {
        var okNext = !nextCh || /[\s)\]};,]/.test(nextCh);
        if ((k === '"' || k === "'") && (/[\w"']/.test(prevCh) || !okNext)) { if (nextCh === k) { eat(); ta.setSelectionRange(s + 1, s + 1); paint(); } return; }
        if (okNext) { eat(); insertText(k + closers[k]); ta.setSelectionRange(s + 1, s + 1); paint(); return; }
      }
      if ((k === ')' || k === ']' || k === '}') && s === e && nextCh === k) { eat(); ta.setSelectionRange(s + 1, s + 1); paint(); return; }
      if (k === '}' && s === e) {                       // a lone } on a blank line steps back one level
        var l2 = v.lastIndexOf('\n', s - 1) + 1, pre2 = v.slice(l2, s);
        if (pre2.length >= 4 && /^ +$/.test(pre2)) { eat(); var d2 = pre2.length % 4 || 4; put(s - d2, s, '}', s - d2 + 1); return; }
      }
      if (k.length === 1 && /[A-Za-z_$.]/.test(k)) ta._typing = true;
      else if (k === 'Backspace' && open) ta._typing = true;
      else close();
    }, true);
    paint(); lint();
    return ta;
  }
  return { enhance: enhance, highlight: highlight, hints: hints, reformat: reformat, matchBracket: matchBracket };
})();
