import type { Topic } from '../types'

const variables: Topic = {
  id: 'variables',
  title: 'Variables & Declarations',
  description: 'Master the differences between var, let, and const — and understand hoisting and the temporal dead zone that trip up even experienced developers.',
  icon: '📦',
  subtopics: [
    {
      id: 'var-let-const',
      title: 'var, let & const',
      estimatedMinutes: 7,
      phases: [
        {
          type: 'explain',
          content: `JavaScript gives you three ways to declare variables: \`var\`, \`let\`, and \`const\`. If you're coming from Python (which only has bare assignment) or Java (which uses type declarations), this is your first "JavaScript is different" moment.

**\`var\` — The Legacy Keyword**
\`var\` has been in JavaScript since day one. It's *function-scoped*, meaning it's visible throughout the entire function it's declared in — not just the block (like an \`if\` or \`for\`):

\`\`\`js
function example() {
  if (true) {
    var x = 10;
  }
  console.log(x); // 10 — x "leaks" out of the if block!
}
\`\`\`

In Java or C++, this would be a compile error — \`x\` would be scoped to the \`if\` block. In Python, variables inside \`if\` blocks are also accessible outside (similar to \`var\`), but Python doesn't have the hoisting behavior that makes \`var\` truly dangerous.

**\`let\` — The Modern Variable**
\`let\` (introduced in ES6/2015) is *block-scoped*, meaning it only exists within the \`{}\` where it's declared. This matches the behavior you'd expect from Java or C++:

\`\`\`js
if (true) {
  let y = 20;
}
console.log(y); // ReferenceError: y is not defined
\`\`\`

**\`const\` — The Immutable Binding**
\`const\` works like \`let\` (block-scoped) but the binding cannot be reassigned. Crucially, this does NOT mean the *value* is immutable:

\`\`\`js
const arr = [1, 2, 3];
arr.push(4);        // ✅ This works! The array itself is mutable.
arr = [5, 6, 7];    // ❌ TypeError: Assignment to constant variable.
\`\`\`

This is different from Java's \`final\`, which also prevents reassignment but similarly allows mutation of objects. Python doesn't have a built-in constant — convention uses ALL_CAPS names.

**The Rule**: Default to \`const\`. Use \`let\` when you need to reassign. Never use \`var\` in modern code.`,
        },
        {
          type: 'try',
          starterCode: `// 🧪 Experiment with var, let, and const

// 1. var is function-scoped (leaks out of blocks)
if (true) {
  var leaked = "I escaped the if block!";
}
console.log(leaked); // Works with var

// 2. let is block-scoped (stays in its block)
if (true) {
  let contained = "I stay inside!";
  console.log(contained);
}
// console.log(contained); // Uncomment to see ReferenceError

// 3. const prevents reassignment, not mutation
const colors = ["red", "green"];
colors.push("blue"); // Mutation is OK
console.log(colors);

// Try uncommenting this:
// colors = ["yellow"]; // TypeError!

// 4. const with primitives — truly immutable
const PI = 3.14159;
console.log("PI is:", PI);
// PI = 3; // Uncomment to see TypeError
`,
          expectedOutput: `I escaped the if block!
I stay inside!
["red","green","blue"]
PI is: 3.14159`,
        },
        {
          type: 'predict',
          mcq: {
            question: 'What happens when this code runs?',
            codeSnippet: `const obj = { name: "Thunder" };
obj.name = "Lightning";
console.log(obj.name);`,
            options: [
              { id: 'a', label: 'TypeError: Assignment to constant variable', isCorrect: false },
              { id: 'b', label: '"Thunder"', isCorrect: false },
              { id: 'c', label: '"Lightning"', isCorrect: true },
              { id: 'd', label: 'undefined', isCorrect: false },
            ],
            explanation: `\`const\` prevents *reassignment of the binding*, not *mutation of the value*. You can't do \`obj = { name: "new" }\` (that reassigns the variable), but you CAN do \`obj.name = "Lightning"\` (that mutates the object the variable points to). Think of \`const\` as locking which address the variable points to, not locking the contents at that address. This is the same behavior as Java's \`final\` keyword for object references. Python has no equivalent — you'd use naming conventions like ALL_CAPS to signal "don't reassign this."`,
            concept: 'const prevents reassignment, not mutation',
          },
        },
      ],
    },
    {
      id: 'hoisting-explained',
      title: 'Hoisting Explained',
      estimatedMinutes: 8,
      phases: [
        {
          type: 'explain',
          animationKey: 'HoistingAnim',
          content: `Hoisting is one of JavaScript's most confusing concepts, and it has no direct equivalent in Python, Java, or C++. Here's what actually happens: before your code runs, the JavaScript engine makes a first pass through your code and "moves" all declarations to the top of their scope. But *only* the declarations — not the assignments.

**\`var\` Hoisting — Declared but Undefined**
With \`var\`, the declaration is hoisted but the value assignment stays in place:

\`\`\`js
console.log(x); // undefined (not a ReferenceError!)
var x = 5;
console.log(x); // 5

// The engine sees this as:
// var x;           ← declaration hoisted
// console.log(x);  ← x exists but is undefined
// x = 5;           ← assignment stays here
// console.log(x);
\`\`\`

In Python, referencing a variable before assignment throws a \`NameError\`. In Java, it's a compile-time error. JavaScript just silently gives you \`undefined\`.

**\`let\` and \`const\` Hoisting — The Temporal Dead Zone**
\`let\` and \`const\` ARE hoisted (the engine knows about them), but they're placed in a "Temporal Dead Zone" (TDZ) from the start of the block until the declaration line. Accessing them in the TDZ throws a ReferenceError:

\`\`\`js
console.log(y); // ReferenceError: Cannot access 'y' before initialization
let y = 10;
\`\`\`

**Function Hoisting — Fully Hoisted**
Function *declarations* (not expressions) are fully hoisted — both the name AND the body:

\`\`\`js
greet(); // "Hello!" — works because the entire function is hoisted
function greet() { console.log("Hello!"); }

sayBye(); // TypeError: sayBye is not a function
var sayBye = function() { console.log("Bye!"); };
// Only the var declaration is hoisted, not the function assignment
\`\`\`

Understanding hoisting is critical for debugging JavaScript. When you see \`undefined\` where you expected a value, or a ReferenceError where you expected \`undefined\`, hoisting is almost always the reason.`,
        },
        {
          type: 'try',
          starterCode: `// 🧪 Watch hoisting in action!

// 1. var hoisting — no error, just undefined
console.log("a is:", a);
var a = 42;
console.log("a is now:", a);

// 2. Function declaration hoisting — fully hoisted
console.log("multiply(3, 4):", multiply(3, 4));

function multiply(x, y) {
  return x * y;
}

// 3. Function expression with var — only var is hoisted
try {
  console.log("add:", add(2, 3));
} catch (e) {
  console.log("Error calling add:", e.message);
}
var add = function(x, y) { return x + y; };

// 4. After assignment, it works fine
console.log("add after assignment:", add(2, 3));
`,
          expectedOutput: `a is: undefined
a is now: 42
multiply(3, 4): 12
Error calling add: add is not a function
add after assignment: 5`,
        },
        {
          type: 'predict',
          mcq: {
            question: 'What will this code output?',
            codeSnippet: `var x = 1;
function foo() {
  console.log(x);
  var x = 2;
}
foo();`,
            options: [
              { id: 'a', label: '1', isCorrect: false },
              { id: 'b', label: '2', isCorrect: false },
              { id: 'c', label: 'undefined', isCorrect: true },
              { id: 'd', label: 'ReferenceError', isCorrect: false },
            ],
            explanation: `This is a classic hoisting trap. Inside \`foo()\`, the local \`var x = 2\` declaration is hoisted to the top of the function scope. So the engine sees: \`var x; console.log(x); x = 2;\`. The local \`x\` *shadows* the global \`x\`, and at the point of the \`console.log\`, the local \`x\` has been declared but not yet assigned — so it's \`undefined\`. This would never happen in Python or Java because they don't silently hoist variable declarations. It's one of the strongest arguments for using \`let\`/\`const\` instead of \`var\`.`,
            concept: 'Variable hoisting shadows outer scope',
          },
        },
      ],
    },
    {
      id: 'temporal-dead-zone',
      title: 'Temporal Dead Zone',
      estimatedMinutes: 6,
      phases: [
        {
          type: 'explain',
          content: `The Temporal Dead Zone (TDZ) is the period between entering a scope and the point where a \`let\` or \`const\` variable is declared. During this period, the variable exists (it's been hoisted) but you cannot access it — any attempt throws a ReferenceError.

The TDZ exists to catch bugs that \`var\` hoisting hides. Consider this:

\`\`\`js
// With var — silently broken
console.log(name); // undefined (bug hidden!)
var name = "ThunderLabs";

// With let — immediately caught
console.log(name); // ReferenceError: Cannot access 'name' before initialization
let name = "ThunderLabs";
\`\`\`

**Why "Temporal"?**
The TDZ is based on *time of execution*, not *position in code*. A variable is in the TDZ from the moment execution enters its scope until the declaration statement is actually executed:

\`\`\`js
function example() {
  // TDZ for 'value' starts here...
  console.log(typeof value); // ReferenceError!
  // ...TDZ continues...
  let value = 42; // TDZ ends here
  console.log(value); // 42
}
\`\`\`

**TDZ with \`typeof\`**
Here's a surprising detail: \`typeof\` normally returns \`"undefined"\` for undeclared variables, but it throws a ReferenceError for variables in the TDZ:

\`\`\`js
console.log(typeof undeclaredVar);  // "undefined" — no error
console.log(typeof tdzVar);         // ReferenceError!
let tdzVar = "hello";
\`\`\`

This distinction matters: the engine *knows* \`tdzVar\` exists (it's been hoisted), it just refuses to let you access it yet. An undeclared variable is simply unknown, so \`typeof\` safely returns \`"undefined"\`.

If you're from Python, think of it this way: Python raises \`UnboundLocalError\` if you reference a local variable before assignment inside a function — the TDZ is JavaScript's version of the same idea, but formalized and applied to block scope.

If you're from Java, the TDZ is similar to how Java requires definite assignment — you can't use a local variable that might not have been initialized.`,
        },
        {
          type: 'try',
          starterCode: `// 🧪 Explore the Temporal Dead Zone

// 1. typeof with undeclared variables — safe
console.log("typeof undeclaredVar:", typeof undeclaredVar);

// 2. TDZ in action with let
try {
  console.log(secret);
} catch (e) {
  console.log("TDZ caught:", e.message);
}
let secret = "⚡ You found me!";
console.log("After declaration:", secret);

// 3. TDZ applies per-block
{
  // New TDZ for 'block_var' starts here
  // console.log(block_var); // Would throw ReferenceError
  let block_var = "I'm block-scoped!";
  console.log(block_var);
}

// 4. const also has a TDZ
try {
  console.log(CONSTANT);
} catch (e) {
  console.log("const TDZ:", e.message);
}
const CONSTANT = 100;
console.log("CONSTANT:", CONSTANT);
`,
          expectedOutput: `typeof undeclaredVar: undefined
TDZ caught: Cannot access 'secret' before initialization
After declaration: ⚡ You found me!
I'm block-scoped!
const TDZ: Cannot access 'CONSTANT' before initialization
CONSTANT: 100`,
        },
        {
          type: 'predict',
          mcq: {
            question: 'What happens when this code runs?',
            codeSnippet: `let x = x + 1;
console.log(x);`,
            options: [
              { id: 'a', label: 'NaN', isCorrect: false },
              { id: 'b', label: 'undefined', isCorrect: false },
              { id: 'c', label: '1', isCorrect: false },
              { id: 'd', label: 'ReferenceError', isCorrect: true },
            ],
            explanation: `This is a subtle TDZ trap. In the statement \`let x = x + 1\`, the right side \`x + 1\` is evaluated *before* the assignment completes. At that point, \`x\` is in the TDZ — it's been hoisted and the engine knows about it, but the declaration hasn't finished executing yet. So reading \`x\` on the right side throws a ReferenceError. If this were \`var x = x + 1\`, the result would be \`NaN\` because \`var x\` is hoisted as \`undefined\`, and \`undefined + 1\` is \`NaN\`. This is the TDZ protecting you from a bug that \`var\` would silently allow.`,
            concept: 'Self-referential TDZ',
          },
        },
      ],
    },
  ],
}

export default variables
