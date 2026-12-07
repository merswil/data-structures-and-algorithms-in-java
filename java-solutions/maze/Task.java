import java.util.*;


/**
 * DSA II exercise: Shortest way through a maze
 * Run with:  java Task.java      (JDK 11 or newer, no extra libraries needed)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    // Shortest way through a maze.  Cost: O(R · C)
    static int mazeSteps(String[] grid) {
        int R = grid.length;
        int C = grid[0].length();
        if (grid[0].charAt(0) == '#' || grid[R - 1].charAt(C - 1) == '#') {
            return -1;
        }
        // dist = steps from the start, -1 = not reached yet
        int[][] dist = new int[R][C];
        for (int[] row : dist) {
            Arrays.fill(row, -1);
        }
        dist[0][0] = 0;
        // queue of cells waiting to be processed
        LinkedList<int[]> q = new LinkedList<int[]>();
        q.add(new int[] {0, 0});
        // the four directions: down, up, right, left
        int[] dr = {1, -1, 0, 0};
        int[] dc = {0, 0, 1, -1};
        while (!q.isEmpty()) {
            int[] cur = q.remove();
            for (int d = 0; d < 4; d++) {
                int nr = cur[0] + dr[d];
                int nc = cur[1] + dc[d];
                // outside the grid, a wall, or already reached: skip
                if (nr < 0 || nc < 0 || nr >= R || nc >= C || grid[nr].charAt(nc) == '#' || dist[nr][nc] != -1) {
                    continue;
                }
                dist[nr][nc] = dist[cur[0]][cur[1]] + 1;
                q.add(new int[] {nr, nc});
            }
        }
        return dist[R - 1][C - 1];
    }
    // ===== YOUR CODE ENDS HERE =====


    static Object run(Object[] a) {
        return mazeSteps((String[]) a[0]);
    }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{new String[]{"..#", "#..", "..."}}, 4},
            {new Object[]{new String[]{".#", "#."}}, -1},
            {new Object[]{new String[]{"."}}, 0},
            {new Object[]{new String[]{"....", "....", "###.", "#.##", "....", ".##."}}, -1},
            {new Object[]{new String[]{".#", "..", "..", "..", "..", ".#"}}, -1},
            {new Object[]{new String[]{"..#..", "##.#.", "#.#.#", "#....", ".....", "#...."}}, -1},
            {new Object[]{new String[]{"##.", ".##"}}, -1},
            {new Object[]{new String[]{".#", ".."}}, 2},
            {new Object[]{new String[]{"....##", ".#....", "..##.#", "......"}}, 8},
            {new Object[]{new String[]{".#...", ".#..#", "#..#.", "...#.", "..##."}}, -1},
            {new Object[]{new String[]{"...", "...", "...", "##."}}, 5},
            {new Object[]{new String[]{".#.", "#..", "..."}}, -1},
            {new Object[]{new String[]{"..#..#", "..#..#", "##....", "....#.", "...#.."}}, -1},
            {new Object[]{new String[]{"....#.", "#..#..", "#...##", "#.....", "....#.", "..##.."}}, 10}
        };
        int passed = 0;
        for (int i = 0; i < tests.length; i++) {
            Object[] input = (Object[]) tests[i][0];
            Object expected = tests[i][1];
            String problem = null;
            try {
                Object got = run(input);
                if (Arrays.deepEquals(new Object[]{expected}, new Object[]{got})) {
                    passed++;
                } else {
                    problem = "expected " + show(expected) + " but got " + show(got);
                }
            } catch (UnsupportedOperationException e) {
                System.out.println("Not implemented yet: replace the TODO in the method.");
                return;
            } catch (StackOverflowError e) {
                problem = "StackOverflowError (recursion too deep or never stops)";
            } catch (Throwable e) {
                problem = "exception " + e;
            }
            if (problem != null) {
                System.out.println("FAIL test " + (i + 1) + ": input " + show(input) + ": " + problem);
            }
        }
        System.out.println(passed + " / " + tests.length + " tests passed" + (passed == tests.length ? "  -> all correct!" : ""));
    }

    static String show(Object o) {
        String s = Arrays.deepToString(new Object[]{o});
        return s.substring(1, s.length() - 1);
    }
}
