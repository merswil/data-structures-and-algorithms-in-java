# Data Structures and Algorithms in Java

An interactive study lab for the course **Data Structures and Algorithms II** at the University of Eastern Finland (UEF). It teaches every algorithm of the course, one topic at a time, and lets you practise in the browser: you can step through each algorithm, run and edit a small program, write your own solutions that are checked by hidden tests, answer questions from past exams, and sit two timed sample exams.

**Live site:** https://merswil.github.io/data-structures-and-algorithms-in-java/

The whole lab is one static file, `index.html`. It needs no server, no installation and no account, so you can also just double-click the file and use it offline.

## What is inside

The course is split into 23 topics in six subjects: Complexity (1.1 to 1.5), Recursion and graphs (2.1 to 2.4), Paths, trees and search (3.1 to 3.5), Matching, flow and design (4.1 to 4.3), Strings (5.1 to 5.4) and External memory (6.1 and 6.2). Every topic is one page that you scroll from top to bottom, with these sections in order:

| Section | What you get |
|---|---|
| Theory | The idea explained in plain words, with a diagram beside it on wide screens. |
| Visual lab | A stepper that runs the algorithm one step at a time. Press Next, Back or Play; most labs let you change the input. |
| Java programs | Real Java that runs in the page: edit it, press Run (or Ctrl + Enter) and read the output. Topics that use the course library (`fi.uef.cs.tra`) also have a version written with it. |
| Exercises | Java methods you write yourself, compiled and tested in the page, with hints and a reference solution. |
| Questions | Worked questions with full solutions, and real questions from past papers. |
| Quiz | Multiple-choice questions that tell you at once whether you are right, and why. |

The Java boxes are small code editors: syntax colours, auto-complete (including the course library: type `v.` to see the Vertex methods), line numbers, automatic indentation and brackets, and live hints about typical mistakes. Around the topics there are a cheat sheet, a list of all code exercises, the complete quiz, all past exam questions and two timed sample exams. The layout scales with the width of the window, so text, diagrams and boxes grow together on large screens. A dark theme is the default and a button in the top bar switches to a light one. Your progress is saved in your own browser.

## Publish it on GitHub Pages (free)

GitHub Pages is GitHub's free hosting for static websites. In the repository open **Settings → Pages**. Under **Build and deployment** you have two choices:

* **Source: GitHub Actions.** The included workflow `.github/workflows/pages.yml` publishes the site on every push to `main`. Set this option *before* your first push, or re-run the workflow afterwards (Actions tab, open the failed run, **Re-run all jobs**), because a run that starts before Pages is enabled fails.
* **Source: Deploy from a branch**, branch `main`, folder `/ (root)`. No workflow is needed.

After a minute or two the site is live at `https://YOUR-USER-NAME.github.io/REPOSITORY-NAME/`. To update it later, change the files and run `git add -A`, `git commit -m "update"` and `git push`.

## Real Java in the browser

The page runs Java with CheerpJ, a Java virtual machine that runs in WebAssembly, and compiles your code with the Eclipse compiler (ECJ). The files for this live in `java-runtime/`:

* `runner.jar` compiles and runs the code; its source is `java-runtime/src/Runner.java`.
* `boot.jar` holds the core Java classes the compiler needs (the browser has no JDK module image).
* `tra2017.jar` is the course library `fi.uef.cs.tra` (graphs, trees, lists, queues).
* `ecj.jar` is downloaded from Maven Central by the workflow `.github/workflows/pages.yml` when the site is published, so it is not stored in the repository.

The first run downloads the runtime (a few seconds); later runs are quick. A class must be called `Demo` in the program boxes, and the code uses Java 8 syntax. Opening `index.html` as a file works for reading, but running Java needs the published site (or any web server) because the browser loads the jars over HTTP.

## The programs

Every topic's program is a plain file in `java-demos/<id>/Demo.java`, where `<id>` is the topic code (`f11` is topic 1.1, `f62` is topic 6.2); topics with a library version also have `Tra.java`. To run one yourself you need a JDK (version 11 or newer):

```
cd java-demos/f23
java -cp ../../java-runtime/tra2017.jar Tra.java
```

## The exercises

There are 72 exercises, each with a statement, an example, hints, a reference solution and hidden tests (952 in total). You write a Java method and press **Run tests** (or Ctrl + Enter); the page wraps your method in a test harness, compiles it and runs it. The graph exercises receive their graph as a course-library object (`DiGraph` or `Graph`, with `Vertex` and `Edge`), exactly as in the course.

Every exercise also exists as a file you can run on your own machine:

* `java/<id>/Task.java` is the exercise with a `TODO` to fill in.
* `java-solutions/<id>/Task.java` is the same file with the reference solution.

```
cd java/reach
java -cp ../../java-runtime/tra2017.jar Task.java
```

(Exercises that do not use the library run with plain `java Task.java`.)

## Changing the lab

All sources are in `src/`. You need Node.js 18 or newer and, because the build runs the Java demos to capture their output, a JDK 11 or newer:

```
node src/build.js              # regenerates index.html (and the generated files in src/)
node src/mkjava.js java-out    # run build.js first; regenerates the Java tasks and checks every reference solution with the JDK
```

Where to edit what:

* `src/shell.html`, `src/style.css` and `src/design.css` hold the page structure and the look.
* `src/topics.js` builds the topic pages, the sidebar, the start page and the cheat sheet; `src/design.css` is the layer that scales the layout with the screen.
* `src/exdata.js` and `src/exdata2.js` define the exercises (statement, example, hints, tests); `src/exjava.js` and `src/exgraph.js` hold the Java reference solutions (the graph ones are written with the course library), and `src/javatask.js` wraps a method in its test harness.
* `src/jdemo/<id>/Demo.java` and `Tra.java` are the Java programs; the build runs them with a JDK to store their output.
* `src/quiz.js` holds the quiz, `src/content2.js` the past-paper questions, `src/content.js` the theory-side questions and `src/figs1.js` to `src/figs3.js` the diagrams.

The files `src/ex_built.js` and `src/jdemos_built.js` are generated by the build; do not edit them.
