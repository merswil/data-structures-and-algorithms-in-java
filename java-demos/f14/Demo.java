/**
 * 1.4  Predicting the running time from two measurements (doubling test).
 * Instead of seconds (which vary) we count steps, so the output is exactly reproducible.
 * If T(n) = c·n^k then T(2n)/T(n) = 2^k, so k = log2( T(2n)/T(n) ).
 */
public class Demo {
    static long linear(int n) {
        long c = 0;
        for (int i = 0; i < n; i++)
            c++;
        return c;
    }
    static long nLogN(int n) {
        long c = 0;
        for (int i = 1; i < n; i *= 2)
            for (int j = 0; j < n; j++)
                c++;
        return c;
    }
    static long quadratic(int n) {
        long c = 0;
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++)
                c++;
        return c;
    }
    static long cubic(int n) {
        long c = 0;
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++)
                for (int k = 0; k < n; k++)
                    c++;
        return c;
    }

    interface Alg {
        long steps(int n);
    }

    static void test(String name, Alg a, int n) {
        double ratio = (double) a.steps(2 * n) / a.steps(n);
        double k = Math.log(ratio) / Math.log(2);  // the exponent estimate
        System.out.printf("%-12s T(n)=%10d  T(2n)=%11d  ratio=%6.3f  k=%5.2f%n", name, a.steps(n), a.steps(2 * n), ratio, k);
    }

    public static void main(String[] args) {
        int n = 256;
        test("linear", Demo::linear, n);
        test("n log n", Demo::nLogN, n);
        test("quadratic", Demo::quadratic, n);
        test("cubic", Demo::cubic, 64);
        System.out.println("ratio ~ 2 -> linear (n log n is a little above 2), ~ 4 -> quadratic, ~ 8 -> cubic.");
        // Prediction: a quadratic program that needs 2 s for n = 10^6 needs about 2 * 10^2 = 200 s for n = 10^7.
        System.out.println("Prediction: 2 s at n = 10^6 and k = 2  ->  " + (2 * Math.pow(10, 2)) + " s at n = 10^7.");
    }
}
