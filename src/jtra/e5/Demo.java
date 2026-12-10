import fi.uef.cs.tra.*;
import java.util.*;

public class Demo {
    public static void main(String[] args) {
        // TraSet: a sorted set with the set operations of the lectures.
        TraSet<Integer> a = new TraSet<Integer>(Arrays.asList(1, 2, 3, 4));
        TraSet<Integer> b = new TraSet<Integer>(Arrays.asList(3, 4, 5));
        System.out.println("union        " + a.union(b));
        System.out.println("intersection " + a.intersection(b));
        System.out.println("difference   " + a.difference(b));
        System.out.println("smallest " + a.first() + ", largest " + a.last());
    }
}
