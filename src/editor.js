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
  function highlight(src) {
    var out = '', i = 0, n = src.length, prev = '', prevPrev = '';
    function put(cls, t) { out += cls ? '<span class="tk-' + cls + '">' + esc(t) + '</span>' : esc(t); }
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
        put(cls, m); i += m.length; prevPrev = prev; prev = m; continue;
      }
      if (/\s/.test(c)) { out += esc(c); i++; continue; }
      put('', c); prevPrev = prev; prev = c; i++;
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
    // brackets
    var pairs = { ')': '(', ']': '[', '}': '{' }, stack = [], i, bad = null;
    for (i = 0; i < s.length; i++) {
      var ch = s[i];
      if ('([{'.indexOf(ch) >= 0) stack.push([ch, i]);
      else if (pairs[ch]) { var top = stack.pop(); if (!top) { bad = ['Extra "' + ch + '" on line ' + lineOf(s, i) + ': it closes nothing.']; break; } if (top[0] !== pairs[ch]) { bad = ['Line ' + lineOf(s, top[1]) + ' opens "' + top[0] + '" but line ' + lineOf(s, i) + ' closes it with "' + ch + '". Check for a "{" typed where "}" was meant.']; break; } }
    }
    if (!bad && stack.length) bad = ['"' + stack[stack.length - 1][0] + '" opened on line ' + lineOf(s, stack[stack.length - 1][1]) + ' is never closed.'];
    if (bad) out.push(bad[0]);
    // methods written like fields
    re = new RegExp('\\.(' + VERTEX_METHODS.join('|') + ')\\b(?!\\s*\\()', 'g');
    while ((m = re.exec(s))) out.push('Line ' + lineOf(s, m.index) + ': ' + m[1] + ' is a method, write ' + m[1] + '().');
    // unknown class names (typos)
    var declared = {}; re = /\b(?:class|interface|enum)\s+([A-Z]\w*)/g; while ((m = re.exec(s))) declared[m[1]] = 1;
    var seen = {}; re = /\b([A-Z][A-Za-z0-9_]*)\s*(?:<[^;(){}]*?>)?\s*(?:\[\s*\])*\s+[a-z_]\w*\s*(?=[;=,):])|\bnew\s+([A-Z]\w*)/g;
    while ((m = re.exec(s))) {
      var t = m[1] || m[2];
      if (TYPESET[t] || declared[t] || seen[t] || /^[A-Z][A-Z0-9_]*$/.test(t)) continue;
      seen[t] = 1;
      var best = null, bd = 99; TYPEWORDS.forEach(function (w) { var d = dist(t, w); if (d < bd) { bd = d; best = w; } });
      out.push('Line ' + lineOf(s, m.index) + ': "' + t + '" is not a known class' + (bd <= 2 ? '. Did you mean ' + best + '?' : '. Check the spelling, or add an import.'));
    }
    // int parameter changed inside a void method: the caller never sees it
    re = /\b(void)\s+(\w+)\s*\(([^)]*)\)\s*\{/g;
    while ((m = re.exec(s))) {
      var j = m.index + m[0].length, depth = 1; while (j < s.length && depth) { if (s[j] === '{') depth++; else if (s[j] === '}') depth--; j++; }
      var body = s.slice(m.index + m[0].length, j);
      m[3].split(',').forEach(function (p) {
        var pm = /\b(int|long|double|boolean)\s+(\w+)\s*$/.exec(p.trim()); if (!pm) return;
        if (new RegExp('\\b' + pm[2] + '\\s*(\\+\\+|--|\\+=|-=)|(\\+\\+|--)\\s*' + pm[2] + '\\b').test(body))
          out.push('Line ' + lineOf(s, m.index) + ': Java passes ' + pm[1] + ' "' + pm[2] + '" by value, so changing it inside ' + m[2] + '() is lost when the method returns. Make the method return the number (return ' + pm[2] + ';) or keep the counter in a field or an array.');
      });
    }
    return out.slice(0, 6);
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

    var lastN = 0;
    function paint() {
      var v = ta.value, n = v.split('\n').length;
      code.innerHTML = highlight(v) + '\n';
      if (n !== lastN) {                              // line numbers
        lastN = n; var s = ''; for (var i = 1; i <= n; i++) s += i + '\n';
        gcode.textContent = s; wrap.style.setProperty('--gd', String(Math.max(2, String(n).length)));
      }
      sync();
    }
    function sync() { code.style.transform = 'translate(' + (-ta.scrollLeft) + 'px,' + (-ta.scrollTop) + 'px)'; gcode.style.transform = 'translateY(' + (-ta.scrollTop) + 'px)'; }
    function lintSoon() { clearTimeout(timer); timer = setTimeout(lint, 450); }
    function lint() {
      var h = hints(ta.value);
      hint.innerHTML = h.length ? h.map(function (t) { return '<div class="ced-hint">' + esc(t) + '</div>'; }).join('') : '';
      hint.style.display = h.length ? '' : 'none';
    }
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
        list.push({ name: 'for (…)', sig: 'for', kind: 'snippet', snippet: 'for (int i = 0; i < n; i++) {\n    \n}', caret: -3 });
        list.push({ name: 'for each', sig: 'foreach', kind: 'snippet', snippet: 'for (Vertex v : G.vertices()) {\n    \n}', caret: -3 });
        list.push({ name: 'if (…)', sig: 'if', kind: 'snippet', snippet: 'if () {\n    \n}', caret: -9 });
        list.push({ name: 'while (…)', sig: 'while', kind: 'snippet', snippet: 'while () {\n    \n}', caret: -9 });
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
    function close() { open = false; pop.style.display = 'none'; }
    function insertText(t) { ta.focus(); if (!document.execCommand('insertText', false, t)) { ta.setRangeText(t, ta.selectionStart, ta.selectionEnd, 'end'); ta.dispatchEvent(new Event('input', { bubbles: true })); } }
    function accept(i) {
      var e = items[i], cx = context(); if (!e || !cx) return close();
      ta.setSelectionRange(cx.start, ta.selectionStart);
      var text = e.snippet || e.insert || e.name;
      insertText(text);
      if (e.snippet && e.caret) { var p = ta.selectionStart + e.caret; ta.setSelectionRange(p, p); }
      else if (e.caretIn) { var q = ta.selectionStart - 1; ta.setSelectionRange(q, q); }
      close();
    }
    pop.addEventListener('mousedown', function (ev) { var it = ev.target.closest('.ced-it'); if (it) { ev.preventDefault(); accept(+it.getAttribute('data-i')); } });
    ta.addEventListener('input', function () { paint(); lintSoon(); if (ta._typing) show(); ta._typing = false; });
    ta.addEventListener('scroll', function () { sync(); if (open) close(); });
    ta.addEventListener('blur', function () { setTimeout(close, 120); });
    ta.addEventListener('click', close);
    ta.addEventListener('keydown', function (ev) {
      var k = ev.key;
      if (open) {
        if (k === 'ArrowDown') { ev.preventDefault(); ev.stopImmediatePropagation(); sel = (sel + 1) % items.length; renderPop(context() || { start: ta.selectionStart }); return; }
        if (k === 'ArrowUp') { ev.preventDefault(); ev.stopImmediatePropagation(); sel = (sel + items.length - 1) % items.length; renderPop(context() || { start: ta.selectionStart }); return; }
        if (k === 'Enter' || k === 'Tab') { ev.preventDefault(); ev.stopImmediatePropagation(); accept(sel); return; }
        if (k === 'Escape') { ev.preventDefault(); ev.stopImmediatePropagation(); close(); return; }
      }
      if ((ev.ctrlKey || ev.metaKey) && k === ' ') { ev.preventDefault(); show(); return; }
      if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
      var v = ta.value, s = ta.selectionStart, e = ta.selectionEnd, nextCh = v[e] || '', prevCh = v[s - 1] || '';
      if (k === 'Enter' && s === e) {
        var ls = v.lastIndexOf('\n', s - 1) + 1, indent = /^[ \t]*/.exec(v.slice(ls, s))[0], trimmed = v.slice(ls, s).trimRight();
        var more = trimmed.slice(-1) === '{' ? '    ' : '';
        ev.preventDefault(); ev.stopImmediatePropagation();
        if (more && nextCh === '}') { insertText('\n' + indent + more + '\n' + indent); var p = ta.selectionStart - indent.length - 1; ta.setSelectionRange(p, p); }
        else insertText('\n' + indent + more);
        return;
      }
      var closers = { '(': ')', '[': ']', '{': '}', '"': '"' };
      if (closers[k] && s === e) {
        var okNext = !nextCh || /[\s)\]};,]/.test(nextCh);
        if (k === '"' && (/[\w"]/.test(prevCh) || !okNext)) { if (k === '"' && nextCh === '"') { ev.preventDefault(); ev.stopImmediatePropagation(); ta.setSelectionRange(s + 1, s + 1); } return; }
        if (okNext) { ev.preventDefault(); ev.stopImmediatePropagation(); insertText(k + closers[k]); ta.setSelectionRange(s + 1, s + 1); return; }
      }
      if ((k === ')' || k === ']' || k === '}') && s === e && nextCh === k) { ev.preventDefault(); ev.stopImmediatePropagation(); ta.setSelectionRange(s + 1, s + 1); return; }
      if (k.length === 1 && /[A-Za-z_$.]/.test(k)) ta._typing = true;
      else if (k === 'Backspace' && open) ta._typing = true;
      else close();
    }, true);
    paint(); lint();
    return ta;
  }
  return { enhance: enhance, highlight: highlight, hints: hints };
})();
