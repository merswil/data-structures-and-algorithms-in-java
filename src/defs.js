/* Definitions shown at the top of the theory of every topic (and collected in the glossary).
   Each entry: [term, definition (HTML), optional example (HTML)]. Wording follows the course handout where it defines the term. */
var DEFS = {
f11: [
['Algorithm', 'A finite sequence of well-defined steps (commands) that solves a given problem for every allowed input.'],
['Input size (n)', 'The quantity the work depends on: the number of elements in a list, the number of characters in a string, or V and E (vertices and edges) for a graph.'],
['Basic step', 'One elementary operation that takes constant time: a comparison, an assignment, an arithmetic operation, one array access. A step is a step, however the algorithm is written down.'],
['Time complexity T(n)', 'The number of basic steps an algorithm performs, as a function of the input size n. We count steps, not seconds, because seconds depend on the machine.'],
['Space complexity', 'The amount of extra memory the algorithm needs, as a function of n, counted in the same way.'],
['Growth rate', 'How fast T(n) increases when n increases. For large n the growth rate decides which algorithm is faster, so it is the only part of T(n) we keep.'],
['O(f(n)) – big-O', 'T(n) = O(f(n)) if there are positive constants c and n₀ such that T(n) ≤ c · f(n) for all n ≥ n₀. An <b>upper bound</b>: T grows no faster than f.', '5n + 2 = O(n): choose c = 7, n₀ = 1, then 5n + 2 ≤ 7n.'],
['Ω(g(n)) – big-omega', 'T(n) = Ω(g(n)) if there are positive constants c and n₀ such that T(n) ≥ c · g(n) for all n ≥ n₀. A <b>lower bound</b>: T grows at least as fast as g.'],
['Θ(h(n)) – theta', 'T(n) = Θ(h(n)) if T(n) = O(h(n)) and T(n) = Ω(h(n)). A <b>tight bound</b>: T grows exactly like h, up to constant factors.'],
['o(p(n)) – little-o', 'T(n) = o(p(n)) if T(n) = O(p(n)) but T(n) ≠ Θ(p(n)). T grows <b>strictly slower</b> than p. Equivalent: T(n)/p(n) → 0.', 'n = o(n²), but n² ≠ o(n²).'],
['ω(p(n)) – little-omega', 'T(n) = ω(p(n)) if T(n) = Ω(p(n)) but T(n) ≠ Θ(p(n)). T grows <b>strictly faster</b> than p.'],
['Complexity class', 'The set of functions with the same growth rate, written by its simplest member: Θ(1), Θ(log n), Θ(n), Θ(n²), … Two functions that differ only by a constant factor are in the same class.']
],
f12: [
['Constant, Θ(1)', 'The time does not depend on n.', 'Reading array[i], push on a stack.'],
['Logarithmic, Θ(log n)', 'The time grows by one constant step each time n doubles (the problem is halved every round).', 'Binary search.'],
['Linear, Θ(n)', 'The time is proportional to n.', 'One loop over the data.'],
['Linearithmic, Θ(n log n)', 'n times log n: a linear amount of work on each of about log n levels.', 'Merge sort.'],
['Quadratic, Θ(n²)', 'Time proportional to n²; doubling n makes it four times slower.', 'Two nested loops over the data.'],
['Polynomial', 'Θ(nᵏ) for a constant k. Every polynomial is eventually beaten by any exponential.'],
['Exponential, Θ(2ⁿ)', 'The time doubles each time n grows by one. Hopeless for large n.', 'Trying every subset of n items.'],
['Factorial, Θ(n!)', 'n · (n − 1) · … · 1, the number of orderings of n items; grows faster than 2ⁿ.'],
['Logarithm', 'log₂ n is the number of times n can be halved until 1 is reached. Its base does not matter inside O, because log_a n = c · log_b n for a constant c.'],
['Geometric series', 'A sum in which every term is a fixed multiple of the one before. For ratio 2: 1 + 2 + 4 + … + n = 2n − 1 = Θ(n); the last term dominates.'],
['Arithmetic series', 'A sum with a fixed difference between terms: 1 + 2 + … + n = n(n + 1)/2 = Θ(n²).']
],
f13: [
['Iteration count', 'The number of times the body of a loop (or the innermost statement of a loop nest) runs. The running time is proportional to it.'],
['Sequential composition', 'Statements one after another: their times <b>add</b>, so the larger term wins: Θ(n) + Θ(n²) = Θ(n²).'],
['Nested loops', 'A loop inside a loop. If the inner length does not depend on the outer variable the counts <b>multiply</b>. If it depends on it, add up the inner lengths for every value of the outer variable.'],
['Loop invariant of a doubling loop', 'When a variable is doubled (or halved) every round, the loop runs about log₂ n times.', 'for (i = 1; i &lt;= n; i *= 2) runs ⌊log₂ n⌋ + 1 times.'],
['Dot picture', 'Draw one dot per execution of the inner statement in a grid (outer variable down, inner variable across). The shape of the dots shows the sum: a rectangle (n · n), a triangle (n²/2) or rows that halve (2n).']
],
f14: [
['Doubling experiment', 'Run the program for n and for 2n and compare the times. The ratio tells the class: about 2 for linear, about 2.1 for n log n, 4 for quadratic, 8 for cubic.'],
['Time ratio', 'T(2n) / T(n). For T(n) = c · nᵏ the ratio is 2ᵏ and the unknown constant c cancels.'],
['Extrapolation', 'Predicting the time for a new size from a measured one by assuming the class: T(new) = T(old) · f(new) / f(old).', 'Θ(n²), 4 s at n = 10 000: n = 100 000 gives 4 · 10² = 400 s.']
],
f15: [
['Worst case', 'The largest running time over all inputs of size n. The usual guarantee.', 'Linear search: the key is last or missing, n comparisons.'],
['Best case', 'The smallest running time over all inputs of size n.', 'Linear search: the key is first, 1 comparison.'],
['Average case', 'The expected running time when the inputs of size n follow a stated distribution.', 'Linear search, key present at a uniform random place: (n + 1)/2 comparisons.'],
['Expected time (randomised)', 'For a randomised algorithm (for example quicksort with a random pivot) the expectation is over the algorithm’s own random choices, so it holds for <b>every</b> input.'],
['Amortised cost', 'The average cost per operation over a long sequence of operations, even if single operations are sometimes expensive.']
],
f21: [
['Recursion', 'A method that solves a problem by calling itself on smaller instances, until a base case is reached.'],
['Base case', 'The input small enough to be answered directly, without further calls. Without it the recursion never stops.'],
['Recurrence relation', 'An equation that gives T(n) in terms of T of smaller arguments plus the extra work.', 'T(n) = 2T(n/2) + n  (merge sort).'],
['Recursion tree', 'A tree with one node per call, each node labelled with the work done in that call excluding its recursive calls. The total time is the sum over all nodes.'],
['Level sum', 'The total work of all nodes on one level of the recursion tree. Add the level sums to get T(n).'],
['Divide and conquer', 'Split the problem into independent smaller instances, solve each recursively, combine the answers.', 'Merge sort, binary search, quicksort.'],
['Dynamic programming', 'Like divide and conquer, but the sub-problems <b>overlap</b>, so each is solved once and stored in a table (or memoised) instead of being recomputed.', 'Fibonacci, edit distance, Floyd–Warshall.'],
['Memoisation', 'Storing the result of each recursive call so that a repeated call is answered from the table.'],
['Master theorem', 'A ready formula for T(n) = a · T(n/b) + f(n). Not needed in this course: the recursion tree gives the same answer.']
],
f22: [
['Graph G = (V, E)', 'A pair of a finite set V of <b>vertices</b> (nodes) and a finite set E of <b>edges</b> (connections between two vertices). If V is empty then E is empty too.'],
['Directed graph (DiGraph)', 'A graph whose edges have a direction: an edge (u, v) goes from u to v, and (u, v) ≠ (v, u).'],
['Undirected graph', 'A graph whose edges have no direction: (u, v) = (v, u), the edge can be walked both ways. Usually no loops and at most one edge between two vertices.'],
['Start vertex / end vertex', 'For a directed edge u → v: u is the start (tail, lähtösolmu), v the end (head, maalisolmu).'],
['Neighbour', 'v is a neighbour of u if there is an edge u → v. Not vice versa unless v → u also exists.'],
['Loop', 'An edge from a vertex to itself, (u, u).'],
['Parallel edges / multigraph', 'Several edges between the same two vertices; a graph that allows them is a multigraph.'],
['Path', 'A list of vertices (v₁, v₂, …, vₙ) where (vᵢ, vᵢ₊₁) is an edge for every i. Its <b>length</b> is n − 1, the number of edges (in a weighted graph: the sum of the weights).'],
['Simple path', 'A path in which no vertex appears twice (except that the first may equal the last).'],
['Cycle (kehä)', 'A simple path whose first and last vertex are the same. A graph without cycles is <b>acyclic</b>.'],
['Weighted graph', 'A graph in which every edge has a number (weight, cost, capacity) attached.'],
['Degree', 'Undirected: the number of edges at a vertex. Directed: <b>out-degree</b> = edges leaving it, <b>in-degree</b> = edges entering it.'],
['Adjacency list', 'For each vertex a list of its neighbours. Memory Θ(V + E). The usual representation, and the one the TRA library uses.'],
['Adjacency matrix', 'A V × V table where cell [u][v] says whether the edge u → v exists (or holds its weight). Memory Θ(V²); an edge test is O(1).'],
['Sparse / dense graph', 'Sparse: E is about V (use lists). Dense: E is about V² (a matrix is fine).'],
['TRA library', 'The course library fi.uef.cs.tra: DiGraph, Graph, Vertex, Edge and LinkedQueue. A vertex has a colour, a label and an index; getIndex() gives its number.']
],
f23: [
['Depth-first search (DFS)', 'Visit a vertex, then go as deep as possible along one edge before backing up to try the next. Implemented with recursion (the call stack is the stack).'],
['Vertex colours', 'WHITE = not visited yet. GRAY = visited, still being processed (on the recursion stack). BLACK = finished (all neighbours processed).'],
['Tree edge', 'An edge to a WHITE vertex when it is examined: the DFS follows it.'],
['Back edge', 'An edge to a GRAY vertex: it leads back up to an ancestor still on the stack. <b>A directed graph has a cycle exactly when DFS finds a back edge.</b>'],
['Forward edge', 'A non-tree edge from a vertex to a BLACK descendant of it.'],
['Cross edge', 'A non-tree edge between vertices in different branches of the DFS (to a BLACK vertex that is not a descendant).'],
['Pre-order / post-order', 'Pre-order: vertices listed when first visited (turned GRAY). Post-order: listed when finished (turned BLACK).'],
['DAG', 'Directed acyclic graph: a directed graph with no cycles.'],
['Topological order', 'An ordering of the vertices of a DAG such that for every edge u → v, u comes before v. It exists only for a DAG; reversed DFS post-order gives one.'],
['Partial order', 'A relation that is reflexive, antisymmetric and transitive. The edges of a DAG describe a partial order, a topological order extends it to a total order.'],
['Connected component (undirected)', 'A maximal set of vertices in which every vertex can reach every other. One DFS from an unvisited vertex marks exactly one component.'],
['Reachable', 'v is reachable from u if there is a path from u to v.'],
['Free tree', 'A connected undirected graph with no cycle. It has exactly V − 1 edges.'],
['Rooted tree', 'A tree with a unique root; a DFS from the root classifies all edges as tree edges.']
],
f24: [
['Strongly connected graph', 'A directed graph with a path from every vertex to every other vertex.'],
['Strongly connected component (SCC)', 'A maximal set of vertices in which there is a path from every vertex to every other. Every vertex is in exactly one SCC, so the SCCs partition the graph.'],
['Semiconnected graph', 'A directed graph in which, for any two vertices, there is a path from one to the other (in at least one direction).'],
['Weakly connected graph', 'A directed graph that would be connected if every directed edge were replaced by an undirected one.'],
['Reversed (transpose) graph Gᵀ', 'The same vertices with every edge turned around: u → v becomes v → u. Has the same SCCs as G.'],
['Finishing time', 'The moment a vertex turns BLACK in DFS. The vertex that finishes last belongs to a source component of the component graph.'],
['Component graph', 'The graph whose vertices are the SCCs of G and whose edges are the edges between different SCCs. It is always a DAG.'],
['Kosaraju’s algorithm', 'DFS on G recording the finishing order; then DFS on the reversed graph, starting the trees in decreasing finishing order. Each tree of the second pass is one SCC. Time O(V + E).']
],
f31: [
['Weighted path length', 'The sum of the weights of the edges on the path (not the number of edges).'],
['Shortest path', 'A path from s to t of smallest weighted length. In a graph without negative cycles a shortest path is simple.'],
['Single-source shortest paths', 'The shortest paths from one source vertex s to every other vertex.'],
['Distance d(s, v)', 'The length of a shortest path from s to v; ∞ if v is not reachable.'],
['Relaxation', 'Testing whether the path to v through u is shorter than the best known one: if d[u] + w(u, v) &lt; d[v], set d[v] = d[u] + w(u, v).'],
['Settled (final) vertex', 'A vertex whose distance is known to be final. Dijkstra settles the unsettled vertex with the smallest distance, one per round.'],
['Dijkstra’s algorithm', 'Repeatedly settle the closest unsettled vertex and relax its outgoing edges. Correct only for <b>non-negative</b> weights. O(V² + E) with a plain scan, O((V + E) log V) with a priority queue.'],
['Negative edge / negative cycle', 'An edge of negative weight. A negative cycle is a cycle whose weights sum to less than 0: walking around it makes the path ever shorter, so no shortest path exists.'],
['Bellman–Ford', 'Relax every edge V − 1 times; a further round that still improves something reveals a negative cycle. O(V · E); allows negative edges.'],
['Priority queue', 'A collection from which the element with the smallest key is removed first.'],
['Predecessor', 'The vertex before v on the shortest path found; following predecessors back from t rebuilds the path.']
],
f32: [
['All-pairs shortest paths', 'The shortest distance between every pair of vertices.'],
['Intermediate vertex', 'A vertex on a path other than its first and last vertex.'],
['Floyd–Warshall recurrence', 'D⁽ᵏ⁾[i][j] = min( D⁽ᵏ⁻¹⁾[i][j], D⁽ᵏ⁻¹⁾[i][k] + D⁽ᵏ⁻¹⁾[k][j] ): the best path from i to j that may use only vertices 0 … k as intermediates either avoids k or goes through k once.'],
['Distance matrix D', 'A V × V table with D[i][j] = best known distance from i to j (0 on the diagonal, ∞ where there is no edge yet).'],
['Transitive closure', 'The graph (or matrix) in which there is an edge u → v exactly when v is reachable from u in the original. Warshall’s algorithm computes it with the same triple loop using OR and AND instead of min and +.'],
['Time of Floyd–Warshall', 'Three nested loops over V: Θ(V³) time, Θ(V²) memory.']
],
f33: [
['Subgraph', 'A graph whose vertices and edges are taken from another graph.'],
['Connected graph', 'An undirected graph with a path between any two vertices.'],
['Tree (free tree)', 'A connected undirected graph with no cycle; with V vertices it has V − 1 edges, and adding any edge creates exactly one cycle.'],
['Spanning tree', 'A subgraph that contains all vertices of a connected graph and is a tree.'],
['Minimum spanning tree (MST)', 'A spanning tree of a weighted connected graph with the smallest possible total weight.'],
['Cut', 'A division of the vertices into two non-empty sets S and V \\ S. An edge <b>crosses</b> the cut if its ends are in different sets.'],
['Cut property', 'The lightest edge crossing any cut belongs to some minimum spanning tree. Both Prim and Kruskal are applications of this.'],
['Kruskal’s algorithm', 'Sort the edges by weight; take an edge if it connects two different components (test with union–find); stop at V − 1 edges. O(E log E).'],
['Prim’s algorithm', 'Grow one tree from a start vertex: always add the lightest edge from the tree to a vertex outside it. O(V²) with arrays, O(E log V) with a priority queue.'],
['Union–find (disjoint sets)', 'A structure for a partition of elements into sets, with <b>find(x)</b> (which set is x in) and <b>union(a, b)</b> (merge two sets). With path compression the operations are almost constant time.'],
['Greedy algorithm', 'Builds the answer by always taking the locally best choice; correct when a property such as the cut property guarantees the choice is safe.']
],
f34: [
['Breadth-first search (BFS)', 'Visit the start vertex, then all its neighbours, then their neighbours, level by level. Uses a <b>queue</b>. O(V + E).'],
['Queue (FIFO)', 'First in, first out: elements leave in the order they entered. In the course: LinkedQueue with add and remove.'],
['Level / distance in BFS', 'The number of edges on the shortest path from the start; the BFS layers are the sets of vertices with equal distance.'],
['Unweighted shortest path', 'In a graph where every edge counts 1, BFS finds the shortest paths from the start vertex.'],
['Bipartite graph', 'A graph whose vertices can be split into two groups V₁ and V₂ so that every edge goes between the groups (no edge inside a group). Equivalently: the graph has no odd cycle.'],
['Two-colouring', 'Giving every vertex one of two colours so that the ends of every edge differ. BFS colours each new neighbour with the opposite colour; meeting an already coloured neighbour of the same colour proves the graph is not bipartite.'],
['Colour when queued', 'Colour a vertex at the moment it is added to the queue, so that it cannot be added twice.']
],
f35: [
['Articulation point (cut vertex)', 'A vertex whose removal (together with its edges) splits the graph or component into two or more components.'],
['Bridge', 'An edge whose removal splits the graph or component into two or more components.'],
['2-connected graph', 'A connected graph with no articulation point. Between any two vertices there are at least two paths that share no vertex (except the ends); any one vertex or edge can be removed without disconnecting it. k-connected: at least k such paths.'],
['DFS tree', 'The tree edges followed by a DFS. In an undirected graph every other edge is a back edge between a vertex and one of its ancestors.'],
['num[v]', 'The order in which the DFS first reaches v (discovery number).'],
['low[v]', 'The smallest num that can be reached from the subtree of v by going down tree edges and then using at most one back edge.'],
['Articulation test', 'A non-root vertex u is an articulation point if it has a child w with <b>low[w] ≥ num[u]</b>. The root is one exactly when it has <b>at least two children</b>.'],
['Bridge test', 'The tree edge u–w is a bridge if low[w] &gt; num[u].'],
['Connectivity', 'The smallest number of vertices (or edges) whose removal disconnects the graph.']
],
f41: [
['Matching', 'A set of edges such that no two share a vertex. Each vertex is matched at most once.'],
['Matched / free vertex', 'A vertex that is / is not an end of an edge of the matching.'],
['Maximum matching', 'A matching with the largest possible number of edges.'],
['Perfect matching', 'A matching in which every vertex is matched.'],
['Alternating path', 'A path whose edges alternate between non-matching and matching edges.'],
['Augmenting path', 'An alternating path that starts and ends at <b>free</b> vertices. Flipping it (matching edges become non-matching and vice versa) makes the matching one edge larger.'],
['Berge’s theorem', 'A matching is maximum exactly when there is no augmenting path. So the algorithm repeats “find an augmenting path, flip it” until none is left.'],
['Hall’s condition', 'A bipartite graph has a matching that covers all of the left side exactly when every set S of left vertices has at least |S| neighbours.'],
['Matching as flow', 'Add a source to all left vertices and a sink after all right vertices, give every edge capacity 1; the maximum flow equals the size of the maximum matching.']
],
f42: [
['Flow network', 'A directed graph with a source s, a sink t and a capacity c(u, v) ≥ 0 on every edge.'],
['Capacity', 'The largest amount of flow an edge can carry.'],
['Flow', 'An assignment f(u, v) to the edges with 0 ≤ f ≤ capacity (<b>capacity constraint</b>) and, at every vertex except s and t, flow in = flow out (<b>conservation</b>).'],
['Value of a flow', 'The total flow leaving the source (equal to the total flow entering the sink).'],
['Maximum flow', 'A flow of the largest possible value.'],
['Residual capacity', 'How much more can still be sent along an edge: c(u, v) − f(u, v). The reverse edge has residual capacity f(u, v), which is the flow that may be cancelled.'],
['Residual graph', 'The graph of all edges with positive residual capacity (forward and backward).'],
['Augmenting path', 'A path from s to t in the residual graph. Its <b>bottleneck</b> is the smallest residual capacity on it; pushing that amount increases the flow.'],
['Ford–Fulkerson / Edmonds–Karp', 'Repeat: find an augmenting path, push its bottleneck. Edmonds–Karp finds the path with BFS (fewest edges), which gives O(V · E²) time whatever the capacities.'],
['s–t cut', 'A split of the vertices into S (containing s) and T (containing t). Its capacity is the sum of the capacities of the edges from S to T.'],
['Max-flow min-cut theorem', 'The value of a maximum flow equals the capacity of a minimum s–t cut. The minimum cut is the set of edges from the vertices reachable from s in the final residual graph to the others.'],
['Edge-disjoint paths', 'Paths from s to t with no edge in common. Their maximum number equals the maximum flow when every edge has capacity 1.']
],
f43: [
['Brute force', 'Try every possible solution and keep the best. Always correct, often exponential.'],
['Greedy', 'Build the solution by repeatedly taking the locally best choice and never revisiting it. Fast, but correct only for problems with the right structure.'],
['Divide and conquer', 'Split into independent sub-problems, solve recursively, combine.'],
['Dynamic programming', 'Solve overlapping sub-problems once, store the results in a table, build larger answers from smaller ones.'],
['Optimal substructure', 'An optimal solution contains optimal solutions of its sub-problems. Needed for dynamic programming and greedy.'],
['Overlapping sub-problems', 'The same sub-problem is needed again and again (like fib(n − 2) in naive Fibonacci), so storing results saves work.'],
['Backtracking', 'Build a solution step by step; when a partial solution cannot succeed, undo the last step and try another.'],
['Decision tree', 'A tree showing the choices of an algorithm: one run is a path from the root to a leaf. A binary tree with L leaves has height at least log₂ L, which gives lower bounds.'],
['Lower bound for comparison sorting', 'A decision tree for sorting n items needs n! leaves, so its height is at least log₂(n!) = Ω(n log n): no comparison sort is faster.'],
['Abstract data type (ADT)', 'A set of values and operations described without saying how they are stored.', 'Set, Stack, Queue.'],
['Data structure', 'A collection of interconnected variables that implements an ADT.']
],
f51: [
['String', 'A finite sequence of characters from an alphabet. Positions are counted from 0: s[0 … n − 1].'],
['Substring', 'A block of consecutive characters s[i … j].'],
['Prefix / suffix', 'A prefix starts at position 0 (s[0 … i]); a suffix ends at the last position (s[i … n − 1]).'],
['Pattern and text', 'Exact search looks for all occurrences of a pattern P (length m) in a text T (length n).'],
['Naive search', 'Try every start position and compare character by character: O(n · m) in the worst case.'],
['Border', 'A string that is both a proper prefix and a proper suffix of another. “abab” has the border “ab”.', '“aabaa” has the borders “aa” and “a”.'],
['Prefix function f', 'f[i] = the length of the longest proper border of P[0 … i]. Computed in O(m).'],
['KMP (Knuth–Morris–Pratt)', 'After a mismatch, fall back to the next shorter border (k = f[k − 1]) instead of restarting, so the text pointer never moves back. O(n + m) in total.'],
['Period of a string', 'The smallest p such that s[i] = s[i + p] for all valid i. It equals length − (longest border) = n − f[n − 1].']
],
f52: [
['Suffix', 'The part of the text from position i to the end.'],
['Suffix array', 'The starting positions of all suffixes of the text, listed in the alphabetical order of the suffixes.', 'banana → [5, 3, 1, 0, 4, 2]'],
['LCP array', 'lcp[k] = the length of the longest common prefix of the suffixes at positions k − 1 and k of the suffix array.'],
['Search with a suffix array', 'All suffixes that start with the pattern lie next to each other, so two binary searches find them in O(m log n).'],
['Trie', 'A tree with one edge per character: every path from the root spells a prefix of a stored string. A string is found in time proportional to its length.'],
['Suffix tree', 'A compressed trie of all suffixes of the text (paths without branching are merged into one edge). Gives pattern search in O(m) after preprocessing.'],
['Compressed trie', 'A trie in which every chain of nodes with one child is replaced by a single edge labelled with a substring.'],
['Terminator symbol', 'A special character (such as $) added to the end of the text so that no suffix is a prefix of another.']
],
f53: [
['Edit operations', 'Insert a character, delete a character, replace a character. Each costs 1 (a replacement of equal characters costs 0).'],
['Edit distance (Levenshtein)', 'The smallest number of edit operations that turns one string into the other.', 'kitten → sitting: 3.'],
['Edit distance table', 'd[i][j] = edit distance between the first i characters of a and the first j characters of b. d[i][0] = i, d[0][j] = j.'],
['Recurrence', 'd[i][j] = min( d[i − 1][j] + 1 (delete), d[i][j − 1] + 1 (insert), d[i − 1][j − 1] + (0 if a[i] = b[j], else 1) (match/replace) ). Time and memory O(n · m).'],
['Alignment', 'A way of placing the two strings against each other with gaps; the cheapest alignment is read from the table by walking back from d[n][m].'],
['Longest common subsequence (LCS)', 'The longest sequence of characters that appears in both strings in the same order (not necessarily next to each other). Same table idea, O(n · m).'],
['Subsequence', 'A sequence obtained by deleting zero or more characters without changing the order of the rest. A substring is the special case without gaps.']
],
f54: [
['Multiple-pattern search', 'Find all occurrences of every pattern of a set of k patterns in one text.'],
['Keyword trie', 'A trie of all the patterns; a node ends a pattern when it is marked as an output.'],
['Failure link', 'A pointer from the node for string x to the node for the longest proper suffix of x that is also a prefix of some pattern. Plays the role of the border in KMP.'],
['Output link / dictionary link', 'A pointer to the nearest node on the failure chain that ends a pattern, so all patterns ending at the current position are reported.'],
['Aho–Corasick', 'Build the trie and the failure links, then scan the text once, following trie edges or failure links. Time O(n + total pattern length + number of matches).']
],
f61: [
['Internal memory (RAM)', 'Fast memory with random access: any cell takes about the same (very short) time.'],
['External memory (disk)', 'Large and slow memory. Reading a block costs a <b>seek</b> (moving the head and waiting for the rotation, 5–15 ms in total) plus a short transfer per block; sequential blocks are far cheaper than scattered ones. In the exercises: one seek = 9000 units, one block transfer = 40 units.'],
['Block (page)', 'The unit read or written in one disk operation. We count disk accesses, not CPU steps.'],
['Seek time', 'The time to position the disk head; dominates the cost of random reads. Rule of thumb for a rotating disk: one seek costs as much as transferring about 1 MB.'],
['Sequential access', 'Reading consecutive blocks after one seek: cheap per block.'],
['Random access (on disk)', 'Every block needs its own seek: expensive.'],
['External merge sort', 'Pass 0 sorts runs that fit in memory; every later pass merges M − 1 runs at once. Number of passes ≈ log_(M−1)(N / M); every pass reads and writes all N blocks.'],
['Run', 'A sorted sequence of blocks produced during external sorting.']
],
f62: [
['B-tree of minimum branching degree t', 'A search tree in which a node with x keys has x + 1 children. Every branching node has t … 2t children (t − 1 … 2t − 1 keys), a leaf has t − 1 … 2t − 1 keys; only the root may have fewer. <b>All leaves are at the same depth.</b>'],
['Key', 'A value stored in a node. The keys of a node separate the key ranges of its children (like a binary search tree).'],
['Too full node', 'In the course a node with 2t − 1 keys is “too large” and is split (the exam tasks use this rule, so a stored node ends with at most 2t − 2 keys).'],
['Split', 'A full node is cut at its middle key: the middle key moves up to the parent, the left and right halves become two nodes. If the root splits, the tree gets one level taller.'],
['Height h', 'The number of levels (the length of the path from the root to a leaf, counted in nodes). All leaves are at the same depth, so the tree grows only at the top.'],
['Why B-trees', 'One node is one disk block, so a search reads only h blocks. With branching factor around 2t the height is O(log_t n): very few disk reads even for huge data.'],
['Search, insert, delete', 'All take O(log n) node accesses; the work inside one node is small compared with the disk read.'],
['Maximum number of keys', 'A tree of height h whose nodes have at most 2t children holds at most (2t)ʰ − 1 keys.']
]
};

