import fi.uef.cs.tra.*;

public class Demo {
    public static void main(String[] args) {
        // A directed graph. The label is just a name you can read back later.
        DiGraph g = new DiGraph();
        Vertex a = g.addVertex("a");
        Vertex b = g.addVertex("b");
        Vertex c = g.addVertex("c");

        // addEdge(to, weight): the weight must be a float, so write 2f or 2.5f.
        a.addEdge(b, 4f);
        a.addEdge(c, 1f);
        c.addEdge(b, 2f);

        System.out.println("vertices: " + g.vertexCount());
        for (Vertex v : g.vertices()) {              // every vertex of the graph
            for (Edge e : v.edges()) {               // every edge that leaves v
                System.out.println(v.getLabel() + " -> " + e.getEndPoint().getLabel()
                                   + "  weight " + e.getWeight());
            }
        }
        System.out.println("b is a neighbour of a: " + a.isAdjacent(b));
        System.out.println("a is a neighbour of b: " + b.isAdjacent(a));
    }
}
