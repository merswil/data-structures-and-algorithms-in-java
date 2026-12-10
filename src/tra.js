/* The "TRA library" page: what fi.uef.cs.tra is, how to install it, what each class does, runnable examples. */
var TRAEXT = [
  ['Your first graph', 'Create a DiGraph, add vertices and weighted edges, then walk through them. Notice the float weights (4f) and the two loops: the outer one over vertices, the inner one over the edges that leave a vertex.'],
  ['Colours and breadth-first search', 'Vertices carry a colour, and a graph algorithm uses it to remember what it has seen. This is breadth-first search with a LinkedQueue. Read the first output line: a new vertex is not WHITE until you paint it.'],
  ['Priority queues', 'The library has two. PriorityQueue gives the smallest element first. AssignablePriorityQueue lets you attach a priority number to each element yourself, which is what Dijkstra and Kruskal need.'],
  ['Stack and deque', 'LinkedStack is last in first out. LinkedDeque is a double-ended queue. Both are LinkedLists with the lecture names.'],
  ['Sets', 'TraSet is a sorted set that knows union, intersection and difference.']
];
function traPage() {
  var host = document.getElementById('traBox'); if (!host) return;
  var c = function (s) { return '<code>' + s + '</code>'; };
  var h = '';
  h += '<div class="trahero"><div><h3>What is the TRA library?</h3>' +
    '<p>TRA stands for <i>Tietorakenteet ja algoritmit</i>, the Finnish name of the data structures and algorithms course. The course gives you one Java library, a file called <b>tra2017.jar</b> (a <b>JAR</b> is a zipped bundle of compiled Java classes). Its package is ' + c('fi.uef.cs.tra') + ' (a <b>package</b> is a folder-like namespace for classes).</p>' +
    '<p>Why does it exist? The lectures talk about graphs, vertices, edges, queues and priority queues, and the exam asks you to write Java with them. Instead of building these from nothing every time, you import the library and use the same words as the lecture: <i>vertex</i>, <i>edge</i>, <i>neighbour</i>, <i>colour</i>.</p></div>' +
    '<div class="tralines"><div><span>1</span><b>Add the jar</b> to your project</div><div><span>2</span><b>Import</b> the package</div><div><span>3</span><b>Use</b> Graph, Vertex, Edge …</div></div></div>';

  h += '<h3>Set it up on your own computer</h3><div class="tw2">' +
    '<div class="trastep"><h4>IntelliJ IDEA</h4><ol>' +
    '<li>Create a project: <b>File → New → Project</b>, choose <b>Java</b> and a <b>JDK 8</b> (the course library was built for Java 8; newer JDKs work too).</li>' +
    '<li>Copy <b>tra2017.jar</b> into the project folder, for example into a new folder called <b>lib</b>. If your course gave you a skeleton folder such as <b>TRAII_25_skel</b>, the jar is usually inside it.</li>' +
    '<li>Open <b>File → Project Structure</b> (Ctrl + Alt + Shift + S), choose <b>Modules → Dependencies</b>, press <b>+ → JARs or directories</b>, pick tra2017.jar and press OK. Shortcut: right-click the jar in the project tree and choose <b>Add as Library</b>.</li>' +
    '<li>At the top of your class write ' + c('import fi.uef.cs.tra.*;') + '. If the word turns red, the jar is not added yet (step 3).</li>' +
    '<li>Write a ' + c('main') + ' method and press the green triangle to run it.</li></ol></div>' +
    '<div class="trastep"><h4>Command line</h4><p>Put tra2017.jar next to your file, for example <b>Main.java</b>, and run:</p>' +
    '<pre class="code">javac -cp tra2017.jar Main.java\njava  -cp .:tra2017.jar Main</pre>' +
    '<p class="small">The <b>-cp</b> option is the <i>classpath</i>: the list of places where Java looks for classes. On Windows use a semicolon instead of a colon: ' + c('.;tra2017.jar') + '.</p>' +
    '<h4>On this website</h4><p>Nothing to install. The jar is already loaded, and every example below runs in your browser. In the lab, the class must be called ' + c('Demo') + ' and you do not need to write ' + c('package') + '.</p></div></div>';

  h += '<h3>The classes, in one table</h3><div class="tw"><table class="tratable"><thead><tr><th>Class</th><th>What it is</th><th>Core methods</th><th>Used in</th></tr></thead><tbody>' +
    '<tr><td><b>DiGraph</b></td><td>Directed graph: an edge u → v goes one way only.</td><td>' + c('addVertex(label)') + ' ' + c('vertices()') + ' ' + c('vertexCount()') + '</td><td><a href="#t-f22">2.2</a> <a href="#t-f23">2.3</a> <a href="#t-f24">2.4</a></td></tr>' +
    '<tr><td><b>Graph</b></td><td>Undirected graph: an edge works in both directions.</td><td>same as DiGraph</td><td><a href="#t-f33">3.3</a> <a href="#t-f34">3.4</a> <a href="#t-f35">3.5</a></td></tr>' +
    '<tr><td><b>Vertex</b></td><td>A node. It stores a label, a colour, an index and a weight (a float).</td><td>' + c('addEdge(to)') + ' ' + c('edges()') + ' ' + c('neighbors()') + ' ' + c('isAdjacent(v)') + ' ' + c('getColor/setColor') + ' ' + c('getWeight/setWeight') + ' ' + c('getLabel') + '</td><td>all graph topics</td></tr>' +
    '<tr><td><b>Edge</b></td><td>A connection. It stores its weight, colour and label.</td><td>' + c('getEndPoint()') + ' ' + c('getStartPoint()') + ' ' + c('getWeight()') + '</td><td><a href="#t-f31">3.1</a> <a href="#t-f33">3.3</a></td></tr>' +
    '<tr><td><b>LinkedQueue</b></td><td>First in, first out.</td><td>' + c('offer') + ' ' + c('poll') + ' ' + c('peek') + ' ' + c('isEmpty') + '</td><td><a href="#t-f34">3.4</a> BFS</td></tr>' +
    '<tr><td><b>LinkedStack</b></td><td>Last in, first out.</td><td>' + c('push') + ' ' + c('pop') + ' ' + c('peek') + '</td><td>DFS by hand</td></tr>' +
    '<tr><td><b>LinkedDeque</b></td><td>Add and remove at both ends.</td><td>' + c('addFirst') + ' ' + c('addLast') + ' ' + c('removeFirst') + ' ' + c('removeLast') + '</td><td>exercises</td></tr>' +
    '<tr><td><b>PriorityQueue</b></td><td>Smallest element first.</td><td>' + c('add') + ' ' + c('poll') + ' ' + c('remove(x)') + '</td><td><a href="#t-f31">3.1</a> Dijkstra</td></tr>' +
    '<tr><td><b>AssignablePriorityQueue</b></td><td>You give each element its priority.</td><td>' + c('add(elem, priority)') + ' ' + c('poll') + ' ' + c('size') + '</td><td><a href="#t-f33">3.3</a> Kruskal</td></tr>' +
    '<tr><td><b>AdjustablePriorityQueue</b></td><td>Priorities can be improved afterwards.</td><td>' + c('offer') + ' ' + c('poll') + ' ' + c('improvePriority') + '</td><td><a href="#t-f33">3.3</a> Prim</td></tr>' +
    '<tr><td><b>TraSet</b></td><td>Sorted set with union, intersection, difference.</td><td>' + c('add') + ' ' + c('union') + ' ' + c('intersection') + ' ' + c('difference') + '</td><td>sets</td></tr>' +
    '<tr><td><b>BTree, Tree</b></td><td>Node-based tree classes.</td><td>' + c('getRoot') + ' ' + c('setRoot') + '</td><td><a href="#t-f62">6.2</a></td></tr>' +
    '</tbody></table></div>';

  h += '<h3>Colours and constants</h3><p>Vertices and edges have an integer colour. The constants live in the graph classes: ' + c('Graph.WHITE') + ' (1, not visited), ' + c('Graph.GRAY') + ' (2, found but not finished), ' + c('Graph.BLACK') + ' (0, finished), plus ' + c('RED') + ' (3), ' + c('GREEN') + ' (4) and ' + c('BLUE') + ' (5). The same constants exist in ' + c('DiGraph') + '.</p>';

  h += '<h3>Four mistakes every newcomer makes</h3><div class="pitfalls">' +
    '<div><b>1 · The weight is a float.</b><p>' + c('a.addEdge(b, 2f)') + ' sets the weight. ' + c('a.addEdge(b, 2)') + ' with an <i>int</i> sets the <i>colour</i> instead, and the program silently gives wrong answers.</p></div>' +
    '<div><b>2 · A new vertex is not WHITE.</b><p>Its colour starts as <i>NaN</i> (no value). Paint every vertex ' + c('setColor(Graph.WHITE)') + ' before you start a search.</p></div>' +
    '<div><b>3 · PriorityQueue is ambiguous.</b><p>Java has its own ' + c('java.util.PriorityQueue') + '. When you import both packages, write ' + c('fi.uef.cs.tra.PriorityQueue<Vertex>') + ' in full.</p></div>' +
    '<div><b>4 · “package does not exist”.</b><p>The jar is not on the classpath. In IntelliJ repeat step 3 of the setup; on the command line check the ' + c('-cp') + ' option.</p></div></div>';

  h += '<h3>Try it: five runnable examples</h3><p>Edit anything and press <b>Run Java</b> (or Ctrl + Enter). The output of a reference run is stored under each program.</p>';
  if (typeof TRAEX !== 'undefined') TRAEX.forEach(function (e, i) {
    h += '<div class="runbox javabox traex" data-i="' + i + '"><div class="runbar"><b class="jb">' + (i + 1) + ' · ' + esc(TRAEXT[i][0]) + '</b><span class="grow"></span><button type="button" class="primary" data-ja="run">Run Java</button><button type="button" data-ja="reset">Reset</button></div>' +
      '<p class="small">' + esc(TRAEXT[i][1]) + '</p>' +
      '<textarea class="exeditor jed" spellcheck="false" rows="' + Math.min(24, e.code.split('\n').length + 1) + '" aria-label="Example ' + (i + 1) + '">' + esc(e.code) + '</textarea><div class="runout jrun" aria-live="polite"><span class="small">Output appears here.</span></div>' +
      '<details class="jstored"><summary>Output of a reference run on a JDK</summary><pre class="code jout">' + esc(e.out) + '</pre></details></div>';
  });

  h += '<h3>Where the course uses it</h3><p>Every Java solution in the code exercises uses these classes, so after this page you can read them without surprise. Good first steps: topic <a href="#t-f22">2.2</a> (graphs), then <a href="#t-f23">2.3</a> (depth-first search) and <a href="#t-f34">3.4</a> (breadth-first search). The <a href="#code">code exercises</a> start from a ready skeleton, so you only write the body of one method.</p>';
  host.innerHTML = h;

  host.querySelectorAll('.traex').forEach(function (box) {
    var i = +box.getAttribute('data-i'), vd = TRAEX[i];
    var jed = ED.enhance(box.querySelector('.jed')), jr = box.querySelector('.jrun');
    function jrun() {
      jr.innerHTML = '<span class="small">Starting …</span>';
      runJava(jed.value, function (m) { jr.innerHTML = '<span class="small">' + esc(m) + '</span>'; }).then(function (r) {
        if (r.status === 'OK') jr.innerHTML = '<pre class="code">' + esc(r.text) + '</pre><p class="small good">Ran with exit status 0.</p>';
        else if (r.status === 'COMPILE_ERROR') jr.innerHTML = '<div class="exout bad"><b>Compile error</b><pre class="code">' + esc(r.text) + '</pre></div>';
        else if (r.status === 'RUNTIME_ERROR') jr.innerHTML = '<div class="exout bad"><b>The program stopped with an exception</b><pre class="code">' + esc(r.text) + '</pre></div>';
        else if (r.text === 'NOHOST') jr.innerHTML = '<div class="callout warn"><b class="t">Open the hosted site</b>Real Java runs on the published website. In this preview use the stored output below.</div>';
        else jr.innerHTML = '<div class="exout bad"><b>The Java runtime could not start</b><p>' + esc(r.text) + '</p></div>';
      });
    }
    jed.onkeydown = function (ev) {
      if (ev.key === 'Tab') { ev.preventDefault(); var s = jed.selectionStart; jed.value = jed.value.slice(0, s) + '    ' + jed.value.slice(jed.selectionEnd); jed.selectionStart = jed.selectionEnd = s + 4; }
      if ((ev.ctrlKey || ev.metaKey) && ev.key === 'Enter') { ev.preventDefault(); jrun(); }
    };
    box.querySelectorAll('[data-ja]').forEach(function (b) {
      b.onclick = function () { if (b.getAttribute('data-ja') === 'run') jrun(); else { jed.value = vd.code; jr.innerHTML = '<span class="small">Original program restored.</span>'; } };
    });
  });
}
