import java.util.*;

/**
 * 4.3  Divide and conquer versus dynamic programming (DP).
 * Fibonacci has OVERLAPPING subproblems: fib(3) is needed by both fib(5) and fib(4).
 * Merge sort has DISJOINT subproblems: the two halves share nothing.
 */
public class Demo {
    static long calls;

    static long plain(int n) {
        calls++;
        return n < 2 ? n : plain(n - 1) + plain(n - 2);
    }  // exponential

    static long[] memo = new long[100];
    static long memoCalls;
    static long memoised(int n) {  // top-down DP: remember every answer once
        memoCalls++;
        if (n < 2)
            return n;
        if (memo[n] != 0)
            return memo[n];
        return memo[n] = memoised(n - 1) + memoised(n - 2);
    }

    static long bottomUp(int n) {  // bottom-up DP: fill the table from small to large
        long[] f = new long[Math.max(2, n + 1)];
        f[1] = 1;
        for (int i = 2; i <= n; i++)
            f[i] = f[i - 1] + f[i - 2];
        return f[n];
    }

    static long merges;
    static void mergeSort(int[] a, int lo, int hi) {  // sorts a[lo..hi)
        if (hi - lo < 2)
            return;
        int mid = (lo + hi) / 2;
        mergeSort(a, lo, mid);  // left half: independent of the right half
        mergeSort(a, mid, hi);
        int[] tmp = new int[hi - lo];
        int i = lo, j = mid, k = 0;
        while (i < mid && j < hi) {
            merges++;
            tmp[k++] = a[i] <= a[j] ? a[i++] : a[j++];
        }
        while (i < mid)
            tmp[k++] = a[i++];
        while (j < hi)
            tmp[k++] = a[j++];
        System.arraycopy(tmp, 0, a, lo, tmp.length);
    }

    public static void main(String[] args) {
        System.out.println("n    plain calls    memoised calls   value");
        for (int n : new int[] {10, 20, 30}) {
            calls = 0;
            memoCalls = 0;
            Arrays.fill(memo, 0);
            long v = plain(n), m = memoised(n);
            System.out.printf("%-4d %-14d %-16d %d  (bottom-up gives %d)%n", n, calls, memoCalls, v, bottomUp(n));
        }
        System.out.println("plain recursion: calls grow about 1.6 times per step (exponential). DP: about 2n calls, Θ(n).");
        Random r = new Random(1);
        for (int n : new int[] {1000, 2000}) {
            int[] a = new int[n];
            for (int i = 0; i < n; i++)
                a[i] = r.nextInt(10000);
            merges = 0;
            mergeSort(a, 0, n);
            System.out.println("merge sort n = " + n + ": " + merges + " comparisons, n*log2(n) = " + Math.round(n * Math.log(n) / Math.log(2)) + " (halves are disjoint, no table needed)");
        }
    }
}
