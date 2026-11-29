/**
 * 6.1  Why disk algorithms count BLOCK ACCESSES instead of operations.
 * Model: a random block costs a seek + rotation (9 ms) plus the transfer (0.04 ms);
 * the next neighbouring block costs only the transfer. Main memory answers in about 100 ns.
 */
public class Demo {
    public static void main(String[] args) {
        double seekMs = 9.0, transferMs = 0.04, ramNs = 100;
        int blocks = 100;
        double scattered = blocks * (seekMs + transferMs);          // every block needs its own seek
        double consecutive = seekMs + blocks * transferMs;          // one seek, then neighbours stream by
        System.out.printf("reading %d scattered blocks   : %.1f ms%n", blocks, scattered);
        System.out.printf("reading %d consecutive blocks: %.1f ms%n", blocks, consecutive);
        System.out.printf("consecutive reading is %.0f times faster%n", scattered / consecutive);
        System.out.printf("one disk seek = %.0f memory accesses%n", seekMs * 1e6 / ramNs);

        // Consequence for trees: height decides the number of block reads for one search.
        System.out.println("\nblock reads for one search among N = 1,000,000,000 keys:");
        System.out.printf("  balanced binary tree (2 children)   : about %d reads%n", (int) Math.ceil(Math.log(1e9) / Math.log(2)));
        int[] fan = {10, 100, 500};
        for (int k : fan)
            System.out.printf("  tree where a node holds %-3d keys    : about %d reads%n", k, (int) Math.ceil(Math.log(1e9) / Math.log(k + 1)));
        System.out.println("A node = one block, so a wide node turns 30 seeks into 3 or 4: this is the idea of the B-tree.");
    }
}
