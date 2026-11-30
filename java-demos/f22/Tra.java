import fi.uef.cs.tra.*;

/**
 * 2.2  The course library fi.uef.cs.tra: a tour of Graph, DiGraph, Vertex and Edge.
 * Graph = undirected, DiGraph = directed. A Vertex has a label, a colour, an index and a weight (a float
 * you may use as scratch space, for instance for a distance). An Edge has a weight and two end points.
 */
public class Demo {
    public static void main(String[] args) {
        DiGraph G = new DiGraph();
        Vertex a = G.addVertex("a"), b = G.addVertex("b"), c = G.addVertex("c"), d = G.addVertex("d");
        a.addEdge(b, 4f);  // addEdge(target, weight): a -> b with weight 4
        a.addEdge(c, 1f);
        c.addEdge(b, 2f);
        b.addEdge(d, 1f);
        c.addEdge(d, 5f);

        System.out.println("vertices: " + G.vertexCount() + ", directed: " + G.isDiGraph());
        for (Vertex v : G.vertices()) {
            StringBuilder sb = new StringBuilder(v.getLabel() + " ->");
            for (Edge e : v.edges())
                sb.append(" ").append(e.getEndPoint().getLabel()).append("(").append(e.getWeight()).append(")");
            System.out.println(sb);
        }
        System.out.println("a adjacent to c? " + a.isAdjacent(c) + ", c adjacent to a? " + c.isAdjacent(a));

        // Colours: every vertex starts WHITE; DFS and BFS use WHITE, GRAY, BLACK.
        for (Vertex v : G.vertices())
            v.setColor(DiGraph.WHITE);
        a.setColor(DiGraph.GRAY);
        System.out.println("a is gray: " + (a.getColor() == DiGraph.GRAY) + ", b is white: " + (b.getColor() == DiGraph.WHITE));

        // The library's stack, queue and priority queue
        LinkedStack<String> stack = new LinkedStack<>();
        stack.push("x");
        stack.push("y");
        LinkedQueue<String> queue = new LinkedQueue<>();
        queue.offer("x");
        queue.offer("y");
        System.out.println("stack pop: " + stack.pop() + ", queue poll: " + queue.poll());

        // An undirected Graph: addEdge creates the edge in both directions
        Graph U = new Graph();
        Vertex p = U.addVertex("p"), q = U.addVertex("q");
        p.addEdge(q, 3f);
        System.out.println("undirected: p~q " + p.isAdjacent(q) + " and q~p " + q.isAdjacent(p));
    }
}
