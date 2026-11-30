import java.util.*;

/**
 * 5.1  Knuth-Morris-Pratt (KMP) string search.
 * f[i] = length of the longest BORDER of pattern[0..i], i.e. the longest proper prefix that is also a suffix.
 * After a mismatch the pattern slides so that this border is already known to match: the text pointer never goes back.
 */
public class Demo {
    static int[] prefixFunction(String p) {
        int[] f = new int[p.length()];
        int k = 0;  // length of the current border
        for (int i = 1; i < p.length(); i++) {
            while (k > 0 && p.charAt(i) != p.charAt(k))
                k = f[k - 1];  // fall back to a shorter border
            if (p.charAt(i) == p.charAt(k))
                k++;
            f[i] = k;
        }
        return f;
    }

    public static void main(String[] args) {
        String text = "abababc", pat = "ababc";
        int[] f = prefixFunction(pat);
        System.out.println("pattern " + pat + "  prefix function f = " + Arrays.toString(f));
        System.out.println("  (f[3] = 2: the prefix abab has the border ab, which is both its prefix and its suffix)");

        int k = 0, comparisons = 0;  // k = how many pattern characters currently match
        for (int i = 0; i < text.length(); i++) {
            while (k > 0 && text.charAt(i) != pat.charAt(k)) {
                comparisons++;
                System.out.println("mismatch at text[" + i + "] after matching " + k + " characters: shift so that k becomes f[" + (k - 1) + "] = " + f[k - 1] + " (text pointer stays at " + i + ")");
                k = f[k - 1];
            }
            comparisons++;
            if (text.charAt(i) == pat.charAt(k))
                k++;
            if (k == pat.length()) {
                System.out.println("FOUND: pattern occurs at position " + (i - k + 1));
                k = f[k - 1];
            }
        }
        System.out.println("character comparisons: " + comparisons + " (text length " + text.length() + "); in total O(n + m).");
    }
}
