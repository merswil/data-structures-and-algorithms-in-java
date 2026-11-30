import fi.uef.cs.tra.*;
import java.util.*;

/**
 * 3.3  Prim's minimum spanning tree with the course's AdjustablePriorityQueue.
 * The weight of a vertex is the cheapest edge that connects it to the tree built so far. Take the cheapest
 * vertex out of the queue, add its edge to the tree, then improve the neighbours still in the queue.
 */
public class Demo {
    public static void main(String[] args) {
        Graph G = new Graph();
        Vertex[] v = new Vertex[5];
        for (int i = 0; i < 5; i++)
            v[i] = G.addVertex("v" + i);
        int[][] e = {{0, 1, 2}, {0, 3, 6}, {1, 2, 3}, {1, 3, 8}, {1, 4, 5}, {2, 4, 7}, {3, 4, 9}};
        for (int[] x : e)
            v[x[0]].addEdge(v[x[1]], (float) x[2]);

        AdjustablePriorityQueue<Vertex> pq = new AdjustablePriorityQueue<>();
        Map<Vertex, BTreeNode<Vertex>> node = new HashMap<>();
        Map<Vertex, Vertex> parent = new HashMap<>();
        Set<Vertex> inTree = new HashSet<>();
        for (Vertex u : G.vertices()) {
            u.setWeight(u == v[0] ? 0f : 1e9f);
            node.put(u, pq.offer(u));
        }

        float total = 0;
        while (!pq.isEmpty()) {
            Vertex u = pq.poll();
            inTree.add(u);
            if (parent.containsKey(u)) {
                System.out.println("add edge " + parent.get(u).getLabel() + "-" + u.getLabel() + " (weight " + u.getWeight() + ")");
                total += u.getWeight();
            }
            for (Edge ed : u.edges()) {
                Vertex w = ed.getEndPoint(u);  // the other end of the undirected edge
                if (!inTree.contains(w) && ed.getWeight() < w.getWeight()) {
                    w.setWeight(ed.getWeight());
                    parent.put(w, u);
                    pq.improvePriority(node.get(w));
                }
            }
        }
        System.out.println("total weight of the minimum spanning tree: " + total);
    }
}
