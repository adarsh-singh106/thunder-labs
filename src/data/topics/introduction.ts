import type { Topic } from '../types'

const introduction: Topic = {
  id: 'introduction',
  title: 'Introduction to JavaScript',
  description: 'Discover why JavaScript was created, how it compares to languages you already know, and what happens when a browser runs your code.',
  icon: '🚀',
  subtopics: [
    {
      id: 'why-javascript-exists',
      title: 'Why JavaScript Exists',
      estimatedMinutes: 5,
      phases: [
        {
          type: 'explain',
          content: `You might wonder why JavaScript even exists when languages like Python and Java were already around. Here's the short version: in 1995, the web was entirely static — just text and images with zero interactivity. Brendan Eich created JavaScript in just 10 days at Netscape to let web pages *do things* in the browser.

Unlike Python, which was designed for general-purpose scripting, or Java, which targeted enterprise applications and "write once, run anywhere" portability, JavaScript was purpose-built for one thing: making web pages interactive. When you click a button, validate a form, or see a dropdown menu — that's JavaScript at work.

Here's what makes JavaScript's story unique:

\`\`\`js
// JavaScript runs directly in your browser — no compiler, no installation
document.getElementById('btn').addEventListener('click', () => {
  alert('Hello from JavaScript!');
});
\`\`\`

Today, JavaScript has grown far beyond its original scope. With Node.js, you can run JavaScript on servers. With React Native, you can build mobile apps. With Electron, you can build desktop apps. It's the only language that runs natively in every web browser on the planet.

If you come from Python, think of JavaScript as a language with similar dynamic typing but designed for event-driven, asynchronous environments. If you come from Java, you'll notice JavaScript borrows some syntax (curly braces, \`for\` loops) but drops the rigid class-based type system in favor of prototypes and flexibility.

The key takeaway: JavaScript wasn't designed to be "the best" language — it was designed to be *the browser's language*. That constraint shaped everything about it, from its single-threaded nature to its quirky type coercion. Understanding this origin story will help you make sense of the "weird" parts you'll encounter throughout this course.`,
        },
        {
          type: 'try',
          starterCode: `// 🧪 Your first JavaScript program!
// JavaScript can run right here in the browser.
// Try modifying the message below.

const greeting = "Hello, ThunderLabs!";
console.log(greeting);

// Unlike Python, you use 'const' or 'let' instead of just a variable name.
// Unlike Java, you don't need to specify a type like 'String'.

const year = 2025;
console.log("JavaScript was created in:", year - 30);

// Try adding your own console.log below:
`,
          expectedOutput: `Hello, ThunderLabs!
JavaScript was created in: 1995`,
        },
        {
          type: 'predict',
          mcq: {
            question: 'What will the following code output?',
            codeSnippet: `console.log(typeof null);`,
            options: [
              { id: 'a', label: '"null"', isCorrect: false },
              { id: 'b', label: '"object"', isCorrect: true },
              { id: 'c', label: '"undefined"', isCorrect: false },
              { id: 'd', label: 'TypeError', isCorrect: false },
            ],
            explanation: `This is one of JavaScript's oldest and most famous bugs! \`typeof null\` returns "object" instead of "null". This dates back to the original implementation where values were stored with a type tag, and the tag for objects was 0 — which happened to be the same as the tag for null. The bug was never fixed because too much existing code depends on this behavior. In Python, \`type(None)\` correctly returns \`<class 'NoneType'>\`, and in Java, calling \`.getClass()\` on null throws a NullPointerException. JavaScript just... calls it an object.`,
            concept: 'typeof null bug',
          },
        },
      ],
    },
    {
      id: 'js-vs-other-languages',
      title: 'JS vs Other Languages',
      estimatedMinutes: 6,
      phases: [
        {
          type: 'explain',
          content: `If you already know Python, Java, C, or C++, you have a massive head start with JavaScript. But you also have some *unlearning* to do, because JavaScript makes fundamentally different choices in several areas.

**Typing: Dynamic but Different**
Like Python, JavaScript is dynamically typed — you don't declare types. But JavaScript goes further with *implicit type coercion*, automatically converting types in ways that can surprise you:

\`\`\`js
// JavaScript coerces types aggressively
console.log("5" - 1);   // 4 (string converted to number)
console.log("5" + 1);   // "51" (number converted to string!)
\`\`\`

In Python, \`"5" - 1\` would throw a TypeError. In Java, it wouldn't compile. JavaScript just... guesses what you meant.

**Compilation vs Interpretation**
Java compiles to bytecode, C/C++ compile to machine code. JavaScript is interpreted (with JIT compilation under the hood). You write it, the browser runs it — no build step required for basic scripts.

**Concurrency Model**
Java uses threads. Python has the GIL. JavaScript is *single-threaded* with an event loop. This means:

\`\`\`js
console.log("First");
setTimeout(() => console.log("Second"), 0);
console.log("Third");
// Output: First, Third, Second — even with 0ms delay!
\`\`\`

**OOP Approach**
Java enforces class-based OOP. Python supports it flexibly. JavaScript uses *prototypal inheritance* under the hood, even though ES6 added a \`class\` syntax that looks like Java. The \`class\` keyword is syntactic sugar — there are no real classes.

**Semicolons and Syntax**
JavaScript borrows C/Java syntax (curly braces, parentheses) but makes semicolons optional through Automatic Semicolon Insertion (ASI). This leads to some truly bizarre edge cases that we'll explore later.

The bottom line: your programming fundamentals transfer perfectly. Loops, conditionals, functions — they all exist. But JavaScript's *behavior* around types, scope, and execution order will catch you off guard if you assume it works like your previous language.`,
        },
        {
          type: 'try',
          starterCode: `// 🧪 Experience JavaScript's type coercion firsthand!
// Compare these results with what Python or Java would do.

// Arithmetic with strings — JS guesses your intent
console.log("10" - 5);     // Subtraction: converts string to number
console.log("10" + 5);     // Addition: converts number to string!
console.log("10" * 2);     // Multiplication: converts string to number
console.log("hello" - 1);  // Can't convert "hello" to a number

// Boolean coercion
console.log(true + true);  // Booleans become numbers
console.log(false == "");  // Both are "falsy"

// Try your own experiments below:
`,
          expectedOutput: `5
105
20
NaN
2
true`,
        },
        {
          type: 'predict',
          mcq: {
            question: 'What does the following expression evaluate to?',
            codeSnippet: `console.log([] + []);`,
            options: [
              { id: 'a', label: '[]', isCorrect: false },
              { id: 'b', label: '""  (empty string)', isCorrect: true },
              { id: 'c', label: '0', isCorrect: false },
              { id: 'd', label: 'NaN', isCorrect: false },
            ],
            explanation: `When you use the + operator with arrays, JavaScript converts both arrays to strings first using their \`.toString()\` method. An empty array's \`.toString()\` returns an empty string \`""\`. So \`[] + []\` becomes \`"" + ""\`, which is \`""\`. In Python, \`[] + []\` would give you a new empty list. In Java, this wouldn't compile at all because + isn't defined for arrays. This is a classic example of JavaScript's aggressive type coercion — it will always try to make an operation work rather than throw an error.`,
            concept: 'Array coercion with + operator',
          },
        },
      ],
    },
    {
      id: 'how-browsers-run-js',
      title: 'How Browsers Run JS',
      estimatedMinutes: 7,
      phases: [
        {
          type: 'explain',
          content: `When you load a webpage, the browser doesn't just "run" your JavaScript immediately. There's a sophisticated pipeline that processes your code, and understanding it will help you debug timing issues, performance problems, and unexpected behavior.

**The JavaScript Engine**
Every major browser has its own JS engine: Chrome has V8, Firefox has SpiderMonkey, Safari has JavaScriptCore. These engines don't just interpret your code line-by-line — they use *Just-In-Time (JIT) compilation* to convert frequently-used code into optimized machine code at runtime.

If you come from Java, think of V8 as a combination of \`javac\` and the JVM, but happening in real-time. If you come from Python, it's like PyPy's JIT but built into every browser.

**The Execution Pipeline**
Your code goes through these stages:

\`\`\`
Source Code → Parser → AST → Interpreter → Bytecode → JIT Compiler → Machine Code
\`\`\`

1. The **parser** reads your code and builds an Abstract Syntax Tree (AST)
2. The **interpreter** (Ignition in V8) converts the AST to bytecode for fast startup
3. The **JIT compiler** (TurboFan in V8) optimizes "hot" functions into machine code

**The Call Stack and Event Loop**
JavaScript is single-threaded — it has one call stack. When you call a function, it's pushed onto the stack. When it returns, it's popped off. But what about async operations like \`setTimeout\` or \`fetch\`?

\`\`\`js
console.log("Start");
setTimeout(() => console.log("Timeout"), 0);
Promise.resolve().then(() => console.log("Promise"));
console.log("End");
// Start → End → Promise → Timeout
\`\`\`

The browser handles async work through the **event loop**: async callbacks go to a queue, and the event loop only processes them when the call stack is empty. Promises use a special *microtask queue* that has higher priority than the regular *macrotask queue* (where \`setTimeout\` callbacks go).

This single-threaded + event-loop model is radically different from Java's multithreading or Python's \`asyncio\`. It's the reason JavaScript feels so different when handling asynchronous code.`,
        },
        {
          type: 'try',
          starterCode: `// 🧪 Watch the event loop in action!
// Predict the order, then run the code.

console.log("1: Synchronous - first");

setTimeout(() => {
  console.log("2: setTimeout - macrotask");
}, 0);

Promise.resolve().then(() => {
  console.log("3: Promise - microtask");
});

console.log("4: Synchronous - last");

// The order reveals how JavaScript's event loop prioritizes:
// 1. Synchronous code (call stack)
// 2. Microtasks (Promises)
// 3. Macrotasks (setTimeout, setInterval)
`,
          expectedOutput: `1: Synchronous - first
4: Synchronous - last
3: Promise - microtask
2: setTimeout - macrotask`,
        },
        {
          type: 'predict',
          mcq: {
            question: 'What is the output of this code?',
            codeSnippet: `for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}`,
            options: [
              { id: 'a', label: '0, 1, 2', isCorrect: false },
              { id: 'b', label: '3, 3, 3', isCorrect: true },
              { id: 'c', label: 'undefined, undefined, undefined', isCorrect: false },
              { id: 'd', label: '0, 0, 0', isCorrect: false },
            ],
            explanation: `This is one of the most classic JavaScript interview questions. The \`var\` keyword creates a function-scoped (not block-scoped) variable, so there's only ONE \`i\` variable shared across all iterations. By the time the \`setTimeout\` callbacks execute (after the loop finishes), \`i\` has already been incremented to 3. All three callbacks reference the same \`i\`, so they all print 3. If you used \`let\` instead of \`var\`, each iteration would get its own block-scoped \`i\`, and the output would be 0, 1, 2. In Python, a similar closure issue exists with lambdas in loops, but Python's \`for\` loop variable behaves differently with regard to scope.`,
            concept: 'var scoping with closures and event loop',
          },
        },
      ],
    },
  ],
}

export default introduction
