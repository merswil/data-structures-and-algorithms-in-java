import java.util.*;


/**
 * DSA II exercise: Shortest way through a maze
 * Run with:  java Task.java      (JDK 11 or newer, no extra libraries needed)
 * Edit only the code between the two marker comments.
 */
public class Task {
    // ===== YOUR CODE STARTS HERE =====
    // Shortest way through a maze.  Cost: O(R · C)
    static int mazeSteps(List<String> grid) {
        int R = grid.size();
        int C = grid.get(0).length();
        if (grid.get(0).charAt(0) == '#' || grid.get(R - 1).charAt(C - 1) == '#') {
            return -1;
        }
        // the cell in row r and column c has the number r * C + c
        // dist.get(cell) = steps from the start, -1 = not reached yet
        List<Integer> dist = new ArrayList<>(Collections.nCopies(R * C, -1));
        dist.set(0, 0);
        ArrayDeque<Integer> q = new ArrayDeque<>();
        q.add(0);
        // the four directions: down, up, right, left
        List<Integer> dr = Arrays.asList(1, -1, 0, 0);
        List<Integer> dc = Arrays.asList(0, 0, 1, -1);
        while (!q.isEmpty()) {
            int cur = q.remove();
            int r = cur / C;
            int c = cur % C;
            for (int d = 0; d < 4; d++) {
                int nr = r + dr.get(d);
                int nc = c + dc.get(d);
                // outside the grid, a wall, or already reached: skip
                if (nr < 0 || nc < 0 || nr >= R || nc >= C || grid.get(nr).charAt(nc) == '#' || dist.get(nr * C + nc) != -1) {
                    continue;
                }
                dist.set(nr * C + nc, dist.get(cur) + 1);
                q.add(nr * C + nc);
            }
        }
        return dist.get(R * C - 1);
    }
    // ===== YOUR CODE ENDS HERE =====


    static Object run(Object[] a) {
        return mazeSteps((List<String>) a[0]);
    }

    public static void main(String[] args) {
        Object[][] tests = {
            {new Object[]{Arrays.<String>asList("..#", "#..", "...")}, 4},
            {new Object[]{Arrays.<String>asList(".#", "#.")}, -1},
            {new Object[]{Arrays.<String>asList(".")}, 0},
            {new Object[]{Arrays.<String>asList("....", "....", "###.", "#.##", "....", ".##.")}, -1},
            {new Object[]{Arrays.<String>asList(".#", "..", "..", "..", "..", ".#")}, -1},
            {new Object[]{Arrays.<String>asList("..#..", "##.#.", "#.#.#", "#....", ".....", "#....")}, -1},
            {new Object[]{Arrays.<String>asList("##.", ".##")}, -1},
            {new Object[]{Arrays.<String>asList(".#", "..")}, 2},
            {new Object[]{Arrays.<String>asList("....##", ".#....", "..##.#", "......")}, 8},
            {new Object[]{Arrays.<String>asList(".#...", ".#..#", "#..#.", "...#.", "..##.")}, -1},
            {new Object[]{Arrays.<String>asList("...", "...", "...", "##.")}, 5},
            {new Object[]{Arrays.<String>asList(".#.", "#..", "...")}, -1},
            {new Object[]{Arrays.<String>asList("..#..#", "..#..#", "##....", "....#.", "...#..")}, -1},
            {new Object[]{Arrays.<String>asList("....#.", "#..#..", "#...##", "#.....", "....#.", "..##..")}, 10}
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
