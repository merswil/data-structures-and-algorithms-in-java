import java.util.*;

/**
 * 5.2  Suffix array of "banana" and pattern search by binary search.
 * SA lists the starting positions of all suffixes in alphabetical order of the suffixes.
 */
public class Demo {
    /**
     * index of the first suffix that is >= pat (lower=true) or > pat when only the first |pat| letters are compared (lower=false)
     */
    static int bound(String t, Integer[] sa, String pat, boolean lower) {
        int lo = 0, hi = sa.length;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            String suf = t.substring(sa[mid]);
            String cut = suf.length() > pat.length() ? suf.substring(0, pat.length()) : suf;  // compare only |pat| letters
            int c = cut.compareTo(pat);
            if (lower ? c < 0 : c <= 0)
                lo = mid + 1;
            else
                hi = mid;
        }
        return lo;
    }

    public static void main(String[] args) {
        String t = "banana";
        Integer[] sa = new Integer[t.length()];
        for (int i = 0; i < sa.length; i++)
            sa[i] = i;
        Arrays.sort(sa, (a, b) -> t.substring(a).compareTo(t.substring(b)));  // simple, O(n^2 log n) worst case
        System.out.println("SA = " + Arrays.toString(sa));
        for (int i = 0; i < sa.length; i++)
            System.out.println("  SA[" + i + "] = " + sa[i] + "  suffix " + t.substring(sa[i]));

        String pat = "ana";
        int from = bound(t, sa, pat, true), to = bound(t, sa, pat, false);
        System.out.println("pattern " + pat + ": rows " + from + " to " + (to - 1) + " of the sorted list start with it");
        List<Integer> pos = new LinkedList<>();
        for (int i = from; i < to; i++)
            pos.add(sa[i]);
        Collections.sort(pos);
        System.out.println("occurrences at positions " + pos + "  (" + (to - from) + " matches)");
        System.out.println("Two binary searches: O(m log n) for a pattern of length m in a text of length n.");
    }
}
