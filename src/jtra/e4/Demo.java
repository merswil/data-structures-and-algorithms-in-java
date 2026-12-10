import fi.uef.cs.tra.*;

public class Demo {
    public static void main(String[] args) {
        // Stack: last in, first out.
        LinkedStack<String> s = new LinkedStack<String>();
        s.push("first");
        s.push("second");
        s.push("third");
        System.out.println("pop: " + s.pop() + ", then " + s.pop());

        // Deque (double-ended queue): add and remove at both ends.
        LinkedDeque<Integer> d = new LinkedDeque<Integer>();
        d.addLast(1);
        d.addLast(2);
        d.addFirst(0);
        System.out.println("first " + d.getFirst() + ", last " + d.getLast());
        System.out.println("removeLast gives " + d.removeLast());
    }
}
