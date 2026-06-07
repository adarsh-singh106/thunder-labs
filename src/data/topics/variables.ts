import type { Topic } from '../types'

const variables: Topic = {
  id: 'variables',
  title: 'Variables & Scope',
  description: 'Understand how JavaScript allocates memory dynamically, block scoping, and the infamous Temporal Dead Zone.',
  icon: 'Box',
  subtopics: [
    {
      id: 'dynamic-typing',
      title: 'The Origin of Variables',
      estimatedMinutes: 5,
      phases: [
        {
          type: 'explain',
          content: `Computer memory (RAM) is just a massive sequence of 0s and 1s.

If the memory holds \`01001000\`, the computer has absolutely no idea what that means. It could be the number 72, the character 'H', or a boolean.

In languages like Java or C++, you have to explicitly tell the computer what type of data the variable will hold *before* you use it.
\`int score = 72;\`

But Brendan Eich was designing JavaScript for web designers, not kernel developers. He made a controversial decision: **Dynamic Typing**. 
In JavaScript, you just declare a variable, assign it *anything*, and the JavaScript engine figures out the type at runtime.

\`\`\`lab
// Dynamic typing in action!
let mystery = 72;
console.log("Starts as:", typeof mystery);

mystery = "Hello World"; // We just flipped the type entirely!
console.log("Now it is:", typeof mystery);
\`\`\`
`,
        },
        {
          type: 'try',
          challenges: [
            {
              id: 'var-1',
              type: 'fill-blanks',
              instruction: 'Fill in the blanks to correctly identify JavaScript\'s typing system.',
              blankTask: {
                template: "JavaScript uses ____ typing, meaning types are determined at ____, unlike C++ which requires explicit declarations.",
                answers: ['dynamic', 'runtime'],
                options: ['dynamic', 'runtime', 'static', 'compile']
              },
              hint: "Types can change on the fly, and the engine figures it out when the code executes.",
              explanation: "Dynamic typing makes JavaScript flexible but also prone to type-related bugs if you aren't careful."
            }
          ]
        },
        {
          type: 'predict',
          mcqs: [
            {
              question: 'Why did the creator of JavaScript choose dynamic typing over static typing?',
              codeSnippet: ``,
              options: [
                { id: 'a', label: 'It makes the code run faster.', isCorrect: false },
                { id: 'b', label: 'To make the language forgiving and accessible for web designers who weren\'t professional programmers.', isCorrect: true },
                { id: 'c', label: 'Because it takes less memory.', isCorrect: false },
                { id: 'd', label: 'It was a limitation of 1995 hardware.', isCorrect: false },
              ],
              explanation: `JavaScript was designed as a "glue" language for amateurs and designers. Forcing them to learn complex static type systems would have killed adoption.`,
              concept: 'Dynamic Typing Origins',
            }
          ],
        },
      ],
    },
    {
      id: 'var-let-const',
      title: 'const vs let vs var',
      estimatedMinutes: 8,
      phases: [
        {
          type: 'explain',
          content: `JavaScript has three ways to declare variables. 

### 1. \`const\` (The Default)
\`const\` declares a block-scoped variable with a constant reference.

1. **Scope (Block Scope):** Only accessible within the \`{ ... }\` block in which it is defined.
2. **Reassignment (Banned):** Cannot be reassigned a new value after its initial assignment. This throws a TypeError.
3. **Initialization (Mandatory):** You must assign a value the exact moment you declare it.
4. **Mutability (Allowed):** \`const\` only locks the *reference*. If the \`const\` holds an object or array, its internal contents CAN still be mutated!

\`\`\`lab
const config = { port: 8080 };
// config = {}; // TypeError! Reassignment is banned.

// BUT wait... the object INSIDE the const can still be mutated!
config.port = 3000; 
console.log("Const object mutated!", config.port);
\`\`\`

### 2. \`let\` (The Mutator)
\`let\` declares a block-scoped variable that CAN be reassigned.

1. **Scope (Block Scope):** Only accessible within the \`{ ... }\` block.
2. **Reassignment (Allowed):** Can be updated or reassigned at any time.
3. **Initialization (Optional):** If not initialized immediately, it defaults to the value \`undefined\`.
4. **Hoisting (TDZ):** It is hoisted to the top of the block, but placed in the Temporal Dead Zone until initialized.

\`\`\`lab
let score; // Initialization is optional (score is currently 'undefined')
score = 10;
score = 20; // Reassignment works perfectly!
\`\`\`

\`\`\`animation
ScopeAnim
\`\`\`

### 3. \`var\` (The Legacy Nightmare)
\`var\` declares a function-scoped variable that can be reassigned and redeclared. Its use is discouraged in modern JavaScript.

1. **Scope (Function Scope):** It ignores block boundaries entirely! It bleeds out into the surrounding function.
2. **Reassignment & Redeclaration (Allowed):** You can completely redeclare the exact same variable name twice without an error, causing massive logical bugs.
3. **Hoisting (undefined):** It is hoisted to the top and initialized with \`undefined\`. You can access it before it's declared without the app crashing.

> [!WARNING]
> Never use \`var\` in modern code. It causes severe bugs because its scope is too wide, and it silently allows you to redeclare variables.

\`\`\`lab
if (true) {
  var leak = "I leaked out of the block!";
}
// This works because 'var' ignores the {} block!
console.log(leak); 
\`\`\`
`,
        },
        {
          type: 'try',
          challenges: [
            {
              id: 'var-2',
              type: 'code',
              instruction: 'Fix the leaky code. The hacker variable is leaking out of the if-block because it uses `var`. Change it to the correct block-scoped keyword that allows reassignment.',
              codeTask: {
                starterCode: 'let user = "admin";\n\nif (true) {\n  var user = "hacker"; // Fix this line\n}\n\nconsole.log(user);\n',
                testCode: `if (!output.some(l => l.includes('admin'))) throw new Error('TEST_FAIL: The user was overwritten! Change var to let to keep it contained in the block.');`
              },
              hint: "Use `let` instead of `var` to contain the variable inside the `{}` block.",
              explanation: "`let` respects the `{}` block boundary. By changing it to `let`, the inner `user` becomes a completely separate, temporary variable that disappears when the block ends."
            }
          ]
        },
        {
          type: 'predict',
          mcqs: [
            {
              question: 'Which of the following is true about `const`?',
              codeSnippet: `const arr = [1, 2];\narr.push(3);`,
              options: [
                { id: 'a', label: 'It throws an error because const makes the value completely immutable.', isCorrect: false },
                { id: 'b', label: 'It works! `const` prevents variable reassignment, but it does NOT prevent mutating the contents of an object or array.', isCorrect: true },
                { id: 'c', label: 'It creates a globally scoped variable.', isCorrect: false },
                { id: 'd', label: 'It requires `var` as a fallback in older browsers.', isCorrect: false },
              ],
              explanation: `\`const\` only locks the memory reference. It guarantees that the variable name will always point to the same array in memory, but the array itself is perfectly happy to change its internal contents.`,
              concept: 'Const mutability',
            }
          ],
        },
      ],
    },
    {
      id: 'hoisting-tdz',
      title: 'Hoisting & The Temporal Dead Zone',
      estimatedMinutes: 8,
      phases: [
        {
          type: 'explain',
          content: `JavaScript engines read your code in two passes. First, they scan for declarations. Second, they execute the code.

This scanning process causes **Hoisting**—moving declarations to the top of their scope.

**The \`var\` Hoisting Bug**
When \`var\` is hoisted, it is initialized with the value \`undefined\`.

\`\`\`lab
console.log(ghost); // Prints undefined! No error!
var ghost = "Boo!";
\`\`\`
This is horrible. Accessing a variable before it's assigned shouldn't return \`undefined\`, it should crash!

**The Temporal Dead Zone (TDZ)**
To fix this, ES6 introduced the Temporal Dead Zone for \`let\` and \`const\`. 

They are *also* hoisted, but they are NOT initialized. They sit in a "dead zone" from the top of the block until the line of code where they are declared. If you try to touch them while they are in the dead zone, the engine throws a fatal ReferenceError.

\`\`\`animation
HoistingAnim
\`\`\`

> [!TIP]
> This is a good thing! The TDZ catches bugs instantly by crashing, whereas \`var\` hides bugs by silently returning \`undefined\`.
`,
        },
        {
          type: 'try',
          challenges: [
            {
              id: 'var-3',
              type: 'fill-blanks',
              instruction: 'Select the correct hoisting behavior for each keyword.',
              blankTask: {
                template: "`var` is hoisted and initialized as ____. `let` is hoisted but placed in the ____.",
                answers: ['undefined', 'TDZ'],
                options: ['undefined', 'TDZ', 'null', 'global']
              },
              hint: "var gives you a default 'empty' value, let throws you into the dead zone.",
              explanation: "Because `var` initializes to `undefined`, you can read it before it's defined without crashing. `let` and `const` deliberately crash to protect you."
            }
          ]
        },
        {
          type: 'predict',
          mcqs: [
            {
              question: 'What happens when you run this code?',
              codeSnippet: `console.log(myVar);\nlet myVar = 10;`,
              options: [
                { id: 'a', label: 'It prints undefined.', isCorrect: false },
                { id: 'b', label: 'It prints 10.', isCorrect: false },
                { id: 'c', label: 'It throws a ReferenceError because myVar is in the Temporal Dead Zone.', isCorrect: true },
                { id: 'd', label: 'It throws a TypeError.', isCorrect: false },
              ],
              explanation: `Even though \`let\` is hoisted, it remains uninitialized in the TDZ. Attempting to access it before the declaration line triggers a ReferenceError.`,
              concept: 'Temporal Dead Zone',
            }
          ],
        },
      ],
    }
  ],
}

export default variables
