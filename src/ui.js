/* ---------- small helpers ---------- */
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function h(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
function fnum(x) { return x === INF ? '∞' : (x === -INF ? '−∞' : String(x).replace('-', '−')); }
function tbl(head, rows, cls) {
  return '<div class="tw"><table class="' + (cls || '') + '"><thead><tr>' + head.map(function (x) { return '<th>' + x + '</th>'; }).join('') + '</tr></thead><tbody>' +
    rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td' + (c && c.cls ? ' class="' + c.cls + '"' : '') + '>' + (c && c.cls !== undefined ? c.t : c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
}
function human(sec) {
  if (sec < 1e-6) return '< 1 µs';
  if (sec < 1e-3) return (sec * 1e6).toFixed(0) + ' µs';
  if (sec < 1) return (sec * 1e3).toFixed(1) + ' ms';
  if (sec < 60) return sec.toFixed(1) + ' s';
  if (sec < 3600) return (sec / 60).toFixed(1) + ' min';
  if (sec < 86400) return (sec / 3600).toFixed(1) + ' hours';
  if (sec < 86400 * 365) return (sec / 86400).toFixed(1) + ' days';
  var y = sec / (86400 * 365);
  if (y < 1e6) return y.toFixed(y < 100 ? 1 : 0) + ' years';
  return '10^' + Math.floor(Math.log10(y)) + ' years';
}

/* ---------- graph drawing ---------- */
function graphSVG(G, st) {
  st = st || {};
  var R = 18, out = '<svg class="gsvg" viewBox="0 0 620 340" role="img" aria-label="graph">';
  var pairs = {};
  G.edges.forEach(function (e) { pairs[e[0] + '_' + e[1]] = true; });
  G.edges.forEach(function (e, i) {
    var a = e[0], b = e[1];
    if (st.rev) { var t = a; a = b; b = t; }
    var p = G.pos[a], q = G.pos[b], dx = q[0] - p[0], dy = q[1] - p[1], len = Math.sqrt(dx * dx + dy * dy), ux = dx / len, uy = dy / len;
    var off = 0;
    if (G.directed && pairs[e[1] + '_' + e[0]]) off = 6;
    var ox = -uy * off, oy = ux * off;
    var x1 = p[0] + ox + ux * (G.directed ? R : 0), y1 = p[1] + oy + uy * (G.directed ? R : 0);
    var x2 = q[0] + ox - ux * R, y2 = q[1] + oy - uy * R;
    if (!G.directed) { x1 = p[0] + ux * R; y1 = p[1] + uy * R; }
    var cls = 'edge ' + ((st.edgeCls && st.edgeCls[i]) || '');
    out += '<line class="' + cls + '" x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '"/>';
    if (G.directed) {
      var ax = x2, ay = y2, s = 9, px = -uy, py = ux;
      out += '<polygon class="' + cls + ' arrow" points="' + ax.toFixed(1) + ',' + ay.toFixed(1) + ' ' + (ax - ux * s + px * s * 0.45).toFixed(1) + ',' + (ay - uy * s + py * s * 0.45).toFixed(1) + ' ' + (ax - ux * s - px * s * 0.45).toFixed(1) + ',' + (ay - uy * s - py * s * 0.45).toFixed(1) + '"/>';
    }
    var lbl = (st.edgeLabel && st.edgeLabel[i] !== undefined) ? st.edgeLabel[i] : (st.hideW || e[2] === null ? null : e[2]);
    if (lbl !== null && lbl !== undefined) {
      var mx = (x1 + x2) / 2 + (G.directed ? -uy * 9 * (off ? 1 : 0.0) : 0), my = (y1 + y2) / 2;
      var nx = -uy * 10, ny = ux * 10;
      if (!off) { mx += nx * 0.0; }
      out += '<text class="elabel ' + ((st.edgeCls && st.edgeCls[i]) || '') + '" x="' + (mx + (G.directed && !off ? nx : 0) + (off ? ox : 0) * 0.0).toFixed(1) + '" y="' + (my + (G.directed && !off ? ny : 0) + 4).toFixed(1) + '" text-anchor="middle">' + String(lbl).replace('-', '−') + '</text>';
    }
  });
  G.pos.forEach(function (p, v) {
    var cls = 'node ' + ((st.nodeCls && st.nodeCls[v]) || 'w');
    out += '<g class="' + cls + '"><circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + R + '"/><text x="' + p[0] + '" y="' + (p[1] + 5) + '" text-anchor="middle">' + esc((st.nodeIn && st.nodeIn[v] !== undefined) ? st.nodeIn[v] : G.labels[v]) + '</text>';
    if (st.nodeTop && st.nodeTop[v] !== undefined && st.nodeTop[v] !== null) out += '<text class="ntop" x="' + p[0] + '" y="' + (p[1] - R - 5) + '" text-anchor="middle">' + esc(st.nodeTop[v]) + '</text>';
    out += '</g>';
  });
  return out + '</svg>';
}

/* ---------- lab framework: options + stepper ---------- */
function mountLab(host, cfg) {
  host.classList.add('lab');
  var vals = {}; (cfg.options || []).forEach(function (o) { vals[o.id] = o.value; });
  var html = '<div class="lab-title">' + cfg.title + '</div>';
  if (cfg.intro) html += '<p class="lab-intro">' + cfg.intro + '</p>';
  html += '<div class="opts"></div><div class="ctl"><button data-a="reset" title="Back to the start">⏮ Start</button><button data-a="back">◀ Back</button><button data-a="next" class="primary">Next ▶</button><button data-a="play">▶▶ Play</button><button data-a="end">End ⏭</button><input type="range" min="0" max="0" value="0" aria-label="step"><span class="cnt"></span></div><div class="msg" aria-live="polite"></div><div class="stage"></div>';
  host.innerHTML = html;
  var opts = host.querySelector('.opts'), msg = host.querySelector('.msg'), stage = host.querySelector('.stage'), slider = host.querySelector('input[type=range]'), cnt = host.querySelector('.cnt'), playBtn = host.querySelector('[data-a=play]');
  var frames = [], idx = 0, ctx = null, timer = null;
  (cfg.options || []).forEach(function (o) {
    var w = h('label', 'opt'); w.setAttribute('for', cfg.id + '-' + o.id); w.appendChild(h('span', null, o.label));
    var inp;
    if (o.type === 'select') { inp = h('select'); o.choices.forEach(function (c) { var op = h('option', null, esc(c[1])); op.value = c[0]; inp.appendChild(op); }); inp.value = o.value; }
    else if (o.type === 'range') { inp = h('input'); inp.type = 'range'; inp.min = o.min; inp.max = o.max; inp.step = o.step || 1; inp.value = o.value; }
    else { inp = h('input'); inp.type = 'text'; inp.value = o.value; if (o.width) inp.style.width = o.width; }
    inp.id = cfg.id + '-' + o.id;
    var outv = h('span', 'ov', o.type === 'range' ? String(o.value) : '');
    inp.addEventListener(o.type === 'text' ? 'change' : 'input', function () { vals[o.id] = inp.value; outv.textContent = o.type === 'range' ? inp.value : ''; stop(); rebuild(); });
    w.appendChild(inp); if (o.type === 'range') w.appendChild(outv); opts.appendChild(w);
  });
  function stop() { if (timer) { clearInterval(timer); timer = null; playBtn.textContent = '▶▶ Play'; } }
  function rebuild() { try { ctx = cfg.build(vals); frames = ctx.frames; } catch (err) { frames = [{ msg: 'Please check the inputs (' + err.message + ').' }]; ctx = { frames: frames, bad: true }; } idx = 0; paint(); }
  function paint() {
    slider.max = frames.length - 1; slider.value = idx; cnt.textContent = 'step ' + (idx + 1) + ' / ' + frames.length;
    msg.textContent = frames[idx].msg || '';
    if (ctx.bad) { stage.innerHTML = ''; return; }
    stage.innerHTML = cfg.draw(frames[idx], ctx, idx);
  }
  host.querySelector('.ctl').addEventListener('click', function (ev) {
    var a = ev.target.getAttribute && ev.target.getAttribute('data-a'); if (!a) return;
    if (a === 'reset') { stop(); idx = 0; }
    if (a === 'back') { stop(); idx = Math.max(0, idx - 1); }
    if (a === 'next') { stop(); idx = Math.min(frames.length - 1, idx + 1); }
    if (a === 'end') { stop(); idx = frames.length - 1; }
    if (a === 'play') {
      if (timer) { stop(); return; }
      if (idx >= frames.length - 1) idx = 0;
      playBtn.textContent = '❚❚ Pause';
      timer = setInterval(function () { if (idx >= frames.length - 1) { stop(); return; } idx++; paint(); }, 1300);
    }
    paint();
  });
  slider.addEventListener('input', function () { stop(); idx = +slider.value; paint(); });
  rebuild();
  return { rebuild: rebuild, vals: vals };
}

/* ---------- lab definitions ---------- */
function nodeClsFromColor(color) { return color.map(function (c) { return c === 0 ? 'w' : c === 1 ? 'g' : 'b'; }); }
var CLEG = '<div class="legend"><span class="sw w"></span>WHITE (unvisited)<span class="sw g"></span>GRAY (on the current path)<span class="sw b"></span>BLACK (finished)</div>';

function labDFS(host) {
  mountLab(host, {
    id: 'dfs', title: 'Lab 2.1 · Depth-first search with colours: cycle detection and topological order',
    intro: 'Watch the three colours. A cycle exists exactly when the search meets a GRAY vertex. Pick the graph with the cycle, then the acyclic one, and compare the ends.',
    options: [{ id: 'g', type: 'select', label: 'Graph', value: 'dfsCycle', choices: [['dfsCycle', 'Graph with a cycle (2→4→5→2)'], ['dfsDag', 'Acyclic graph (a DAG)']] }],
    build: function (v) { return { G: GRAPHS[v.g], frames: dfsFrames(GRAPHS[v.g]) }; },
    draw: function (f, c) {
      var G = c.G, L = function (x) { return G.labels[x]; };
      var top = f.color.map(function (_, i) { return f.disc[i] === null ? null : f.disc[i] + (f.fin[i] ? '/' + f.fin[i] : '/…'); });
      var ec = {}; Object.keys(f.ecls).forEach(function (k) { ec[k] = f.ecls[k]; });
      return CLEG + '<div class="row"><div class="gwrap">' + graphSVG(G, { nodeCls: nodeClsFromColor(f.color), nodeTop: top, edgeCls: ec }) + '</div><div class="side"><b>Path (recursion stack)</b><div class="chips">' + (f.path.length ? f.path.map(function (x) { return '<span class="chip g">' + L(x) + '</span>'; }).join('') : '<i>empty</i>') + '</div><b>Topological list so far (front insertion at every finish)</b><div class="chips">' + (f.order.length ? f.order.map(function (x) { return '<span class="chip">' + L(x) + '</span>'; }).join('') : '<i>empty</i>') + '</div><p class="small">Small numbers above vertices: discovery time / finishing time. Red edge = back edge (cycle). Grey dashed = leads to a finished vertex.</p></div></div>';
    }
  });
}

function labSCC(host) {
  var pal = ['c0', 'c1', 'c2', 'c3', 'c4', 'c5'];
  mountLab(host, {
    id: 'scc', title: 'Lab 2.2 · Strongly connected components (Kosaraju)',
    intro: 'Phase 1 numbers vertices by finishing order on the original graph. Phase 2 reverses the edges and starts searches from the highest number down; each search tree is one component.',
    build: function () { return { G: GRAPHS.scc, frames: sccFrames(GRAPHS.scc) }; },
    draw: function (f, c) {
      var cls = f.color.map(function (col, i) { if (f.phase === 2 && f.comp[i] !== null) return pal[f.comp[i] % 6]; return col === 0 ? 'w' : col === 1 ? 'g' : 'b'; });
      var top = f.num.map(function (x) { return x === null ? null : '#' + x; });
      if (f.cur !== undefined) cls[f.cur] += ' hl';
      return '<div class="row"><div class="gwrap">' + graphSVG(c.G, { nodeCls: cls, nodeTop: top, rev: f.rev }) + '<div class="small center">' + (f.phase === 1 ? 'Original graph' : 'REVERSED graph (every edge flipped)') + '</div></div><div class="side"><b>Finishing numbers</b><div class="chips">' + f.num.map(function (x, i) { return x === null ? '' : '<span class="chip">' + c.G.labels[i] + ' = ' + x + '</span>'; }).join('') + '</div><p class="small">Vertices with the same colour in phase 2 belong to the same strongly connected component. Between components the edges form a DAG.</p></div></div>';
    }
  });
}

function distTable(G, f) {
  var rows = G.labels.map(function (name, i) {
    var st = f.done[i] ? { cls: 'good', t: 'final' } : (f.dist[i] < INF ? { cls: '', t: 'tentative' } : { cls: 'dim', t: 'unreached' });
    return [(typeof name === 'string' ? name : name), { cls: f.cur === i ? 'hl' : '', t: fnum(f.dist[i]) }, f.pred[i] === null ? '–' : G.labels[f.pred[i]], st];
  });
  return tbl(['vertex', 'distance', 'predecessor', 'status'], Array.prototype.map.call(rows, function (r) { return [r[0], r[1], r[2], { cls: r[3].cls, t: r[3].t }]; }));
}
function labDijkstra(host) {
  var graphs = { dij: GRAPHS.dij, dijNeg: GRAPHS.dijNeg };
  mountLab(host, {
    id: 'dij', title: 'Lab 3.1 · Shortest paths: Dijkstra and Bellman–Ford',
    intro: 'Dijkstra settles the closest unsettled vertex and never changes it. Bellman–Ford relaxes every edge V−1 times. Switch to the negative-edge graph to see Dijkstra give a wrong answer while Bellman–Ford is right.',
    options: [
      { id: 'g', type: 'select', label: 'Graph', value: 'dij', choices: [['dij', 'Course example (A..G, undirected)'], ['dijNeg', 'Negative edge b→a = −2 (directed)']] },
      { id: 'a', type: 'select', label: 'Algorithm', value: 'd', choices: [['d', 'Dijkstra'], ['b', 'Bellman–Ford']] },
      { id: 's', type: 'select', label: 'Start vertex', value: '0', choices: [['0', 'first (A or s)'], ['1', 'second'], ['2', 'third']] }
    ],
    build: function (v) {
      var G = graphs[v.g], s = Math.min(+v.s, G.n - 1);
      return { G: G, frames: v.a === 'd' ? dijkstraFrames(G, s) : bellmanFordFrames(G, s) };
    },
    draw: function (f, c) {
      var nc = f.done.map(function (d, i) { return d ? 'ok' : (f.dist[i] < INF ? 'g' : 'w'); });
      if (f.cur !== null && f.cur !== undefined) nc[f.cur] += ' hl';
      var top = f.dist.map(function (d) { return d === INF ? '∞' : String(d).replace('-', '−'); });
      return '<div class="row"><div class="gwrap">' + graphSVG(c.G, { nodeCls: nc, nodeTop: top, edgeCls: f.ecls }) + '</div><div class="side">' + distTable(c.G, f) + '</div></div>' + (f.notes && f.notes.length ? '<ul class="notes">' + f.notes.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') + '</ul>' : '');
    }
  });
}

function labFloyd(host) {
  mountLab(host, {
    id: 'floyd', title: 'Lab 3.2 · All-pairs shortest paths: Floyd–Warshall',
    intro: 'The matrix D[i][j] holds the best known distance. Step k lets vertex k be an intermediate stop. Orange cells improved in this step; the row and column of k are shaded.',
    build: function () { return { G: GRAPHS.floyd, frames: floydFrames(GRAPHS.floyd) }; },
    draw: function (f, c) {
      var n = c.G.n, head = [''].concat(c.G.labels), rows = [];
      for (var i = 0; i < n; i++) {
        var r = [c.G.labels[i]];
        for (var j = 0; j < n; j++) {
          var ch = f.changed.some(function (p) { return p[0] === i && p[1] === j; });
          r.push({ cls: ch ? 'hl' : (f.k >= 0 && f.k < n && (i === f.k || j === f.k) ? 'shade' : ''), t: fnum(f.D[i][j]) });
        }
        rows.push(r);
      }
      return '<div class="row"><div class="gwrap">' + graphSVG(c.G, {}) + '</div><div class="side">' + tbl(head, rows, 'mat') + '</div></div>';
    }
  });
}

function labMST(host) {
  mountLab(host, {
    id: 'mst', title: 'Lab 3.3 · Minimum spanning tree: Kruskal and Prim',
    intro: 'Both algorithms build a tree of V−1 edges. Kruskal looks at edges from the cheapest and rejects those that close a cycle. Prim grows one tree from a start vertex.',
    options: [{ id: 'a', type: 'select', label: 'Algorithm', value: 'k', choices: [['k', 'Kruskal'], ['p', 'Prim (start A)']] }],
    build: function (v) { return { G: GRAPHS.mst, kind: v.a, frames: v.a === 'k' ? kruskalFrames(GRAPHS.mst) : primFrames(GRAPHS.mst, 0) }; },
    draw: function (f, c) {
      var ec = Object.assign({}, f.ecls); if (f.cur !== null && f.cur !== undefined) ec[f.cur] = (ec[f.cur] || '') + ' cur';
      var nc = c.kind === 'p' ? f.inT.map(function (x) { return x ? 'ok' : 'w'; }) : [];
      var side = c.kind === 'k' ? '<b>Components</b><div class="mono">' + esc(f.comps) + '</div>' : '<b>Candidate edges (tree → outside)</b><div class="mono">' + f.cand.map(function (i) { var e = c.G.edges[i]; return c.G.labels[e[0]] + c.G.labels[e[1]] + '(' + e[2] + ')'; }).join('  ') + '</div>';
      return '<div class="row"><div class="gwrap">' + graphSVG(c.G, { edgeCls: ec, nodeCls: nc }) + '</div><div class="side">' + side + '<p><b>Weight so far: ' + f.total + '</b></p><p class="small">Red = in the tree, grey dashed = rejected, orange = edge being examined.</p></div></div>';
    }
  });
}

function labBFS(host) {
  mountLab(host, {
    id: 'bfs', title: 'Lab 3.4 · Breadth-first search by levels (the countWithin question)',
    intro: 'BFS visits vertices level by level, so the level of a vertex is the smallest number of edges needed to reach it. Change k to see how the search is cut off.',
    options: [
      { id: 'k', type: 'range', label: 'k (max edges)', value: 2, min: 0, max: 5 },
      { id: 's', type: 'select', label: 'Start vertex', value: '0', choices: [['0', 'A'], ['3', 'D'], ['6', 'G']] }
    ],
    build: function (v) { return { G: GRAPHS.dij, frames: bfsFrames(GRAPHS.dij, +v.s, +v.k) }; },
    draw: function (f, c) {
      var top = f.level.map(function (l) { return l === null ? null : 'L' + l; });
      var nc = nodeClsFromColor(f.color); if (f.cur !== null && f.cur !== undefined) nc[f.cur] += ' hl';
      return CLEG + '<div class="row"><div class="gwrap">' + graphSVG(c.G, { nodeCls: nc, nodeTop: top, edgeCls: f.ecls, hideW: true }) + '</div><div class="side"><b>Queue (front on the left)</b><div class="chips">' + (f.queue.length ? f.queue.map(function (x) { return '<span class="chip g">' + c.G.labels[x] + '</span>'; }).join('') : '<i>empty</i>') + '</div><p><b>Counted so far: ' + f.count + '</b></p></div></div>';
    }
  });
}

function labArt(host) {
  mountLab(host, {
    id: 'art', title: 'Lab 3.5 · Articulation points with num and low',
    intro: 'A vertex is an articulation point (removing it splits the graph) if a child subtree cannot climb above it: low[child] ≥ num[vertex]. The root is one if it has two or more DFS children.',
    options: [{ id: 'r', type: 'select', label: 'DFS root', value: '0', choices: [['0', 'vertex 1'], ['3', 'vertex 4'], ['9', 'vertex 10']] }],
    build: function (v) { return { G: GRAPHS.art, frames: articulationFrames(GRAPHS.art, +v.r) }; },
    draw: function (f, c) {
      var nc = f.num.map(function (x, i) { return f.ap[i] ? 'ap' : (x === null ? 'w' : 'g'); });
      if (f.cur !== null && f.cur !== undefined) nc[f.cur] += ' hl';
      var top = f.num.map(function (x, i) { return x === null ? null : x + '/' + f.low[i]; });
      var rows = c.G.labels.map(function (l, i) { return [l, f.num[i] === null ? '–' : f.num[i], f.low[i] === null ? '–' : f.low[i], f.ap[i] ? { cls: 'bad', t: 'ARTICULATION' } : '']; });
      return '<div class="row"><div class="gwrap">' + graphSVG(c.G, { nodeCls: nc, nodeTop: top, edgeCls: f.ecls, hideW: true }) + '<div class="small center">Numbers above vertices: num / low. Red edge = tree edge, dashed = back edge.</div></div><div class="side">' + tbl(['v', 'num', 'low', ''], rows) + '</div></div>';
    }
  });
}

function labMatching(host) {
  var E = [[0, 0], [0, 1], [1, 0], [2, 1], [2, 2], [3, 2], [3, 3], [4, 3], [4, 4]];
  var Lp = [[110, 40], [110, 100], [110, 160], [110, 220], [110, 280]], Rp = [[500, 40], [500, 100], [500, 160], [500, 220], [500, 280]];
  mountLab(host, {
    id: 'match', title: 'Lab 4.1 · Bipartite matching by augmenting paths',
    intro: 'Teachers (left) can teach the connected courses (right). A matching pairs them with nobody used twice. An augmenting path flips alternating edges and always enlarges the matching by one.',
    options: [{ id: 's', type: 'select', label: 'Start from', value: 'm', choices: [['m', 'matching t1–c1, t3–c2, t4–c3, t5–c4'], ['e', 'empty matching']] }],
    build: function (v) { return { frames: matchingFrames(5, 5, E, v.s === 'm' ? [[0, 0], [2, 1], [3, 2], [4, 3]] : []) }; },
    draw: function (f) {
      var out = '<svg class="gsvg" viewBox="0 0 620 330"><g>';
      E.forEach(function (e) {
        var inM = f.matchL[e[0]] === e[1], onP = f.path.some(function (p) { return p[0] === e[0] && p[1] === e[1]; });
        out += '<line class="edge ' + (onP ? 'cur' : (inM ? 'tree' : '')) + '" x1="' + Lp[e[0]][0] + '" y1="' + Lp[e[0]][1] + '" x2="' + Rp[e[1]][0] + '" y2="' + Rp[e[1]][1] + '"/>';
      });
      for (var i = 0; i < 5; i++) {
        out += '<g class="node ' + (f.matchL[i] >= 0 ? 'ok' : 'w') + '"><circle cx="' + Lp[i][0] + '" cy="' + Lp[i][1] + '" r="18"/><text x="' + Lp[i][0] + '" y="' + (Lp[i][1] + 5) + '" text-anchor="middle">t' + (i + 1) + '</text></g>';
        out += '<g class="node ' + (f.matchR[i] >= 0 ? 'ok' : 'w') + '"><circle cx="' + Rp[i][0] + '" cy="' + Rp[i][1] + '" r="18"/><text x="' + Rp[i][0] + '" y="' + (Rp[i][1] + 5) + '" text-anchor="middle">c' + (i + 1) + '</text></g>';
      }
      var size = f.matchL.filter(function (x) { return x >= 0; }).length;
      return '<div class="row"><div class="gwrap">' + out + '</g></svg></div><div class="side"><p><b>Matching size: ' + size + ' of 5</b></p><p class="small">Red = matching edge, orange = augmenting path, green vertex = matched, white = free.</p></div></div>';
    }
  });
}

function labFlow(host) {
  mountLab(host, {
    id: 'flow', title: 'Lab 4.2 · Maximum flow (Edmonds–Karp) and minimum cut',
    intro: 'Each edge shows flow/capacity. Every round finds the augmenting path with the fewest edges in the residual graph and pushes the bottleneck amount. An undo step (⇠) cancels earlier flow.',
    build: function () { return { G: GRAPHS.flow, frames: flowFrames(GRAPHS.flow, 0, 5) }; },
    draw: function (f, c) {
      var ec = {}, el = {};
      c.G.edges.forEach(function (e, i) { el[i] = f.flow[i] + '/' + e[2]; if (f.flow[i] === e[2]) ec[i] = 'full'; });
      (f.path || []).forEach(function (p) { ec[p.i] = 'cur'; });
      (f.cut || []).forEach(function (i) { ec[i] = 'back'; });
      var nc = c.G.labels.map(function (_, i) { return f.S && f.S.indexOf(i) >= 0 ? 'ok' : 'w'; });
      return '<div class="row"><div class="gwrap">' + graphSVG(c.G, { edgeCls: ec, edgeLabel: el, nodeCls: nc }) + '</div><div class="side"><p><b>Flow value: ' + f.total + '</b></p><p class="small">Orange = augmenting path of this round. Red = minimum cut edges (last step). Green vertices = side of s in the cut.</p></div></div>';
    }
  });
}

function labCoins(host) {
  mountLab(host, {
    id: 'coin', title: 'Lab 4.3 · Dynamic programming: fewest coins, and why greedy fails',
    intro: 'c(s) = 1 + min over coins v of c(s − v). Each value is computed once, from smaller ones already in the table. Compare with the greedy method "always take the largest coin".',
    options: [{ id: 'c', type: 'text', label: 'Coins', value: '1,4,6', width: '7em' }, { id: 's', type: 'range', label: 'Sum', value: 8, min: 1, max: 24 }],
    build: function (v) {
      var coins = v.c.split(',').map(function (x) { return parseInt(x, 10); }).filter(function (x) { return x > 0; });
      if (!coins.length) throw new Error('enter positive integers separated by commas');
      var r = coinFrames(coins, +v.s); r.coins = coins; r.S = +v.s; return r;
    },
    draw: function (f, c) {
      var head = [], r1 = [], r2 = [];
      for (var s = 0; s <= c.S; s++) { head.push(s); r1.push({ cls: s === f.s ? 'hl' : (s > f.s ? 'dim' : ''), t: s > f.s ? '' : fnum(f.c[s]) }); r2.push({ cls: s > f.s ? 'dim' : '', t: s > f.s || !f.pick[s] ? '' : f.pick[s] }); }
      var gr = c.greedy ? 'Greedy uses ' + c.greedy.count + ' coin(s): ' + c.greedy.coins.join(' + ') : 'Greedy gets stuck (cannot pay ' + c.S + ')';
      var opt = c.frames[c.frames.length - 1].c[c.S];
      return tbl(['sum s'].concat(head), [['c(s)'].concat(r1), ['last coin'].concat(r2)], 'mat') + '<p><b>' + gr + '. Dynamic programming (final table): ' + fnum(opt) + ' coin(s).</b>' + (c.greedy && c.greedy.count > opt ? ' Greedy is NOT optimal here.' : '') + '</p>';
    }
  });
}

function textRow(chars, hlFn, idxRow) {
  var out = '<div class="seq">';
  if (idxRow) { out += '<div class="srow idx">' + chars.map(function (_, i) { return '<span>' + i + '</span>'; }).join('') + '</div>'; }
  out += '<div class="srow">' + chars.map(function (ch, i) { return '<span class="' + (hlFn ? hlFn(i) : '') + '">' + esc(ch) + '</span>'; }).join('') + '</div></div>';
  return out;
}
function labKMP(host) {
  mountLab(host, {
    id: 'kmp', title: 'Lab 5.1 · Knuth–Morris–Pratt string search',
    intro: 'The prefix function f[i] is the length of the longest proper prefix of P[0..i] that is also a suffix of it. After a mismatch it tells how many characters still match, so the text pointer never moves backwards.',
    options: [{ id: 'p', type: 'text', label: 'Pattern', value: 'ababaca', width: '8em' }, { id: 't', type: 'text', label: 'Text', value: 'abababacabababaca', width: '16em' }],
    build: function (v) { if (!v.p || !v.t || v.p.length > 12 || v.t.length > 30) throw new Error('pattern 1–12 and text 1–30 characters'); return { P: v.p, T: v.t, frames: kmpFrames(v.p, v.t) }; },
    draw: function (f, c) {
      var T = c.T.split(''), P = c.P.split(''), start = f.i >= 0 && f.i < T.length ? f.i - f.k + 1 : -1;
      var trow = textRow(T, function (i) { return (f.found || []).some(function (s) { return i >= s && i < s + P.length; }) ? 'hit' : (i === f.i ? 'cur' : (start >= 0 && i >= start && i <= f.i ? 'match' : '')); }, true);
      var prow = '<div class="seq"><div class="srow pat" style="margin-left:' + (Math.max(start, 0) * 2.1) + 'em">' + P.map(function (ch, j) { return '<span class="' + (f.k > j && start >= 0 ? 'match' : '') + '">' + esc(ch) + '</span>'; }).join('') + '</div></div>';
      var pf = prefixFn(c.P);
      return '<div class="scroll">' + trow + (start >= 0 ? prow : '') + '</div><b>Prefix function table</b>' + tbl(['i'].concat(P.map(function (_, i) { return i; })), [['P[i]'].concat(P), ['f[i]'].concat(pf)], 'mat') + '<p><b>k = ' + f.k + '</b> characters currently matched.' + (f.found.length ? ' Found at: ' + f.found.join(', ') + '.' : '') + '</p>';
    }
  });
}

function labSA(host) {
  mountLab(host, {
    id: 'sa', title: 'Lab 5.2 · Suffix array and pattern search by binary search',
    intro: 'The suffix array lists the start positions of all suffixes in alphabetical order. Every occurrence of a pattern is the beginning of a suffix, and such suffixes sit next to each other, so two binary searches find the whole block.',
    options: [{ id: 't', type: 'text', label: 'Text', value: 'abracadabra', width: '10em' }, { id: 'p', type: 'text', label: 'Pattern', value: 'abra', width: '6em' }],
    build: function (v) { if (!v.t || !v.p || v.t.length > 20) throw new Error('text 1–20 characters, pattern not empty'); var r = saSearchFrames(v.t, v.p); r.T = v.t; r.P = v.p; return r; },
    draw: function (f, c) {
      var rows = c.sa.map(function (p, r) {
        var inB = f.block && r >= f.block[0] && r < f.block[1];
        var cls = inB ? 'good' : (r === f.mid ? 'hl' : (r >= f.lo && r < f.hi ? '' : 'dim'));
        return [{ cls: cls, t: r }, { cls: cls, t: p }, { cls: cls, t: esc(c.T.slice(p)) }];
      });
      return tbl(['rank', 'SA[rank]', 'suffix'], rows, 'mono') + '<p class="small">Search window: ranks ' + f.lo + '..' + (f.hi - 1) + (f.mid >= 0 ? ', middle = ' + f.mid : '') + '. Green = suffixes that begin with the pattern.</p>';
    }
  });
}

function labED(host) {
  mountLab(host, {
    id: 'ed', title: 'Lab 5.3 · Edit distance (dynamic programming table)',
    intro: 'D[i][j] is the cheapest way to turn the first i characters of the first word into the first j characters of the second. Allowed: delete, insert, replace (each cost 1), keep equal characters for free.',
    options: [{ id: 'a', type: 'text', label: 'Word 1', value: 'sunday', width: '8em' }, { id: 'b', type: 'text', label: 'Word 2', value: 'saturday', width: '8em' }],
    build: function (v) { if (!v.a || !v.b || v.a.length > 9 || v.b.length > 9) throw new Error('1–9 characters each'); var r = editFrames(v.a, v.b); r.A = v.a; r.B = v.b; return r; },
    draw: function (f, c) {
      var head = ['', '–'].concat(c.B.split('')), rows = [];
      for (var i = 0; i < f.D.length; i++) {
        var r = [i === 0 ? '–' : c.A[i - 1]];
        for (var j = 0; j < f.D[i].length; j++) {
          var cls = f.cur && f.cur[0] === i && f.cur[1] === j ? 'hl' : '';
          if (f.path && f.path.some(function (p) { return p[0] === i && p[1] === j; })) cls = 'good';
          r.push({ cls: cls, t: f.D[i][j] === null ? '' : f.D[i][j] });
        }
        rows.push(r);
      }
      return tbl(head, rows, 'mat');
    }
  });
}

function labAho(host) {
  mountLab(host, {
    id: 'aho', title: 'Lab 5.4 · Aho–Corasick: many patterns in one pass',
    intro: 'The patterns are stored in a trie (a tree of prefixes). Each node also has a failure link to the longest proper suffix of its string that is itself a prefix of some pattern. The text is read once.',
    options: [{ id: 'p', type: 'text', label: 'Patterns (comma separated)', value: 'he,she,his,hers', width: '14em' }, { id: 't', type: 'text', label: 'Text', value: 'ushers', width: '10em' }],
    build: function (v) { var P = v.p.split(',').map(function (x) { return x.trim(); }).filter(Boolean); if (!P.length || !v.t || v.t.length > 24) throw new Error('give patterns and a text of up to 24 characters'); var r = ahoFrames(P, v.t); r.T = v.t; return r; },
    draw: function (f, c) {
      var rows = c.nodes.map(function (nd, i) {
        var cls = f.state === i ? 'hl' : '';
        return [{ cls: cls, t: i }, { cls: cls, t: nd.str === '' ? '(root)' : esc(nd.str) }, { cls: cls, t: Object.keys(nd.ch).map(function (k) { return esc(k) + '→' + nd.ch[k]; }).join(' ') }, { cls: cls, t: i === 0 ? '–' : c.nodes[nd.fail].str === '' ? 'root' : esc(c.nodes[nd.fail].str) }, { cls: cls, t: nd.out.map(esc).join(', ') }];
      });
      var T = c.T.split('');
      return '<div class="scroll">' + textRow(T, function (i) { return i === f.i ? 'cur' : ''; }, true) + '</div>' + tbl(['state', 'string', 'goto edges', 'failure link', 'output'], rows, 'mono') + (f.found.length ? '<p><b>Found so far:</b> ' + f.found.map(function (x) { return '"' + esc(x[1]) + '" at ' + x[0]; }).join('; ') + '</p>' : '');
    }
  });
}

function btHTML(x) {
  var keys = x.keys.map(function (k) { return '<span class="k">' + k + '</span>'; }).join('');
  var kids = x.ch.length ? '<div class="bt-ch">' + x.ch.map(btHTML).join('') + '</div>' : '';
  return '<div class="bt-n"><div class="bt-keys ' + (x.mark || '') + '">' + keys + '</div>' + kids + '</div>';
}
function labBTree(host) {
  mountLab(host, {
    id: 'bt', title: 'Lab 6.1 · B-tree insertion (exam rule: split as soon as a node has 2t−1 keys)',
    intro: 'A key is inserted into a leaf at its sorted place. If the leaf then has 2t−1 keys, its middle key moves up and the node is cut in two; the parent may overflow in turn. Only a root split makes the tree taller.',
    options: [{ id: 't', type: 'select', label: 't', value: '2', choices: [['2', 't = 2 (split at 3 keys)'], ['3', 't = 3 (split at 5 keys)']] }, { id: 'k', type: 'text', label: 'Keys to insert', value: '20,10,40,30,50,60,25,5,15,35', width: '22em' }, { id: 'q', type: 'text', label: 'Search key', value: '35', width: '4em' }],
    build: function (v) {
      var keys = v.k.split(',').map(function (x) { return parseInt(x, 10); }).filter(function (x) { return !isNaN(x); });
      if (!keys.length || keys.length > 25) throw new Error('1–25 integers');
      var r = btFrames(+v.t, keys); r.q = parseInt(v.q, 10); return r;
    },
    draw: function (f, c, idx) {
      var h2 = 0, x = f.tree; while (x.ch.length) { h2++; x = x.ch[0]; }
      var last = idx === c.frames.length - 1, s = '';
      if (last && !isNaN(c.q)) { var r = btSearch(c.root, c.q); s = '<p><b>Search ' + c.q + ':</b> ' + (r.found ? 'found' : 'not found') + ' after reading ' + r.nodes.length + ' node(s) = ' + (r.nodes.length - 1) + ' disk access(es) when the root stays in main memory.</p>'; }
      return '<div class="bt">' + btHTML(f.tree) + '</div><p class="small">Height (levels below the root): ' + h2 + '. Orange = overfull node about to split, blue = just changed.</p>' + s;
    }
  });
}
