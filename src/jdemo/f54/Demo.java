import java.util.*;

/**
 * 5.4  Aho-Corasick: search for many keys (he, she, his, hers) in ONE pass over the text.
 * Part 1 builds a trie (one node per distinct prefix). Part 2 adds failure links with BFS.
 * Part 3 runs the text through the automaton.
 */
public class Demo {
    static List<int[]> next = new LinkedList<>();  // next.get(node)[letter] = child node or -1
    static List<List<String>> out = new LinkedList<>();
    static List<String> label = new LinkedList<>();
    static int newNode(String s) {
        int[] row = new int[26];
        Arrays.fill(row, -1);
        next.add(row);
        out.add(new LinkedList<>());
        label.add(s);
        return next.size() - 1;
    }

    public static void main(String[] args) {
        String[] keys = {"he", "she", "his", "hers"};
        newNode("");  // node 0 = root = empty prefix
        for (String k : keys) {
            int u = 0;
            for (char c : k.toCharArray()) {
                if (next.get(u)[c - 'a'] == -1) {
                    int v = newNode(label.get(u) + c);
                    next.get(u)[c - 'a'] = v;
                }
                u = next.get(u)[c - 'a'];
            }
            out.get(u).add(k);  // a key ends here
        }
        System.out.println("trie has " + next.size() + " nodes (one per distinct prefix)");

        // failure link of node = node of the longest proper suffix that is also a prefix of some key
        int[] fail = new int[next.size()];
        Deque<Integer> q = new LinkedList<>();
        for (int c = 0; c < 26; c++) {
            int v = next.get(0)[c];
            if (v == -1)
                next.get(0)[c] = 0;
            else {
                fail[v] = 0;
                q.add(v);
            }  // missing root edges loop back to the root
        }
        while (!q.isEmpty()) {
            int u = q.remove();
            out.get(u).addAll(out.get(fail[u]));  // inherit the keys that end at the failure target
            for (int c = 0; c < 26; c++) {
                int v = next.get(u)[c];
                if (v == -1)
                    next.get(u)[c] = next.get(fail[u])[c];  // shortcut: follow failure links in advance
                else {
                    fail[v] = next.get(fail[u])[c];
                    q.add(v);
                }
            }
        }
        for (int u = 1; u < next.size(); u++)
            System.out.println("  node " + label.get(u) + "  fail -> " + (label.get(fail[u]).isEmpty() ? "(root)" : label.get(fail[u])) + (out.get(u).isEmpty() ? "" : "   outputs " + out.get(u)));

        String text = "ushers";
        int u = 0;
        System.out.println("scanning \"" + text + "\":");
        for (int i = 0; i < text.length(); i++) {
            u = next.get(u)[text.charAt(i) - 'a'];  // one step per text letter, never going back in the text
            for (String k : out.get(u))
                System.out.println("  position " + (i - k.length() + 1) + ": found " + k + "  (state " + label.get(u) + ")");
        }
        System.out.println("Cost: building O(total key length), scanning O(n + number of matches).");
    }
}