/* Key facts, rules and formulas per topic: what the exam relies on once the definitions are known */
var FACTS = {
f11: ['<b>Dropping rules.</b> Drop constant factors and lower-order terms: 5n² + 10n + 7 = Θ(n²).', '<b>Sum and product.</b> O(f) + O(g) = O(max(f, g)); O(f) · O(g) = O(f · g). Nested program segments multiply, sequential ones add.', '<b>Symmetry.</b> f = Θ(g) ⇔ g = Θ(f). But O and Ω are one-sided: n = O(n²) is true, n² = O(n) is false.', '<b>Proving f = O(g).</b> Give concrete c and n₀ and check the inequality. <b>Disproving</b> it: assume c and n₀ exist and derive a contradiction for large n (proof by antithesis).', '<b>Logarithm bases do not matter</b> (log₂ n = Θ(log₁₀ n)), <b>exponent bases do</b> (2ⁿ ≠ Θ(3ⁿ)).'],
f12: ['<b>Order, slowest to fastest:</b> 1 &lt; log n &lt; √n &lt; n &lt; n log n &lt; n² &lt; n³ &lt; 2ⁿ &lt; n!', '<b>Any positive power of n beats any power of log n</b>, and any exponential beats any polynomial.', '<b>Useful sums:</b> 1 + 2 + … + n = n(n + 1)/2; 1 + 2 + 4 + … + 2ᵏ = 2ᵏ⁺¹ − 1; n + n/2 + n/4 + … ≈ 2n.', '<b>log(n²) = 2 log n</b>, so Θ(log n); but (log n)² is a different, larger class.'],
f13: ['<b>Rectangle:</b> i = 1…n, j = 1…n gives n² iterations.', '<b>Triangle:</b> i = 1…n, j = 1…i gives n(n + 1)/2 = Θ(n²).', '<b>Doubling outer, linear inner:</b> i = 1, 2, 4, …, n with inner j = 1…n gives n · (⌊log₂ n⌋ + 1) = Θ(n log n); with inner j = 1…i it gives 2n − 1 = Θ(n).', '<b>Halving:</b> a loop that halves n each round runs ⌊log₂ n⌋ + 1 times.', 'For the exact count at a given n (for example n = 16), substitute and add the rows; do not only name the class.'],
f14: ['<b>Ratio for T(n) = c · nᵏ:</b> T(2n)/T(n) = 2ᵏ. Ratio 2 → linear, 4 → quadratic, 8 → cubic, 16 → n⁴.', '<b>Extrapolation:</b> T(new) = T(old) · f(new)/f(old).', 'For n log n the ratio is slightly above 2 (about 2.1 for n around 10⁶), so it is easy to mistake for linear.', 'An exponential Θ(2ⁿ) gives a ratio that itself grows: adding 1 to n doubles the time.'],
f15: ['<b>Linear search:</b> best 1, worst n, average (n + 1)/2 comparisons when the key is present.', '<b>Binary search:</b> worst case ⌊log₂ n⌋ + 1 comparisons.', '<b>Always say which case</b> a Θ statement is about: “insertion sort is Θ(n²)” is wrong unless it says worst case; its best case is Θ(n).', 'Big-O hides constants: for small n a “worse” class can be faster in practice.'],
f21: ['<b>Level sums decide the answer:</b> equal sums on each of log n levels → Θ(n log n) (merge sort); sums growing downward → the leaves dominate; sums shrinking downward → the root dominates.', '<b>T(n) = T(n − 1) + O(1)</b> → Θ(n); <b>T(n) = T(n − 1) + n</b> → Θ(n²); <b>T(n) = 2T(n − 1) + 1</b> → Θ(2ⁿ).', '<b>T(n) = T(n/2) + O(1)</b> → Θ(log n); <b>T(n) = T(n/2) + n</b> → Θ(n).', '<b>Naive Fibonacci</b> makes Θ(φⁿ) ≈ Θ(1.618ⁿ) calls because the two calls overlap; memoisation brings it to Θ(n).', 'The recursion depth is the height of the tree; deep recursion can overflow the stack.'],
f22: ['<b>Sum of degrees:</b> in an undirected graph the degrees add up to 2E; in a directed graph the in-degrees and the out-degrees each add up to E.', '<b>Memory:</b> list Θ(V + E), matrix Θ(V²). <b>Edge test:</b> list O(degree), matrix O(1). <b>All neighbours of u:</b> list O(degree), matrix O(V).', '<b>Edge counts:</b> a simple directed graph has at most V(V − 1) edges, a simple undirected one at most V(V − 1)/2.', '<b>Choose lists</b> for sparse graphs and for traversals (DFS, BFS cost O(V + E) with lists but O(V²) with a matrix).', 'In the TRA library a new vertex has an undefined colour: set every colour before a search.'],
f23: ['<b>Time:</b> DFS is O(V + E) with adjacency lists (every vertex is coloured once, every edge looked at once).', '<b>Cycle test (directed):</b> a cycle exists exactly when DFS meets a GRAY vertex (back edge). In an undirected graph a neighbour that is not the parent and is already visited means a cycle.', '<b>Topological order:</b> output vertices in <b>reverse finishing order</b>; it exists exactly for DAGs.', '<b>Components:</b> start a new DFS from every WHITE vertex; the number of starts is the number of components.', '<b>A tree</b> (undirected) = connected + exactly V − 1 edges (either condition plus acyclicity also works).', '<b>Colour at the moment of entering</b> the vertex, so a cycle cannot bring the search back into it.'],
f24: ['<b>Kosaraju steps:</b> (1) DFS on G, record the finishing order; (2) build the reversed graph; (3) DFS on it, starting new trees in <b>decreasing</b> finishing order; every tree is one SCC.', '<b>Time:</b> O(V + E): two DFS passes and one graph reversal.', '<b>Quick test “strongly connected?”</b> One DFS from any vertex must reach all V vertices, and one DFS from the same vertex in the reversed graph must also reach all V.', 'The component graph of the SCCs is a DAG, so the SCCs can be put in a topological order.', 'A graph is strongly connected exactly when it has one SCC.'],
f31: ['<b>Dijkstra needs non-negative weights.</b> With a negative edge a settled distance can still become smaller, so the algorithm is wrong.', '<b>Costs:</b> Dijkstra O(V² + E) with a scan, O((V + E) log V) with a priority queue; Bellman–Ford O(V · E); BFS for unweighted graphs O(V + E).', '<b>Bellman–Ford:</b> after V − 1 rounds all shortest paths are final (a shortest path has at most V − 1 edges); a V-th round that improves something proves a negative cycle.', '<b>Triangle inequality:</b> after the algorithm d[v] ≤ d[u] + w(u, v) for every edge.', 'To print the path, keep a predecessor for every vertex and follow it backwards from the target.'],
f32: ['<b>Floyd–Warshall:</b> three nested loops with k outermost; Θ(V³) time, Θ(V²) memory; handles negative edges but not negative cycles (D[i][i] &lt; 0 reveals one).', '<b>Compare:</b> running Dijkstra from every vertex costs V · O(V² + E); for dense graphs Floyd–Warshall is simpler and just as good.', '<b>Warshall (closure):</b> the same loops with R[i][j] = R[i][j] OR (R[i][k] AND R[k][j]).', '<b>k must be the outer loop</b>: it is the set of allowed intermediate vertices that grows.', 'If D[i][k] or D[k][j] is ∞, do not add (avoid overflow).'],
f33: ['<b>A spanning tree has exactly V − 1 edges.</b> If a connected graph has V − 1 edges it is a tree.', '<b>Cut property:</b> the lightest edge across any cut is in some MST. <b>Cycle property:</b> the heaviest edge of any cycle (if unique) is in no MST.', '<b>Costs:</b> Kruskal O(E log E) (the sort dominates); Prim O(V²) with arrays, O(E log V) with a priority queue. For dense graphs Prim’s array version is better, for sparse ones Kruskal.', '<b>MST is unique</b> when all edge weights are different; the total weight is the same for every MST.', '<b>Kruskal test:</b> the edge (u, v) is taken exactly when find(u) ≠ find(v).'],
f34: ['<b>Time:</b> BFS is O(V + E) with lists.', '<b>BFS finds shortest paths by number of edges</b> from the start; vertices leave the queue in order of non-decreasing distance.', '<b>Bipartite test:</b> a graph is bipartite exactly when it has no odd cycle. BFS two-colouring: if an edge joins two vertices of the same colour, the graph is not bipartite. Run it from every unvisited vertex (the graph may be in pieces).', '<b>Create the queue once</b>, outside the loop over start vertices: it is empty again after each search.', 'DFS uses a stack (recursion), BFS a queue; both visit every vertex and edge once.'],
f35: ['<b>Time:</b> one DFS, O(V + E).', '<b>Root rule:</b> the DFS root is an articulation point exactly when it has at least two children in the DFS tree.', '<b>Non-root rule:</b> u is an articulation point exactly when some child w has low[w] ≥ num[u].', '<b>low[v] = min</b> of num[v], num of every back-edge target from v, and low of every child.', '<b>An edge is a bridge</b> if low[w] &gt; num[u] (strict); a vertex is an articulation point if low[w] ≥ num[u].', '<b>2-connected</b> = connected with no articulation point (and at least 3 vertices).'],
f41: ['<b>A matching in a bipartite graph can have at most min(|L|, |R|) edges.</b> It is perfect when it matches every vertex.', '<b>Augmenting path algorithm:</b> for every free left vertex, search (DFS or BFS) for an augmenting path; flip it. Each success adds one edge. Time O(V · E).', '<b>Berge:</b> a matching is maximum exactly when no augmenting path exists.', '<b>As flow:</b> source → left (capacity 1), left → right (capacity 1), right → sink (capacity 1); max flow = max matching, and the integer flow is a matching.', '<b>Hall:</b> a matching covering all of L exists exactly when every set S ⊆ L has |N(S)| ≥ |S|.'],
f42: ['<b>Conservation:</b> at every vertex except s and t, flow in = flow out; the value of the flow is the flow out of s.', '<b>Max-flow min-cut:</b> maximum flow value = minimum capacity of an s–t cut.', '<b>Edmonds–Karp:</b> BFS for the augmenting path, so at most O(V · E) augmentations; time O(V · E²). With integer capacities even plain Ford–Fulkerson stops, after at most (value of max flow) augmentations.', '<b>Augment step:</b> push the bottleneck b along the path: forward residual capacity −b, backward residual capacity +b.', '<b>Edge-disjoint paths</b> = max flow with all capacities 1. <b>Minimum cut edges</b> = edges from the set reachable from s in the last residual graph to the rest.'],
f43: ['<b>Choosing a strategy:</b> independent sub-problems → divide and conquer; overlapping sub-problems and optimal substructure → dynamic programming; locally safe choices (proved by an exchange or cut argument) → greedy; otherwise search with backtracking or brute force.', '<b>Dynamic programming recipe:</b> (1) define the table in words, (2) give the base cases, (3) give the recurrence, (4) fix the fill order, (5) say where the answer is, (6) state time and memory.', '<b>Comparison sorting needs Ω(n log n)</b> comparisons: the decision tree has n! leaves, height ≥ log₂ n! = Θ(n log n).', '<b>Merge sort</b> Θ(n log n) always; <b>quicksort</b> expected Θ(n log n), worst case Θ(n²); <b>heap sort</b> Θ(n log n).', 'An ADT fixes what operations do; a data structure fixes how they are stored and what they cost.'],
f51: ['<b>KMP time:</b> O(m) to build the prefix function, O(n) to search: O(n + m) in total (the fall-back steps are paid for by the forward steps).', '<b>Naive search</b> is O(n · m) in the worst case (for example text aaaa…a, pattern aaa…ab).', '<b>Prefix function rule:</b> f[0] = 0; while k &gt; 0 and P[i] ≠ P[k], set k = f[k − 1]; if P[i] = P[k], k++; f[i] = k.', '<b>All borders</b> of P[0…i] are found by following f[i], f[f[i] − 1], … down to 0.', '<b>Smallest period</b> = m − f[m − 1]; the string is a repetition of a block exactly when m is divisible by that period (and it is shorter than m).'],
f52: ['<b>Building:</b> sorting the suffixes naively is O(n² log n) (each comparison can cost O(n)); clever algorithms take O(n log n) or O(n).', '<b>Search:</b> O(m log n) with a suffix array (binary search, comparing at most m characters each time); O(m) with a suffix tree.', '<b>Counting occurrences:</b> the matching suffixes are one contiguous block of the array; its size is the answer.', '<b>Suffix tree size:</b> O(n) nodes (a trie of all suffixes would have O(n²)).', '<b>LCP array:</b> the length of the longest repeated substring is the largest lcp value.'],
f53: ['<b>Edit distance:</b> time and memory O(n · m); memory can be reduced to O(min(n, m)) if only the distance is needed.', '<b>Base cases:</b> d[i][0] = i and d[0][j] = j.', '<b>Bounds:</b> |len(a) − len(b)| ≤ distance ≤ max(len(a), len(b)).', '<b>LCS recurrence:</b> L[i][j] = L[i − 1][j − 1] + 1 if the characters match, else max(L[i − 1][j], L[i][j − 1]).', 'To recover the edits, walk back from d[n][m] and follow the cell that gave the minimum.'],
f54: ['<b>Time:</b> O(n + L + z) with L = total length of the patterns and z = number of matches reported.', '<b>Running k KMP searches separately</b> costs O(k · n + L): Aho–Corasick avoids the factor k.', '<b>Failure link of a node</b> points to the longest proper suffix of its string that is a prefix of some pattern; if it does not exist it points to the root.', '<b>On a mismatch</b> follow failure links until a node with the needed edge is found (or the root is reached).', 'A node can end several patterns (a pattern that is a suffix of another): follow the output links.'],
f61: ['<b>Count disk accesses.</b> One seek is as expensive as thousands of CPU steps, so minimise the number of separate accesses and read big blocks.', '<b>Exercise cost model:</b> reading b consecutive blocks costs 9000 + 40 · b; reading b scattered blocks costs b · (9000 + 40).', '<b>External merge sort:</b> runs = ⌈N / M⌉; every merge pass merges M − 1 runs and reduces the number of runs by that factor; total I/O = 2 · N · (1 + number of passes).', '<b>Sequential access beats random access</b> by orders of magnitude; hashing and B-trees are designed around that.'],
f62: ['<b>Height:</b> a B-tree with n keys has height O(log_t n); a tree of height h with at most 2t children per node holds at most (2t)ʰ − 1 keys.', '<b>Insert:</b> go down to the leaf, insert the key in order; while a node is too large (2t − 1 keys) split it, move the middle key to the parent, and continue upwards. Only a root split makes the tree taller.', '<b>Counting splits:</b> simulate the insertions one by one; the answer to an exam question is the node picture after each key.', '<b>All leaves are at the same depth</b>; the minimum number of keys in a non-root node is t − 1, so the height is also at least log_(2t) n.', '<b>2-3-4 tree</b> = B-tree with t = 2.']
};
