import fi.uef.cs.tra.*;
import java.util.*;

/**
 * 3.1  Dijkstra with the course's AdjustablePriorityQueue.
 * The vertex weight holds dist[v]. offer(x) returns the BTreeNode that holds x; when a distance gets smaller
 * you change the weight and call improvePriority(node). Vertices are ordered by their weight.
 */
public class Demo {
    public static void main(String[] args) {
        DiGraph G = new DiGraph();
        Vertex s = G.addVertex("s"), a = G.addVertex("a"), b = G.addVertex("b"), t = G.addVertex("t");
        s.addEdge(a, 4f); s.addEdge(b, 1f); b.addEdge(a, 2f);
        a.addEdge(t, 1f); b.addEdge(t, 5f);

        AdjustablePriorityQueue<Vertex> pq = new AdjustablePriorityQueue<>();
        Map<Vertex, BTreeNode<Vertex>> node = new HashMap<>();
        Map<Vertex, Vertex> pred = new HashMap<>();
        for (Vertex v : G.vertices()) {
            v.setWeight(v == s ? 0f : 1e9f);            // 1e9 plays the role of infinity
            node.put(v, pq.offer(v));
        }

        while (!pq.isEmpty()) {
            Vertex u = pq.poll();                        // the closest unsettled vertex: dist[u] is final
            System.out.println("settle " + u.getLabel() + " with distance " + u.getWeight());
            for (Edge e : u.edges()) {
                Vertex w = e.getEndPoint();
                float candidate = u.getWeight() + e.getWeight();
                if (candidate < w.getWeight()) {
                    System.out.println("  relax " + u.getLabel() + "->" + w.getLabel() + ": " + candidate + " < " + w.getWeight());
                    w.setWeight(candidate);
                    pred.put(w, u);
                    pq.improvePriority(node.get(w));      // tell the queue that w got a better priority
                }
            }
        }
        for (Vertex v : G.vertices())
            System.out.println("dist[" + v.getLabel() + "] = " + v.getWeight() + (pred.containsKey(v) ? ", pred = " + pred.get(v).getLabel() : ""));
    }
}
