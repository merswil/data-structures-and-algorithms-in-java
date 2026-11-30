/**
 * 1.3  Counting loop iterations. Each method returns how often its inner statement runs.
 * Pictures: (a) a rectangle, (b) rows that halve, (c) a triangle.
 */
public class Demo {
    /**
     * (a) i = 1, 2, 4, ..., n  (log2 n + 1 rounds), each round runs j = 0..n-1  ->  rectangle, Θ(n log n).
     */
    static long rectangle(int n) {
        long c = 0;
        for (int i = 1; i <= n; i *= 2)
            for (int j = 0; j < n; j++)
                c++;
        return c;
    }

    /**
     * (b) i = n, n/2, n/4, ..., 1, and round i runs j = 1..i  ->  n + n/2 + ... + 1 < 2n, Θ(n).
     */
    static long halving(int n) {
        long c = 0;
        for (int i = n; i >= 1; i /= 2)
            for (int j = 1; j <= i; j++)
                c++;
        return c;
    }

    /**
     * (c) round i runs j = i+1..n-1  ->  (n-1) + (n-2) + ... + 0 = n(n-1)/2, Θ(n²).
     */
    static long triangle(int n) {
        long c = 0;
        for (int i = 0; i < n; i++)
            for (int j = i + 1; j < n; j++)
                c++;
        return c;
    }

    public static void main(String[] args) {
        System.out.println("      n   rectangle    halving   triangle    n*log2(n)   2n   n(n-1)/2");
        for (int n : new int[] {16, 64, 1024, 4096}) {
            int log = 31 - Integer.numberOfLeadingZeros(n);  // log2 n for a power of two
            System.out.printf("%7d %11d %10d %10d %12d %4d %10d%n", n, rectangle(n), halving(n), triangle(n), (long) n * (log + 1), 2 * n, (long) n * (n - 1) / 2);
        }
        System.out.println("For n = 16 the counts are 80, 31 and 120, exactly the dots in the picture.");
        System.out.println("Rule: rectangle -> multiply; halving rows -> geometric series, the biggest row decides; triangle -> add 1+2+...+n.");
    }
}
