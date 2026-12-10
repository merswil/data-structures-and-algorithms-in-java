import fi.uef.cs.tra.*;

public class Demo {
    public static void main(String[] args) {
        // Every vertex has a colour: WHITE (not visited), GRAY (found), BLACK (finished).
        Graph g = new Graph();                       // undirected: one edge works both ways
        Vertex a = g.addVertex("a"), b = g.addVertex("b"), c = g.addVertex("c"), d = g.addVertex("d");
        a.addEdge(b);
        a.addEdge(c);
        b.addEdge(d);

        // Careful: a NEW vertex has no colour yet (it is NaN, not WHITE), so paint them first.
        System.out.println("colour of a new vertex: " + a.getColor() + " (WHITE is " + Graph.WHITE + ")");
        for (Vertex v : g.vertices()) {
            v.setColor(Graph.WHITE);
        }

        // Breadth-first search from a, with a LinkedQueue (first in, first out).
        LinkedQueue<Vertex> q = new LinkedQueue<Vertex>();
        a.setColor(Graph.GRAY);                      // GRAY = found, waiting in the queue
        q.offer(a);
        while (!q.isEmpty()) {
            Vertex v = q.poll();                     // take the oldest vertex out
            System.out.println("visit " + v.getLabel());
            for (Vertex w : v.neighbors()) {
                if (w.getColor() == Graph.WHITE) {
                    w.setColor(Graph.GRAY);
                    q.offer(w);
                }
            }
            v.setColor(Graph.BLACK);                 // BLACK = finished
        }
    }
}
