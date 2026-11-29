# Data Structures and Algorithms in Java

An interactive study lab for the course **Data Structures and Algorithms II** at the University of Eastern Finland (UEF). It teaches every algorithm of the course, one topic at a time, and lets you practise in the browser: you can step through each algorithm, run and edit a small program, write your own solutions that are checked by hidden tests, answer questions from past exams, and sit two timed sample exams.

**Live site:** https://merswil.github.io/data-structures-and-algorithms-in-java/

The whole lab is one static file, `index.html`. It needs no server, no installation and no account, so you can also just double-click the file and use it offline.

## What is inside

The course is split into 23 topics in six subjects: Complexity (1.1 to 1.5), Recursion and graphs (2.1 to 2.4), Paths, trees and search (3.1 to 3.5), Matching, flow and design (4.1 to 4.3), Strings (5.1 to 5.4) and External memory (6.1 and 6.2). Each topic has its own tab in the sidebar, and each tab has up to six sub-tabs:

| Sub-tab | What you get |
|---|---|
| Theory | The idea explained in plain words, a diagram, and a three-line summary: the idea, the cost, and what the exam asks. |
| Visual lab | A stepper that runs the algorithm one step at a time. Press Next, Back or Play; most labs let you change the input. |
| Program | A short program that explains the topic. It runs in the page: edit it, press Run (or Ctrl + Enter) and read the output. The Java version sits next to it. |
| Exercises | Functions you write yourself and test in the page against hidden tests, with hints, a "try your own input" box and a reference solution. |
| Questions | Worked questions with full solutions, and real questions from past papers with model answers. |
| Quiz | Multiple-choice questions that tell you at once whether you are right, and why. |

Around the topics there are a **Cheat sheet** (every algorithm, its cost and its exam task on one page), a list of **all code exercises**, the complete **Quiz**, all **Past exam questions**, and two timed **Sample exams** (Paper A and Paper B, 60 points each, with a 2-hour timer and self-marking).

In numbers: 23 topics, 23 diagrams, 20 step-by-step labs, 23 runnable programs, 66 code exercises with 865 tests, 50 quiz questions, 31 distinct past-paper questions and 2 sample exams. A dark theme is the default; a button in the sidebar switches to a light theme. Your progress (solved exercises, quiz answers and the code you typed) is saved in your own browser and stays on that device.

## Publish it on GitHub Pages (free)

GitHub Pages is GitHub's free hosting for static websites. In the repository open **Settings → Pages**. Under **Build and deployment** you have two choices:

* **Source: GitHub Actions.** The included workflow `.github/workflows/pages.yml` publishes the site on every push to `main`. Set this option *before* your first push, or re-run the workflow afterwards (Actions tab, open the failed run, **Re-run all jobs**), because a run that starts before Pages is enabled fails.
* **Source: Deploy from a branch**, branch `main`, folder `/ (root)`. No workflow is needed.

After a minute or two the site is live at `https://YOUR-USER-NAME.github.io/REPOSITORY-NAME/`. To update it later, change the files and run `git add -A`, `git commit -m "update"` and `git push`.

## The programs in the Program sub-tab

A browser cannot run Java, so every topic has two versions of the same program. The **JavaScript** version runs right in the page. The **Java** version is a single plain file with no library, stored in `java-demos/<id>/Demo.java`, where `<id>` is the topic code (`f11` is topic 1.1, `f62` is topic 6.2). On the page it is shown together with its output from a real run on a JDK. To run one yourself you need a JDK, the Java Development Kit, version 11 or newer:

```
cd java-demos/f62
java Demo.java
```

If the console prints `?` instead of symbols such as Θ, run `java -Dfile.encoding=UTF-8 Demo.java`.

## The exercises

There are 66 exercises, every one with a statement, an example, hints and a reference solution. You write a JavaScript function in the box and press **Run tests** (or Ctrl + Enter). The tests run in a Web Worker, which is a background thread of the browser, so an endless loop is stopped after 6 seconds instead of freezing the page. Nothing is uploaded anywhere.

The first 19 exercises, which come from the course and its past exams, also exist as Java files, and their Java and JavaScript solutions were written independently and agree on all tests:

* `java/<id>/Task.java` is the exercise with a `TODO` to fill in.
* `java-solutions/<id>/Task.java` is the same file with the reference solution.

Run one with a JDK 11 or newer, no libraries needed:

```
cd java/reach
java Task.java
```

The other 47 exercises are JavaScript only.

## Changing the lab

All sources are in `src/`. You need Node.js 18 or newer and, because the build runs the Java demos to capture their output, a JDK 11 or newer:

```
node src/build.js              # regenerates index.html (and the generated files in src/)
node src/mkjava.js java-out    # run build.js first; regenerates the Java tasks and checks every reference solution with the JDK
```

Where to edit what:

* `src/shell.html` and `src/style.css` hold the page structure and the look.
* `src/topics.js` builds the topic tabs, the sidebar, the start page and the cheat sheet; the one-line summaries of the topics are in its `GLANCE` table.
* `src/exdata.js` (the first 19 exercises, with Java) and `src/exdata2.js` (the other 47, JavaScript only) define the exercises. The expected answers are computed from the JavaScript reference solution, so a new exercise only needs a statement, a reference solution and a way to generate inputs.
* `src/jsdemos.js` holds the JavaScript programs and `src/jdemo/<id>/Demo.java` the Java ones.
* `src/quiz.js` holds the quiz, `src/content2.js` the past-paper questions, `src/content.js` the theory-side questions and `src/figs1.js` to `src/figs3.js` the diagrams.

The files `src/ex_built.js`, `src/jdemos_built.js` and `src/jsdemos_built.js` are generated by the build; do not edit them.

The course library `tra2017.jar` is not included. The Java files here use plain arrays and `java.util` only.


## Real Java in the browser

The **Program** tab of every topic holds a Java program you can edit and run on the page. It works like this: the page loads CheerpJ (a Java virtual machine written in WebAssembly) from the CheerpJ CDN, and a tiny helper program in `java-runtime/runner.jar` compiles your code with the Eclipse compiler (`ecj.jar`) and runs it. The compiler jar (`ecj.jar`) is downloaded by the GitHub Actions workflow each time the site is deployed, so it is not stored in the repository. `java-runtime/boot.jar` holds the Java core classes (taken from OpenJDK's `java.base`) that the compiler needs, because the browser's Java has no usable module image. The first run downloads about 10 MB of runtime; later runs are quick. The class must be called `Demo`. The course library `tra2017.jar` (package `fi.uef.cs.tra`) is on the class path as well, and the graph topics have a second program that uses it. The helper's source is in `java-runtime/src/Runner.java`.

Real Java only runs on the published site (GitHub Pages) or any web server, not when you double-click `index.html`.
