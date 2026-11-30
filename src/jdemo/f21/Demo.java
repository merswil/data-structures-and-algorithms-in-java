/**
 * 2.1  Recursion trees. We run three recurrences and record the work of every call,
 * which is exactly what the boxes in a recursion tree hold.
 */
public class Demo {
    static long[] levelWork = new long[40];  // total work done at each depth of the tree
    static long calls;

    /**
     * T(n) = 2T(n/2) + n : two half-size calls and a linear loop (merge sort pattern).
     */
    static void mergePattern(int n, int depth) {
        calls++;
        levelWork[depth] += n;  // the loop of this call costs n
        if (n > 1) {
            mergePattern(n / 2, depth + 1);
            mergePattern(n / 2, depth + 1);
        }
    }

    /**
     * T(n) = T(n-1) + n² : ONE call of size n-1 and a double loop. A chain of n levels.
     */
    static long chain(int n) {
        return n <= 1 ? 0 : (long) n * n + chain(n - 1);
    }

    /**
     * T(n) = 2T(n-1) + n : two calls of size n-1. The number of calls doubles at every level.
     */
    static long twin(int n) {
        return n <= 1 ? 0 : n + 2 * twin(n - 1);
    }

    public static void main(String[] args) {
        mergePattern(8, 0);
        System.out.println("T(n) = 2T(n/2) + n, n = 8: work per level of the tree");
        for (int d = 0; levelWork[d] > 0; d++)
            System.out.println("  level " + d + ": " + levelWork[d]);
        System.out.println("  every level sums to n = 8 and there are log2(8)+1 = 4 levels -> Θ(n log n); calls = " + calls + " = 2n-1");

        System.out.println("\nT(n) = T(n-1) + n²  (one call per level):");
        for (int n : new int[] {10, 100, 1000})
            System.out.printf("  n = %4d  T = %12d   T / (n³/3) = %.3f%n", n, chain(n), chain(n) / (n * (double) n * n / 3));
        System.out.println("  the ratio tends to 1, so T(n) ≈ n³/3 -> Θ(n³)");

        System.out.println("\nT(n) = 2T(n-1) + n  (calls double at each level):");
        for (int n = 10; n <= 30; n += 10)
            System.out.printf("  n = %2d  T = %12d   T(n)/T(n-1) = %.3f%n", n, twin(n), twin(n) / (double) twin(n - 1));
        System.out.println("  T(n) / T(n-1) tends to 2, the signature of Θ(2ⁿ)");
    }
}
