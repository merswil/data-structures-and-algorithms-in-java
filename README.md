# Data Structures and Algorithms in Java

An interactive study lab for the course Data Structures and Algorithms II (University of Eastern Finland), organised by topic. Every one of the 23 topics has its own tab with Theory (with a diagram), a Visual lab, a Program you can run and edit in the page (JavaScript, with the Java version next to it), Exercises with hidden tests, worked and past-paper Questions, and a Quiz. In total: 66 code exercises with 865 tests, 50 quiz questions, 31 past-paper questions, a cheat sheet and two timed sample exams.

The whole lab is one static file, `index.html`. It needs no server and no installation, so it can be hosted for free on GitHub Pages.

## Publish it on GitHub Pages (free)

1. Create a new public repository on github.com (for example `data-structures-and-algorithms-in-java`).
2. Upload everything from this folder (drag the files into the repository page, or use `git push`).
3. In the repository open **Settings → Pages** and under **Build and deployment** choose **Source: GitHub Actions**. The included workflow `.github/workflows/pages.yml` then publishes the site on every push to `main`.
   (Alternative without Actions: choose **Deploy from a branch**, branch `main`, folder `/ (root)`.)
4. After a minute the lab is live at `https://YOUR-USER-NAME.github.io/data-structures-and-algorithms-in-java/`.

You can also just double-click `index.html` to use the lab offline.

## Programs for every theory

In the Program sub-tab of each of the 23 topics the page runs a JavaScript program in the browser (edit it and press Run). The same program exists in Java, with the output of a real run. The same files are in `java-demos/<id>/Demo.java` (for example `java-demos/f62/Demo.java` for B-trees). Each is one plain file with no library:

```
cd java-demos/f31
java Demo.java
```

(JDK 11 or newer. If the console shows `?` instead of Θ, run `java -Dfile.encoding=UTF-8 Demo.java`.) Browsers cannot run Java, so on the page you can read, edit, copy and download the code and compare your own output with the captured one.

## The exercises

The page **All code exercises** (and the Exercises sub-tab of every topic) has 66 programming tasks; the first 19 also exist as Java files. You write JavaScript in the browser and it is run against 286 tests (in a Web Worker, so an endless loop is stopped after 6 seconds). Every task also exists as a Java file:

* `java/<id>/Task.java` is the task with a `TODO` to fill in.
* `java-solutions/<id>/Task.java` is the same task with the reference solution.

Run one with a JDK 11 or newer, no libraries needed:

```
cd java/reach
java Task.java
```

The Java and JavaScript solutions were written independently and give the same answers on all tests.

## Changing the lab

All sources are in `src/`. Edit them and rebuild (needs Node.js 18 or newer):

```
node src/build.js          # regenerates index.html, including the exercise tests
node src/mkjava.js java-out   # (run build.js first) regenerates the Java tasks and checks every reference solution with the JDK
```

Exercises are defined in `src/exdata.js` (statement, hints, reference solutions in JavaScript and Java, test generator). The expected answers are computed from the JavaScript reference, so a new exercise only needs a reference solution and a way to generate inputs. Quiz questions are in `src/quiz.js`, past exam questions in `src/content2.js`, diagrams in `src/figs1.js` to `src/figs3.js`.

The course library `tra2017.jar` is not included; the Java tasks use plain arrays and `java.util` only.
