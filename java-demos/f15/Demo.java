/**
 * 1.5  Best, worst and average case of linear search in an array of n = 8 cells.
 * We count the comparisons made before the search stops.
 */
public class Demo {
    static int comparisons;                       // how many times we compared the key with a cell

    static int find(int[] a, int key) {
        comparisons = 0;
        for (int i = 0; i < a.length; i++) {
            comparisons++;
            if (a[i] == key) return i;            // found: stop early
        }
        return -1;                                // not found: all n cells were compared
    }

    public static void main(String[] args) {
        int[] a = {10, 20, 30, 40, 50, 60, 70, 80};
        int total = 0;
        for (int i = 0; i < a.length; i++) {
            find(a, a[i]);
            System.out.println("key in cell " + (i + 1) + " -> " + comparisons + " comparison(s)");
            total += comparisons;
        }
        find(a, 99);
        System.out.println("key missing  -> " + comparisons + " comparisons");
        System.out.println("best case  = 1 comparison            -> Θ(1)");
        System.out.println("worst case = n = " + a.length + " comparisons       -> Θ(n)");
        System.out.println("average (key equally likely in every cell) = " + (double) total / a.length + " = (n+1)/2 -> still Θ(n)");
    }
}
