import fi.uef.cs.tra.*;

/**
 * 3.4  Breadth-first search with the course's LinkedQueue.
 * Vertices are WHITE (unseen), GRAY (in the queue) or BLACK (done). The vertex weight stores the distance in edges.
 */
public class Demo {
    public static void main(String[] args) {
        Graph G = new Graph();
        Vertex[] v = new Vertex[6];
        for (int i = 0; i < 6; i++)
            v[i] = G.addVertex("v" + i);
        int[][] e = {{0, 1}, {0, 2}, {1, 3}, {2, 3}, {3, 4}};  // v5 is isolated
        for (int[] x : e)
            v[x[0]].addEdge(v[x[1]]);

        for (Vertex u : G.vertices()) {
            u.setColor(Graph.WHITE);
            u.setWeight(-1f);
        }
        LinkedQueue<Vertex> queue = new LinkedQueue<>();
        v[0].setColor(Graph.GRAY);
        v[0].setWeight(0f);
        queue.offer(v[0]);
        while (!queue.isEmpty()) {
            Vertex u = queue.poll();
            System.out.println("visit " + u.getLabel() + " at distance " + (int) u.getWeight());
            for (Vertex w : u.neighbors()) {
                if (w.getColor() == Graph.WHITE) {
                    w.setColor(Graph.GRAY);
                    w.setWeight(u.getWeight() + 1);
                    queue.offer(w);
                }
            }
            u.setColor(Graph.BLACK);
        }
        for (Vertex u : G.vertices())
            if (u.getColor() == Graph.WHITE)
                System.out.println(u.getLabel() + " is not reachable from v0");
    }
}
