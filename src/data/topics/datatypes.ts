import type { Topic } from '../types'

const datatypes: Topic = {
  id: 'datatypes',
  title: 'Data Types & Memory',
  description: 'Master the 7 primitives, the typeof operator bug, and the critical difference between Pass-by-Value and Pass-by-Reference.',
  icon: 'Database',
  subtopics: [
    {
      id: 'primitives',
      title: 'The 7 Primitives',
      estimatedMinutes: 6,
      phases: [
        {
          type: 'explain',
          content: `In JavaScript, every value is either a **Primitive** or an **Object**.

Primitives are the fundamental, base-level data types. They are completely **immutable** (cannot be changed once created). A variable holding a primitive stores the actual value directly in memory.

There are exactly 7 primitives:
1. \`string\`: Text data (\`"Hello"\`).
2. \`number\`: All numbers, integers and floats (\`42\`, \`3.14\`).
3. \`boolean\`: True or false (\`true\`).
4. \`undefined\`: The engine's default state of emptiness. If you don't assign a value, it is \`undefined\`.
5. \`null\`: The developer's intentional state of emptiness. You assign this to explicitly say "no value exists here".
6. \`bigint\`: For incredibly massive numbers that exceed the 64-bit safe limit (\`9007199254740991n\`).
7. \`symbol\`: Guaranteed-unique, anonymous identifiers.

\`\`\`lab
let explicitEmpty = null;
let implicitEmpty; // undefined by default

console.log("null:", explicitEmpty);
console.log("undefined:", implicitEmpty);

let unique1 = Symbol('id');
let unique2 = Symbol('id');
// Even though they have the same description, they are entirely unique!
console.log("Are symbols equal?", unique1 === unique2); 
\`\`\`
`,
        },
        {
          type: 'try',
          challenges: [
            {
              id: 'dt-1',
              type: 'fill-blanks',
              instruction: 'Select the correct primitive types.',
              blankTask: {
                template: "The engine sets uninitialized variables to ____. If a developer wants to explicitly clear a value, they use ____.",
                answers: ['undefined', 'null'],
                options: ['undefined', 'null', '0', 'false', '""']
              },
              hint: "Undefined is automatic, null is manual.",
              explanation: "`undefined` means the variable was declared but never touched. `null` is an explicit assignment meaning 'nothing'."
            }
          ]
        },
        {
          type: 'predict',
          mcqs: [
            {
              question: 'Which of the following is NOT one of the 7 primitives?',
              codeSnippet: ``,
              options: [
                { id: 'a', label: 'Array', isCorrect: true },
                { id: 'b', label: 'BigInt', isCorrect: false },
                { id: 'c', label: 'Symbol', isCorrect: false },
                { id: 'd', label: 'Boolean', isCorrect: false },
              ],
              explanation: `An Array is NOT a primitive. In JavaScript, an Array is just a specialized Object. It is passed by reference, not by value.`,
              concept: 'Primitive Types',
            }
          ],
        },
      ],
    },
    {
      id: 'typeof-quirks',
      title: 'The typeof Operator & The Null Bug',
      estimatedMinutes: 5,
      phases: [
        {
          type: 'explain',
          content: `To figure out what type of data a variable holds at runtime, use the \`typeof\` operator.

It works perfectly for 6 of the 7 primitives... but it has one of the most famous bugs in programming history.

\`\`\`lab
console.log(typeof "Hello"); // "string"
console.log(typeof 42);      // "number"
console.log(typeof true);    // "boolean"
console.log(typeof undefined); // "undefined"

// AND NOW, THE BUG:
console.log(typeof null); // "object" ???
\`\`\`

Wait, why does \`typeof null\` return \`"object"\` when null is explicitly a primitive? 

In the original 10-day sprint to build JavaScript in 1995, Brendan Eich used a 32-bit system to store values. The first 3 bits indicated the type. The type tag for "object" was \`000\`. 
The \`null\` pointer just happened to be all zeros (\`0000...\`), so the engine accidentally read its first 3 bits and categorized it as an object!

> [!WARNING]
> This bug was discovered too late. Millions of websites relied on this buggy behavior. Fixing it now would break the internet, so the bug is permanently frozen into the JavaScript specification!
`,
        },
        {
          type: 'try',
          challenges: [
            {
              id: 'dt-2',
              type: 'code',
              instruction: 'Fix the type checker. Since `typeof null` is broken, write an exact check to handle `null`.',
              codeTask: {
                starterCode: 'let data = null;\n\n// We want to print "It is null" if data is null\nif (typeof data === "object") {\n  console.log("It is an object");\n}\n',
                testCode: `if (!output.some(l => l.includes('It is null'))) throw new Error('TEST_FAIL: Use === null to check for null explicitly.');`
              },
              hint: "Don't use `typeof`. Just use `data === null`.",
              explanation: "Because `typeof null` returns 'object', the only safe way to check if a value is strictly null is to use the strict equality operator `=== null`."
            }
          ]
        },
        {
          type: 'predict',
          mcqs: [
            {
              question: 'Why doesn\'t the TC39 committee (the people who manage JS) just fix the `typeof null` bug?',
              codeSnippet: ``,
              options: [
                { id: 'a', label: 'Because it would break the backward compatibility of the web, crashing millions of older websites that rely on the bug.', isCorrect: true },
                { id: 'b', label: 'Because null actually IS an object under the hood.', isCorrect: false },
                { id: 'c', label: 'It is impossible to fix in C++.', isCorrect: false },
                { id: 'd', label: 'Brendan Eich refuses to let them change it.', isCorrect: false },
              ],
              explanation: `The golden rule of web development is "Don't Break the Web." Once a feature ships and is used globally, it cannot be changed, even if it is a blatant error.`,
              concept: 'Backward compatibility',
            }
          ],
        },
      ],
    },
    {
      id: 'value-vs-reference',
      title: 'Value vs. Reference (The Memory Model)',
      estimatedMinutes: 8,
      phases: [
        {
          type: 'explain',
          content: `This is the most critical concept in all of JavaScript. It divides the entire language in half.

**1. Primitives are Passed by Value (The Stack)**
When you assign a primitive to a new variable, the engine literally **copies the actual value**. They are entirely independent.

\`\`\`lab
let a = 10;
let b = a; // Copies the value 10 into b

b = 20; // Only changes b
console.log("a is:", a); // 10 (Safe!)
\`\`\`

**2. Objects are Passed by Reference (The Heap)**
Objects (including Arrays and Functions) are massive, so they are stored in the "Heap" memory. When you assign an object to a new variable, the engine DOES NOT copy the object. It only copies the **memory address (the reference pointer)**.

Both variables now point to the exact same object in memory!

\`\`\`lab
let obj1 = { score: 10 };
let obj2 = obj1; // Copies the REFERENCE, not the object!

// If we change obj2, obj1 is also changed!
obj2.score = 99; 

console.log("obj1 score is:", obj1.score); // 99 !!!
\`\`\`

Watch exactly how this happens in the engine's memory:

\`\`\`animation
MemoryModelAnim
\`\`\`
`,
        },
        {
          type: 'try',
          challenges: [
            {
              id: 'dt-3',
              type: 'fill-blanks',
              instruction: 'Fill in the blanks regarding JavaScript memory allocation.',
              blankTask: {
                template: "Primitives are stored and copied by ____. Arrays and Objects are stored and copied by ____, meaning multiple variables can point to the same memory address.",
                answers: ['value', 'reference'],
                options: ['value', 'reference', 'pointer', 'stack', 'heap']
              },
              hint: "Primitives copy the literal value. Objects copy the reference.",
              explanation: "Pass-by-value makes independent copies. Pass-by-reference shares the exact same underlying object in memory."
            }
          ]
        },
        {
          type: 'predict',
          mcqs: [
            {
              question: 'What is the output of this code?',
              codeSnippet: `let arr1 = [1, 2, 3];\nlet arr2 = arr1;\narr2.push(4);\nconsole.log(arr1.length);`,
              options: [
                { id: 'a', label: '3', isCorrect: false },
                { id: 'b', label: '4', isCorrect: true },
                { id: 'c', label: 'undefined', isCorrect: false },
                { id: 'd', label: 'Error', isCorrect: false },
              ],
              explanation: `Because Arrays are objects, \`arr2 = arr1\` only copies the reference pointer. Both variables point to the exact same array in memory. When \`arr2\` pushes a 4, \`arr1\` sees it because it's the same array!`,
              concept: 'Pass by Reference',
            }
          ],
        },
      ],
    }
  ],
}

export default datatypes
