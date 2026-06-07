import type { Topic } from '../types'

const operators: Topic = {
  id: 'operators',
  title: 'Operators & Coercion',
  description: 'Uncover the weirdest parts of JavaScript: Type Coercion, the Abstract Equality Algorithm, and Short-Circuiting.',
  icon: '🧮',
  subtopics: [
    {
      id: 'arithmetic-assignment',
      title: 'Arithmetic & Postfix Gotchas',
      estimatedMinutes: 5,
      phases: [
        {
          type: 'explain',
          content: `An **operator** performs an operation on **operands**.

We have the standard math (\`+\`, \`-\`, \`*\`, \`/\`) and the remainder operator (\`%\`), which is perfect for checking even/odd numbers: \`10 % 2 === 0\`.

But the biggest trap for new developers is the **Increment Operator** (\`++\`). Its behavior changes completely depending on whether it is placed *before* or *after* the variable!

**Postfix (\`variable++\`)**
Evaluates the expression using the original value, and *then* increments it in the background.

**Prefix (\`++variable\`)**
Increments the variable *first*, and then evaluates the expression using the new value.

\`\`\`lab
let postfix = 5;
// It prints 5, THEN changes the variable to 6!
console.log("Postfix output:", postfix++); 
console.log("Postfix is now:", postfix); 

let prefix = 5;
// It changes the variable to 6, THEN prints 6!
console.log("Prefix output:", ++prefix); 
\`\`\`
`,
        },
        {
          type: 'try',
          challenges: [
            {
              id: 'op-arith-1',
              type: 'fill-blanks',
              instruction: 'Determine the final values based on postfix/prefix rules.',
              blankTask: {
                template: "let x = 10;\nlet y = x++; // y gets ____, x becomes 11\nlet z = ++x; // z gets ____, x becomes 12",
                answers: ['10', '12'],
                options: ['10', '11', '12', '13']
              },
              hint: "Postfix gives the old value first. Prefix gives the new value immediately.",
              explanation: "`x++` gives `y` the original `10`, then updates `x` to `11`. Next, `++x` updates `x` to `12` first, and gives `z` the new `12`."
            }
          ]
        },
        {
          type: 'predict',
          mcqs: [
            {
              question: 'What is the output of `console.log(7 % 3)`?',
              codeSnippet: ``,
              options: [
                { id: 'a', label: '2.333', isCorrect: false },
                { id: 'b', label: '1', isCorrect: true },
                { id: 'c', label: '2', isCorrect: false },
                { id: 'd', label: '0', isCorrect: false },
              ],
              explanation: `The modulo operator \`%\` returns the remainder of a division. 7 divided by 3 is 2, with a remainder of 1.`,
              concept: 'Modulo operator',
            }
          ],
        },
      ],
    },
    {
      id: 'equality-operators',
      title: 'The Abstract Equality Algorithm',
      estimatedMinutes: 8,
      phases: [
        {
          type: 'explain',
          content: `In most languages, checking if a number equals a string throws a fatal error. In JavaScript, it triggers the **Abstract Equality Algorithm**. 

JavaScript tries to be "helpful" by automatically converting types to match. This is called **Type Coercion**.

**The Danger of \`==\` (Loose Equality)**
The double equals sign checks for equality *after* attempting to convert the types. 

\`\`\`lab
console.log(7 == "7");   // true (string "7" becomes number 7)
console.log(0 == false); // true (false becomes 0)
console.log("" == 0);    // true (empty string becomes 0)
console.log([] == 0);    // true (empty array becomes empty string, then 0!)
\`\`\`

> [!WARNING]
> Because of this unpredictable madness, using \`==\` is banned in most modern engineering teams.

**The Solution: \`===\` (Strict Equality)**
Strict equality checks both the **value** AND the **type**. If the types don't match, it immediately returns \`false\`. It never attempts coercion.

\`\`\`lab
console.log(7 === "7");   // false (number vs string)
console.log(0 === false); // false (number vs boolean)
\`\`\`

Watch exactly how the algorithm decides to coerce \`==\` under the hood:

\`\`\`animation
CoercionAnim
\`\`\`
`,
        },
        {
          type: 'try',
          challenges: [
            {
              id: 'op-eq-1',
              type: 'code',
              instruction: 'Find the bug where a loose equality check might let a hacker bypass a security check.',
              codeTask: {
                starterCode: 'function verifyAdmin(userId) {\n  if (userId == false) {\n    return "Access Granted to Admin";\n  }\n  return "Access Denied";\n}\n\n// Hacker passes an empty array!\nconsole.log(verifyAdmin([]));',
                testCode: `if (!output.some(l => l.includes('Access Denied'))) throw new Error('TEST_FAIL: Use === 0 to strictly check the ID and block the empty array.');`
              },
              hint: "Because `[] == false` evaluates to true in JS, the loose equality check is flawed. Use `=== 0`.",
              explanation: "Using `userId == false` allows inputs like `0`, `\"\"`, or `[]` to pass as true due to coercion. You must use strict equality `userId === 0`."
            }
          ]
        },
        {
          type: 'predict',
          mcqs: [
            {
              question: 'Why does `[] == 0` evaluate to true?',
              codeSnippet: ``,
              options: [
                { id: 'a', label: 'Arrays are inherently falsy.', isCorrect: false },
                { id: 'b', label: 'The empty array is coerced to an empty string "", which is then coerced to the number 0.', isCorrect: true },
                { id: 'c', label: 'It evaluates to false, not true.', isCorrect: false },
                { id: 'd', label: 'Arrays have a default length of 0, which is compared directly.', isCorrect: false },
              ],
              explanation: `JavaScript's coercion algorithm first calls \`toString()\` on the empty array, yielding \`""\`. Then, comparing \`"" == 0\` coerces the string to a number, yielding \`0 == 0\`, which is true.`,
              concept: 'Abstract Equality Algorithm',
            }
          ],
        },
      ],
    },
    {
      id: 'relational-comparisons',
      title: 'Relational Comparisons (<, >)',
      estimatedMinutes: 6,
      phases: [
        {
          type: 'explain',
          content: `What happens when you use \`<\` or \`>\`? JavaScript uses the **Abstract Relational Comparison Algorithm**.

It has one incredibly important rule: **Dictionary vs Numeric checking.**

**1. Both are Strings (Dictionary Check)**
If BOTH sides are strings, JavaScript compares them lexicographically (alphabetically), character by character.

\`\`\`lab
console.log("apple" < "banana"); // true ('a' comes before 'b')
console.log("10" < "2"); // TRUE?! Yes, because '1' comes before '2' alphabetically!
\`\`\`

**2. Anything Else (Numeric Check)**
If ONE of the sides is NOT a string, JavaScript gives up on the dictionary and forces BOTH sides to become numbers.

\`\`\`lab
// One side is a number!
// "10" is forced into the number 10.
console.log("10" < 2); // false (10 is not less than 2)

console.log(true > 0); // true (true becomes 1)
\`\`\`
`,
        },
        {
          type: 'try',
          challenges: [
            {
              id: 'op-rel-1',
              type: 'fill-blanks',
              instruction: 'Determine the output of the relational comparisons.',
              blankTask: {
                template: "console.log('25' > '5'); // evaluates to ____\nconsole.log('25' > 5);  // evaluates to ____",
                answers: ['false', 'true'],
                options: ['true', 'false', 'NaN', 'undefined']
              },
              hint: "Two strings use dictionary order ('2' vs '5'). One number forces numeric order (25 vs 5).",
              explanation: "Because '25' and '5' are both strings, it compares the first character: '2' is not greater than '5', so it's false. When compared to the NUMBER 5, '25' coerces to the number 25, which is greater."
            }
          ]
        },
        {
          type: 'predict',
          mcqs: [
            {
              question: 'What happens if a coercion during `<` results in `NaN`?',
              codeSnippet: `console.log("hello" < 5);`,
              options: [
                { id: 'a', label: 'It throws an error.', isCorrect: false },
                { id: 'b', label: 'It returns false.', isCorrect: true },
                { id: 'c', label: 'It returns true.', isCorrect: false },
                { id: 'd', label: 'It returns undefined.', isCorrect: false },
              ],
              explanation: `If either side of a relational comparison coerces into \`NaN\`, the entire comparison instantly evaluates to \`false\`.`,
              concept: 'Relational NaN fallback',
            }
          ],
        },
      ],
    },
    {
      id: 'truthy-and-falsy',
      title: 'Truthy and Falsy',
      estimatedMinutes: 6,
      phases: [
        {
          type: 'explain',
          content: `In JavaScript, you don't just put booleans (\`true\` or \`false\`) inside \`if\` statements. You can put *anything* in there. JavaScript will attempt to coerce whatever you give it into a boolean.

If a value coerces to \`true\`, we call it **Truthy**. If it coerces to \`false\`, we call it **Falsy**.

There are exactly **6 Falsy values** in JavaScript. Memorize them:
1. \`false\`
2. \`0\`
3. \`""\` (empty string)
4. \`null\`
5. \`undefined\`
6. \`NaN\` (Not a Number)

Literally everything else in the entire language is Truthy!

\`\`\`lab
let username = ""; // Falsy

if (username) {
  console.log("Welcome,", username);
} else {
  console.log("Please enter a username!"); // This runs!
}
\`\`\`

> [!WARNING]
> Empty arrays \`[]\` and empty objects \`{}\` are **Truthy**. Do not use \`if (myArray)\` to check if an array is empty!
`,
        },
        {
          type: 'try',
          challenges: [
            {
              id: 'op-truth-1',
              type: 'fill-blanks',
              instruction: 'Determine if the values are Truthy or Falsy.',
              blankTask: {
                template: "The string 'false' is ____. An empty array [] is ____. The number 0 is ____.",
                answers: ['Truthy', 'Truthy', 'Falsy'],
                options: ['Truthy', 'Falsy']
              },
              hint: "Only 6 specific things are Falsy. An empty array and a non-empty string are not on that list.",
              explanation: "The string 'false' is not empty, so it's truthy. All objects and arrays are truthy. 0 is one of the 6 falsy values."
            }
          ]
        },
        {
          type: 'predict',
          mcqs: [
            {
              question: 'How should you correctly check if an array is empty?',
              codeSnippet: `let arr = [];`,
              options: [
                { id: 'a', label: 'if (arr === [])', isCorrect: false },
                { id: 'b', label: 'if (!arr)', isCorrect: false },
                { id: 'c', label: 'if (arr == false)', isCorrect: false },
                { id: 'd', label: 'if (arr.length === 0)', isCorrect: true },
              ],
              explanation: `Because arrays are objects, they are always Truthy, so \`!arr\` doesn't work. \`arr === []\` compares memory references, which fails. The only reliable way is to check the primitive \`.length\` property.`,
              concept: 'Checking array emptiness',
            }
          ],
        },
      ],
    },
    {
      id: 'logical-operators',
      title: 'Short-Circuiting & Nullish Coalescing',
      estimatedMinutes: 8,
      phases: [
        {
          type: 'explain',
          content: `Logical operators (\`&&\` and \`||\`) in JavaScript don't just return \`true\` or \`false\`. They return the actual **underlying value** that stopped the evaluation. This is called **Short-Circuit Evaluation**.

**The \`||\` (OR) Operator**
Reads left to right and returns the **first truthy value** it finds. If it finds one, it completely ignores the rest of the code!

\`\`\`lab
let username = ""; // Falsy!
// || keeps looking and finds "Guest"
let displayName = username || "Guest";
console.log("Welcome,", displayName); 

// Short-circuit proof: The right side never runs!
true || console.log("This will never print!");
\`\`\`

**The 0 Bug and \`??\` (Nullish Coalescing)**
Because \`||\` looks for *any* truthy value, it treats \`0\` as falsy. This causes massive bugs when \`0\` is a valid number.

\`\`\`lab
let score = 0;
// || thinks 0 is falsy and gives 100!
let finalScore = score || 100;
console.log("Bugged Score:", finalScore); 
\`\`\`

To fix this, modern JavaScript introduced **\`??\` (Nullish Coalescing)**. It ONLY considers \`null\` and \`undefined\` as empty. It treats \`0\` and \`""\` as completely valid values!

\`\`\`lab
let score = 0;
let finalScore = score ?? 100; // ?? respects the 0!
console.log("Fixed Score:", finalScore);
\`\`\`
`,
        },
        {
          type: 'try',
          challenges: [
            {
              id: 'log-1',
              type: 'code',
              instruction: 'Fix the configuration object. The user specifically wants 0 retries, but the || operator is overriding it to 3. Use the correct operator to allow 0.',
              codeTask: {
                starterCode: 'let userRetries = 0;\nlet defaultRetries = 3;\n\n// Fix this line:\nlet activeRetries = userRetries || defaultRetries;\n\nconsole.log(activeRetries);\n',
                testCode: `if (!output.some(l => l.includes('0'))) throw new Error('TEST_FAIL: The output is still 3. Use the ?? operator to allow 0.');`
              },
              hint: "Replace the `||` operator with the Nullish Coalescing operator `??`.",
              explanation: "The `||` operator treats `0` as falsy and falls back to `3`. The `??` operator only falls back if the left side is `null` or `undefined`, correctly preserving the `0`."
            }
          ]
        },
        {
          type: 'predict',
          mcqs: [
            {
              question: 'What is the value of `result`?',
              codeSnippet: `let result = null || "apple" || "banana";`,
              options: [
                { id: 'a', label: 'true', isCorrect: false },
                { id: 'b', label: '"banana"', isCorrect: false },
                { id: 'c', label: '"apple"', isCorrect: true },
                { id: 'd', label: 'null', isCorrect: false },
              ],
              explanation: `The \`||\` operator reads left to right and stops at the very first truthy value. \`null\` is falsy, so it moves to \`"apple"\`. \`"apple"\` is truthy, so it stops immediately and returns \`"apple"\`.`,
              concept: 'Short-circuit evaluation',
            }
          ],
        },
      ],
    },
    {
      id: 'operator-precedence',
      title: 'Operator Precedence',
      estimatedMinutes: 5,
      phases: [
        {
          type: 'explain',
          content: `Just like in regular math (BODMAS / PEMDAS), JavaScript has a strict order of operations called **Operator Precedence**.

Multiplication happens before addition, and logical AND (\`&&\`) happens before logical OR (\`||\`).

\`\`\`lab
let mathResult = 10 + 5 * 2; 
console.log("Math:", mathResult); // 20, not 30!

let logicResult = true || false && false;
// true, because && evaluated first (false && false = false), then true || false = true.
console.log("Logic:", logicResult); 
\`\`\`

If you want to override the default order, you don't need to memorize a massive table. Just use **parentheses \`()\`**.

\`\`\`lab
let mathFixed = (10 + 5) * 2;
console.log("Fixed Math:", mathFixed); // 30
\`\`\`
`,
        },
        {
          type: 'try',
          challenges: [
            {
              id: 'prec-1',
              type: 'code',
              instruction: 'Use parentheses to force the addition to happen before the multiplication so that the result is 50.',
              codeTask: {
                starterCode: 'let result = 5 + 5 * 5;\nconsole.log(result);\n',
                testCode: `if (!output.some(l => l.includes('50'))) throw new Error('TEST_FAIL: The result is not 50. Use parentheses around the addition.');`
              },
              hint: "Wrap the `5 + 5` in parentheses `()`.",
              explanation: "Parentheses have the highest precedence in JavaScript. Wrapping `(5 + 5)` forces it to evaluate to `10` before multiplying by `5`, yielding `50`."
            }
          ]
        },
        {
          type: 'predict',
          mcqs: [
            {
              question: 'Which of the following has the highest operator precedence in JavaScript?',
              codeSnippet: ``,
              options: [
                { id: 'a', label: 'Multiplication (*)', isCorrect: false },
                { id: 'b', label: 'Parentheses ()', isCorrect: true },
                { id: 'c', label: 'Logical AND (&&)', isCorrect: false },
                { id: 'd', label: 'Assignment (=)', isCorrect: false },
              ],
              explanation: `Grouping with parentheses \`()\` always takes the highest precedence. Assignment \`=\` takes one of the lowest, which is why it happens last after the math is done.`,
              concept: 'Precedence rules',
            }
          ],
        },
      ],
    }
  ],
}

export default operators
