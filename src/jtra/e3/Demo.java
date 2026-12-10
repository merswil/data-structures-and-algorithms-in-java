import fi.uef.cs.tra.*;

public class Demo {
    public static void main(String[] args) {
        // The library priority queue: poll() always gives the SMALLEST element.
        fi.uef.cs.tra.PriorityQueue<Integer> pq = new fi.uef.cs.tra.PriorityQueue<Integer>();
        pq.add(5);
        pq.add(2);
        pq.add(9);
        System.out.println("smallest first: " + pq.poll() + " " + pq.poll() + " " + pq.poll());

        // AssignablePriorityQueue: you give each element a priority yourself.
        AssignablePriorityQueue<String> jobs = new AssignablePriorityQueue<String>();
        jobs.add("write report", 3f);
        jobs.add("fix bug", 1f);
        jobs.add("lunch", 2f);
        while (jobs.size() > 0) {
            System.out.println(jobs.poll());         // lowest priority number first
        }
    }
}
