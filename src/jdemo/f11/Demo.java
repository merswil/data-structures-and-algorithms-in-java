/**
 * 1.1  What "f(n) = Θ(g(n))" means, shown with real step counts.
 * Θ ("theta") says that f grows exactly like g, up to constant factors.
 */
public class Demo {
    /** Count how many times the inner statement runs for the pairs (i, j) with i < j. */
    static long steps(int n) {
        long count = 0;                        // f(n): the number of basic steps we measure
        for (int i = 0; i < n; i++)
            for (int j = i + 1; j < n; j++)
                count++;                       // one basic step
        return count;
    }

    public static void main(String[] args) {
        // Claim: f(n) = n(n-1)/2 is Θ(n²). By definition that means there are constants c1, c2 > 0
        // and a limit n0 such that  c1·n² <= f(n) <= c2·n²  for every n >= n0.
        // We choose c1 = 1/4, c2 = 1/2 and n0 = 2, and check the band numerically.
        double c1 = 0.25, c2 = 0.5;
        System.out.println("      n          f(n)    f(n)/n^2   c1*n^2 <= f(n) <= c2*n^2 ?");
        for (int n : new int[]{2, 10, 100, 1000, 3000}) {
            long f = steps(n);
            double g = (double) n * n;
            System.out.printf("%7d %13d %11.4f   %b%n", n, f, f / g, c1 * g <= f && f <= c2 * g);
        }
        System.out.println("f(n)/n^2 settles near 0.5, so f stays inside the band: f(n) = Θ(n²).");
        System.out.println("O needs only the upper bound, Ω (omega) only the lower bound, Θ needs both.");
    }
}
