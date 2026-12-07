import fi.uef.cs.tra.*;
import java.util.*;

/**
 * 2.3  Depth-first search with the three colours, written with the course library.
 * WHITE = not seen, GRAY = on the recursion stack (discovered, not finished), BLACK = finished.
 * A GRAY neighbour means a back edge, which means a cycle.
 */
public class Demo {
    static List<String> pre = new LinkedList<>(), post = new LinkedList<>();
    static boolean cycle = false;

    static void visit(Vertex v) {
        v.setColor(DiGraph.GRAY);
        pre.add(v.getLabel());
        for (Vertex w : v.neighbors()) {
            if (w.getColor() == DiGraph.WHITE)
                visit(w);
            else if (w.getColor() == DiGraph.GRAY)
                cycle = true;  // back edge
        }
        v.setColor(DiGraph.BLACK);
        post.add(v.getLabel());
    }

    static void run(String name, DiGraph G) {
        pre.clear();
        post.clear();
        cycle = false;
        for (Vertex v : G.vertices())
            v.setColor(DiGraph.WHITE);
        for (Vertex v : G.vertices())
            if (v.getColor() == DiGraph.WHITE)
                visit(v);
        System.out.println(name + ": preorder " + pre + ", postorder " + post + ", cycle: " + cycle);
    }

    public static void main(String[] args) {
        DiGraph dag = new DiGraph();
        Vertex a = dag.addVertex("a"), b = dag.addVertex("b"), c = dag.addVertex("c"), d = dag.addVertex("d");
        a.addEdge(b);
        a.addEdge(c);
        b.addEdge(d);
        c.addEdge(d);
        run("DAG", dag);

        DiGraph cyc = new DiGraph();
        Vertex x = cyc.addVertex("x"), y = cyc.addVertex("y"), z = cyc.addVertex("z");
        x.addEdge(y);
        y.addEdge(z);
        z.addEdge(x);
        run("Cycle", cyc);
    }
}
