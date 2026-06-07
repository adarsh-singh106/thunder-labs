import type { Topic } from '../types'

const numbersStrings: Topic = {
  id: 'numbers-strings',
  title: 'Numbers & Strings',
  description: 'Master the 64-bit IEEE 754 number system, conquer NaN, and manipulate strings like a pro.',
  icon: '🔤',
  subtopics: [
    {
      id: 'number-fundamentals',
      title: 'The Unified Number & The 0.1 Bug',
      estimatedMinutes: 8,
      phases: [
        {
          type: 'explain',
          content: `In JavaScript, there is no \`int\` or \`float\`. There is only one type for all numbers: the **64-bit double-precision floating-point number** (IEEE 754 standard). 

**The Floating Point Bug**
Because numbers are stored in base-2 (binary), they cannot perfectly represent all base-10 decimals. 

\`\`\`lab
let cost = 0.1;
let tax = 0.2;
console.log("Total is:", cost + tax); // 0.30000000000000004
\`\`\`

\`\`\`animation
BinaryFloatAnim
\`\`\`
> [!WARNING]
> Never use decimals for financial calculations! Always store money in cents (integers).

**Special Numeric Values**
JavaScript numbers have physical limits. 
- \`Number.MAX_SAFE_INTEGER\`: The largest safe integer (\`9007199254740991\`). Go above this, and math breaks!
- \`Infinity\`: Represents division by zero.
- \`NaN\` (Not a Number): The error code for failed math. 

The weirdest part about \`NaN\`? It is the ONLY value in JavaScript that is not equal to itself.

\`\`\`lab
console.log(1 / 0); // Infinity
console.log(Math.sqrt(-1)); // NaN

// The golden rule of NaN:
console.log(NaN === NaN); // false!
\`\`\`
`,
        },
        {
          type: 'try',
          challenges: [
            {
              id: 'num-fund-1',
              type: 'code',
              instruction: 'Fix the e-commerce cart. The items cost $1.10 and $2.20. Store the values in cents (integers) to avoid rounding errors, add them, and divide by 100 to get exactly 3.3.',
              codeTask: {
                starterCode: 'let item1Cents = 110;\nlet item2Cents = 220;\n\n// Calculate displayTotal safely\nlet displayTotal;\n\nconsole.log(displayTotal);\n',
                testCode: `if (!output.some(l => l.includes('3.3'))) throw new Error('TEST_FAIL: Make sure you log exactly 3.3');`
              },
              hint: "Add the cents together (330) and divide by 100.",
              explanation: "Integers bypass the floating-point inaccuracies of decimals."
            }
          ]
        },
        {
          type: 'predict',
          mcqs: [
            {
              question: 'Why does `NaN === NaN` evaluate to false?',
              codeSnippet: ``,
              options: [
                { id: 'a', label: 'Because it is an object, and objects have different memory addresses.', isCorrect: false },
                { id: 'b', label: 'Because NaN represents any invalid math operation. "Apple"/2 and Math.sqrt(-1) are both NaN, but they shouldn\'t be equal to each other.', isCorrect: true },
                { id: 'c', label: 'Because the types are different.', isCorrect: false },
                { id: 'd', label: 'It is a bug in the Chrome V8 engine.', isCorrect: false },
              ],
              explanation: `NaN is designed to be unequal to everything, including itself, to prevent accidental equivalence between two completely different mathematical errors.`,
              concept: 'NaN equivalence',
            }
          ],
        },
      ],
    },
    {
      id: 'number-methods',
      title: 'Number Methods & isNaN()',
      estimatedMinutes: 6,
      phases: [
        {
          type: 'explain',
          content: `If \`NaN === NaN\` is false, how do you actually check if a variable is \`NaN\`?

**The \`isNaN()\` Trap**
JavaScript has a global \`isNaN()\` function, but it is notoriously buggy because it coerces the value to a number *first*.

\`\`\`lab
// This is TRUE, but "blue" is a string, not NaN!
console.log(isNaN("blue")); 

// The modern, strictly-typed way:
console.log(Number.isNaN("blue")); // false
console.log(Number.isNaN(0/0));    // true
\`\`\`

**Formatting Numbers**
You often need to format numbers for display using \`.toFixed()\` and \`.toString()\`.

> [!NOTE]
> \`.toFixed(digits)\` returns a **string**, not a number! It is used purely for UI formatting.

\`\`\`lab
let price = 19.991234;
console.log(price.toFixed(2)); // "19.99"

let colorCode = 255;
// Convert to base-16 (hexadecimal)
console.log(colorCode.toString(16)); // "ff"
// Convert to base-2 (binary)
console.log(colorCode.toString(2)); // "11111111"
\`\`\`
`,
        },
        {
          type: 'try',
          challenges: [
            {
              id: 'num-meth-1',
              type: 'fill-blanks',
              instruction: 'Safely check if the input is NaN, and format the price to 2 decimal places.',
              blankTask: {
                template: "if (Number.____(input)) {\n  console.log('Error');\n} else {\n  console.log(input.____(2));\n}",
                answers: ['isNaN', 'toFixed'],
                options: ['isNaN', 'toFixed', 'toString', 'isFinite']
              },
              hint: "Use the strict Number method to check for NaN, and the fixed-decimal formatting method.",
              explanation: "`Number.isNaN()` is the only safe way to check for mathematical NaN without triggering coercion bugs. `.toFixed(2)` ensures the price displays as currency."
            }
          ]
        },
        {
          type: 'predict',
          mcqs: [
            {
              question: 'What is the type of the value returned by `(12.345).toFixed(2)`?',
              codeSnippet: ``,
              options: [
                { id: 'a', label: 'number', isCorrect: false },
                { id: 'b', label: 'string', isCorrect: true },
                { id: 'c', label: 'float', isCorrect: false },
                { id: 'd', label: 'undefined', isCorrect: false },
              ],
              explanation: `\`toFixed()\` returns a string representation of the number because it guarantees trailing zeros (e.g. "12.30"), which a pure number type cannot retain.`,
              concept: 'toFixed return type',
            }
          ],
        },
      ],
    },
    {
      id: 'math-object',
      title: 'The Math Object & Randomness',
      estimatedMinutes: 8,
      phases: [
        {
          type: 'explain',
          content: `The built-in \`Math\` object is your toolkit for complex operations. 

**Rounding Methods**
- \`Math.round(4.6)\` ➔ 5 (Standard rounding)
- \`Math.floor(4.9)\` ➔ 4 (Forces round DOWN)
- \`Math.ceil(4.1)\` ➔ 5 (Forces round UP)
- \`Math.trunc(4.9)\` ➔ 4 (Just chops off the decimals)

**Random Number Generation**
JavaScript's only randomness tool is \`Math.random()\`. It generates a decimal from \`0\` up to (but not including) \`1\`. 
To get a random integer between \`min\` and \`max\`, you must scale it, floor it, and shift it.

\`\`\`lab
// Goal: Random number from 1 to 10
let randomDec = Math.random(); 

// 1. Scale it up by multiplying by 10 (now 0 to 9.999)
let scaled = randomDec * 10; 

// 2. Chop the decimals off (now integer 0 to 9)
let floored = Math.floor(scaled); 

// 3. Add 1 to shift the range (now integer 1 to 10)
console.log(floored + 1);
\`\`\`
`,
        },
        {
          type: 'try',
          challenges: [
            {
              id: 'math-1',
              type: 'code',
              instruction: 'Write a dice roller that logs a random integer between 1 and 6.',
              codeTask: {
                starterCode: 'let diceRoll = 0; // Fix this using Math.random() and Math.floor()\n\nconsole.log(diceRoll);\n',
                testCode: `if (!output.some(l => parseInt(l) >= 1 && parseInt(l) <= 6)) throw new Error('TEST_FAIL: Must log a number between 1 and 6.');`
              },
              hint: "Scale Math.random() by 6, then use Math.floor(), then add 1.",
              explanation: "`Math.floor(Math.random() * 6) + 1` scales the decimal up to a max of 5.999, floors it down to an integer between 0 and 5, and adds 1 to make it 1 through 6."
            }
          ]
        },
        {
          type: 'predict',
          mcqs: [
            {
              question: 'If `Math.random()` rolls a perfect `0`, what will `Math.ceil(Math.random() * 10)` return?',
              codeSnippet: ``,
              options: [
                { id: 'a', label: '1', isCorrect: false },
                { id: 'b', label: '0', isCorrect: true },
                { id: 'c', label: '10', isCorrect: false },
                { id: 'd', label: 'NaN', isCorrect: false },
              ],
              explanation: `If it rolls \`0\`, \`0 * 10\` is \`0\`. \`Math.ceil(0)\` remains \`0\`. This is why we use \`Math.floor(Math.random() * 10) + 1\` instead of \`ceil\` for random bounds!`,
              concept: 'Math.ceil edge cases',
            }
          ],
        },
      ],
    },
    {
      id: 'string-fundamentals',
      title: 'String Immutability',
      estimatedMinutes: 6,
      phases: [
        {
          type: 'explain',
          content: `Strings are primitive values. You can create them with \`""\`, \`''\`, or template literals \` \` \` (which allow \`\${variable}\` interpolation).

**Zero-Based Indexing**
Like arrays, strings are indexed starting at 0.

\`\`\`lab
let message = "JavaScript";
console.log(message[0]); // "J"
console.log(message[message.length - 1]); // "t"
\`\`\`

**The Golden Rule: Immutability**
Because strings are primitives, they are **immutable**. You absolutely cannot change a string in-place. You can only create *new* strings.

\`\`\`lab
let name = "alex";

// This fails silently! It does absolutely nothing.
name[0] = "A"; 
console.log("Failed mutation:", name); // Still "alex"

// String methods ALWAYS return a brand new string!
let upperName = name.toUpperCase();
console.log("New string:", upperName); // "ALEX"
\`\`\`
`,
        },
        {
          type: 'try',
          challenges: [
            {
              id: 'str-fund-1',
              type: 'fill-blanks',
              instruction: 'Fix the string capitalization. Remember, you must reassign the variable because strings are immutable.',
              blankTask: {
                template: "let word = 'hello';\n____ = word.____();",
                answers: ['word', 'toUpperCase'],
                options: ['word', 'toUpperCase', 'word[0]', 'replace']
              },
              hint: "You must capture the output of toUpperCase() by reassigning it to the variable.",
              explanation: "Because `word.toUpperCase()` returns a brand new string instead of modifying the original, we must assign that new string back to the `word` variable."
            }
          ]
        },
        {
          type: 'predict',
          mcqs: [
            {
              question: 'What is the output of this code?',
              codeSnippet: `let phrase = "Cat";\nphrase[0] = "B";\nconsole.log(phrase);`,
              options: [
                { id: 'a', label: '"Bat"', isCorrect: false },
                { id: 'b', label: '"Cat"', isCorrect: true },
                { id: 'c', label: 'TypeError', isCorrect: false },
                { id: 'd', label: 'undefined', isCorrect: false },
              ],
              explanation: `Strings are immutable primitives. Index assignment \`phrase[0] = "B"\` fails silently in non-strict mode. The string remains "Cat".`,
              concept: 'String immutability',
            }
          ],
        },
      ],
    },
    {
      id: 'string-methods',
      title: 'String Methods Deep Dive',
      estimatedMinutes: 8,
      phases: [
        {
          type: 'explain',
          content: `Let's look at the essential string methods. Remember, all of these return *new* strings.

**Extracting Substrings**
- \`.slice(startIndex, endIndex)\`: Extracts a section up to (but not including) the endIndex. Accepts negative indices!
- \`.substring(startIndex, endIndex)\`: Same as slice, but cannot accept negative indices. Always use \`.slice\`.

\`\`\`lab
let text = "JavaScript";
console.log(text.slice(0, 4)); // "Java"
console.log(text.slice(-6));   // "Script" (Counts from the back!)
\`\`\`

**Replacing**
- \`.replace('find', 'new')\`: Replaces only the **first** occurrence.
- \`.replaceAll('find', 'new')\`: Replaces **all** occurrences.

\`\`\`lab
let str = "apple apple orange";
console.log(str.replace("apple", "banana")); // "banana apple orange"
console.log(str.replaceAll("apple", "banana")); // "banana banana orange"
\`\`\`

**Cleaning & Splitting**
- \`.trim()\`: Removes whitespace from both ends.
- \`.split(separator)\`: Chops a string into an Array!

\`\`\`mermaid
graph LR
    A["'   dirty word   '"] -->|".trim()"| B["'dirty word'"]
    B -->|".replace('dirty', 'clean')"| C["'clean word'"]
    C -->|".toUpperCase()"| D["'CLEAN WORD'"]
\`\`\`

\`\`\`lab
let csv = "apple,banana,orange";
let fruits = csv.split(","); 
console.log(fruits); // ["apple", "banana", "orange"]
\`\`\`
`,
        },
        {
          type: 'try',
          challenges: [
            {
              id: 'str-meth-1',
              type: 'code',
              instruction: 'Clean the dirty user input. Remove the leading/trailing spaces, replace all instances of "bad" with "good", and convert the entire string to uppercase.',
              codeTask: {
                starterCode: 'let dirty = "  this is bad and bad  ";\n\n// Chain the methods here:\nlet clean = dirty;\n\nconsole.log(clean);\n',
                testCode: `if (!output.some(l => l.includes('THIS IS GOOD AND GOOD'))) throw new Error('TEST_FAIL: Output must be THIS IS GOOD AND GOOD');`
              },
              hint: "Chain `.trim()`, `.replaceAll('bad', 'good')`, and `.toUpperCase()` together.",
              explanation: "Because string methods return new strings, you can chain them. `.trim().replaceAll().toUpperCase()` passes the new string from one method to the next in a single fluid motion."
            }
          ]
        },
        {
          type: 'predict',
          mcqs: [
            {
              question: 'Which method should you use to convert a comma-separated string into a JavaScript Array?',
              codeSnippet: ``,
              options: [
                { id: 'a', label: '.slice(",")', isCorrect: false },
                { id: 'b', label: '.split(",")', isCorrect: true },
                { id: 'c', label: '.join(",")', isCorrect: false },
                { id: 'd', label: '.toArray(",")', isCorrect: false },
              ],
              explanation: `\`.split()\` divides a string into an ordered list of substrings by searching for the pattern, puts these substrings into an array, and returns the array.`,
              concept: 'String splitting',
            }
          ],
        },
      ],
    }
  ],
}

export default numbersStrings
