import fi.uef.cs.tra.*;
public class CC {
    // <<components
    static int componentCount(Graph G)
    {
        for (Vertex v : G.vertices())
        {
            v.setColor(Graph.WHITE);
        }

        int components = 0;

        for (Vertex v : G.vertices())
        {
            if (v.getColor() == Graph.WHITE)
            {
                components++;
                visit(v);
            }
        }

        return components;
    }

    static void visit(Vertex v)
    {
        v.setColor(Graph.GRAY);

        for (Vertex w : v.neighbors())
        {
            if (w.getColor() == Graph.WHITE)
            {
                visit(w);
            }
        }

        v.setColor(Graph.BLACK);
    }
    // >>
    public static void main(String[] a){
        Graph G = new Graph();
        Vertex[] v = new Vertex[7];
        for(int i=0;i<7;i++) v[i]=G.addVertex(i);
        v[0].addEdge(v[1]); v[1].addEdge(v[2]); v[3].addEdge(v[4]); // comps: {0,1,2},{3,4},{5},{6}
        System.out.println(componentCount(G));
        Graph H = new Graph();
        System.out.println(componentCount(H));
    }
}
