import java.math.BigInteger;

/**
 * 1.2  How big the growth classes really are.
 * We tabulate log n, n, n log n, n², n³, 2ⁿ and n! and estimate the running time
 * on a computer that does one billion (10^9) basic steps per second.
 */
public class Demo {
    /** Shorten a huge number to scientific notation such as 1.125e15. */
    static String sci(BigInteger x) {
        String s = x.toString();
        return s.length() <= 9 ? s : s.charAt(0) + "." + s.substring(1, 4) + "e" + (s.length() - 1);
    }

    public static void main(String[] args) {
        System.out.printf("%4s %7s %6s %8s %8s %9s %11s %11s%n", "n", "log2 n", "n", "n log n", "n^2", "n^3", "2^n", "n!");
        for (int n : new int[]{10, 20, 50, 100}) {
            BigInteger pow2 = BigInteger.ONE.shiftLeft(n);           // 2^n
            BigInteger fact = BigInteger.ONE;                         // n!
            for (int i = 2; i <= n; i++) fact = fact.multiply(BigInteger.valueOf(i));
            double lg = Math.log(n) / Math.log(2);
            System.out.printf("%4d %7.1f %6d %8.0f %8d %9d %11s %11s%n", n, lg, n, n * lg, (long) n * n, (long) n * n * n, sci(pow2), sci(fact));
        }
        // Time needed at 10^9 steps per second:
        double perSec = 1e9;
        System.out.printf("n = 50 : n^3 steps take %.6f seconds, but 2^n steps take %.1f days.%n", Math.pow(50, 3) / perSec, Math.pow(2, 50) / perSec / 86400);
        System.out.printf("n = 100: 2^n steps take about %.1e years.%n", Math.pow(2, 100) / perSec / (365.25 * 86400));
        System.out.println("Polynomial classes stay usable, exponential classes do not: that is the boundary the exam keeps asking about.");
    }
}
