import java.util.*;

/**
 * 5.3  Edit distance (Levenshtein) as dynamic programming: flaw -> lawn.
 * D[i][j] = fewest edits to turn the first i letters of a into the first j letters of b.
 */
public class Demo {
    public static void main(String[] args) {
        String a = "flaw", b = "lawn";
        int n = a.length(), m = b.length();
        int[][] d = new int[n + 1][m + 1];
        for (int i = 0; i <= n; i++)
            d[i][0] = i;  // i deletions turn a[0..i) into the empty string
        for (int j = 0; j <= m; j++)
            d[0][j] = j;  // j insertions build b[0..j) from the empty string
        for (int i = 1; i <= n; i++)
            for (int j = 1; j <= m; j++) {
                int sub = d[i - 1][j - 1] + (a.charAt(i - 1) == b.charAt(j - 1) ? 0 : 1);  // match or replace
                int del = d[i - 1][j] + 1;  // delete a[i-1]
                int ins = d[i][j - 1] + 1;  // insert b[j-1]
                d[i][j] = Math.min(sub, Math.min(del, ins));
            }
        StringBuilder head = new StringBuilder("      ");
        for (char c : b.toCharArray())
            head.append("  ").append(c);
        System.out.println(head);
        for (int i = 0; i <= n; i++) {
            StringBuilder row = new StringBuilder(i == 0 ? "   " : " " + a.charAt(i - 1) + " ");
            for (int j = 0; j <= m; j++)
                row.append(String.format("%3d", d[i][j]));
            System.out.println(row);
        }
        System.out.println("edit distance = " + d[n][m]);

        // walk back from the corner and read off one cheapest edit script
        List<String> script = new LinkedList<>();
        int i = n, j = m;
        while (i > 0 || j > 0) {
            if (i > 0 && j > 0 && d[i][j] == d[i - 1][j - 1] + (a.charAt(i - 1) == b.charAt(j - 1) ? 0 : 1)) {
                script.add(a.charAt(i - 1) == b.charAt(j - 1) ? "keep " + a.charAt(i - 1) : "replace " + a.charAt(i - 1) + " by " + b.charAt(j - 1));
                i--;
                j--;
            } else if (i > 0 && d[i][j] == d[i - 1][j] + 1) {
                script.add("delete " + a.charAt(i - 1));
                i--;
            } else {
                script.add("insert " + b.charAt(j - 1));
                j--;
            }
        }
        Collections.reverse(script);
        System.out.println("one cheapest script: " + script);
        System.out.println("Table has (n+1)(m+1) cells, O(1) each -> Θ(n*m) time and memory.");
    }
}
