import fi.uef.cs.tra.*;
public class RR {
    // <<reach
    static boolean isReachable(DiGraph G, Vertex a, Vertex b)
    {
        for (Vertex v : G.vertices())
        {
            v.setColor(DiGraph.WHITE);
        }

        return search(a, b);
    }

    static boolean search(Vertex v, Vertex target)
    {
        if (v == target)
        {
            return true;
        }

        v.setColor(DiGraph.GRAY);

        for (Vertex w : v.neighbors())
        {
            if (w.getColor() == DiGraph.WHITE && search(w, target))
            {
                return true;
            }
        }

        return false;
    }
    // >>
    public static void main(String[] x){
        DiGraph G=new DiGraph(); Vertex[] v=new Vertex[5];
        for(int i=0;i<5;i++) v[i]=G.addVertex(i);
        v[0].addEdge(v[1]); v[1].addEdge(v[2]); v[3].addEdge(v[0]); v[2].addEdge(v[0]);
        System.out.println(isReachable(G,v[0],v[2])+" "+isReachable(G,v[0],v[3])+" "+isReachable(G,v[3],v[2])+" "+isReachable(G,v[0],v[0])+" "+isReachable(G,v[4],v[0]));
    }
}
