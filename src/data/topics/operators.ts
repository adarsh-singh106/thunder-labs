import type { Topic } from '../types'

const operators: Topic = {
  id: 'operators',
  title: 'Operators & Coercion',
  description: 'Understand JavaScript\'s equality operators, truthy/falsy values, logical operators, and operator precedence — the concepts that make or break interview performance.',
  icon: '⚖️',
  subtopics: [
    {
      id: 'equality-operators',
      title: 'Equality Operators',
      estimatedMinutes: 8,
      phases: [
        {
          type: 'explain',
          animationKey: 'CoercionAnim',
          content: `JavaScript has two equality operators: \`==\` (loose/abstract equality) and \`===\` (strict equality). This is unlike Python (which only has \`==\` and \`is\`), Java (which has \`==\` for primitives and \`.equals()\` for objects), or C++ (which has a single overloadable \`==\`).

**Strict Equality (\`===\`): No Type Coercion**
\`===\` checks both value AND type. If the types differ, it immediately returns \`false\` — no conversion attempted:

\`\`\`js
5 === 5      // true  (same type, same value)
5 === "5"    // false (number vs string — instant false)
null === undefined // false (different types)
\`\`\`

**Loose Equality (\`==\`): Type Coercion Madness**
\`==\` performs *type coercion* before comparing, following a complex set of rules:

\`\`\`js
5 == "5"     // true  (string "5" coerced to number 5)
0 == false   // true  (false coerced to 0)
"" == false  // true  (both coerced to 0)
null == undefined // true (special rule — only equal to each other)
\`\`\`

The coercion rules can produce truly bizarre results:

\`\`\`js
"" == 0      // true  (empty string → 0)
"0" == 0     // true  ("0" → 0)
"" == "0"    // false (both strings, compared directly: "" ≠ "0")
// So "" == 0, "0" == 0, but "" != "0"  — transitivity is broken!
\`\`\`

In Python, \`==\` never does implicit type coercion — \`5 == "5"\` is simply \`False\`. Java's \`==\` doesn't coerce either (it compares primitives by value or objects by reference). JavaScript is unique in having this "helpful" coercion behavior that creates more bugs than it solves.

**The Rule**: Always use \`===\` unless you have a specific, documented reason to use \`==\`. The only common exception is \`value == null\`, which elegantly checks for both \`null\` and \`undefined\` in one expression:

\`\`\`js
if (value == null) {
  // value is null OR undefined
}
\`\`\`

The \`!=\` and \`!==\` operators follow the same pattern: \`!=\` coerces, \`!==\` doesn't.`,
        },
        {
          type: 'try',
          starterCode: `// 🧪 Explore == vs ===

// Strict equality — no surprises
console.log("=== cases:");
console.log(5 === 5);       // true
console.log(5 === "5");     // false
console.log(null === undefined); // false

// Loose equality — type coercion
console.log("\\n== cases:");
console.log(5 == "5");      // true (string → number)
console.log(0 == false);    // true (false → 0)
console.log("" == false);   // true (both → 0)
console.log(null == undefined); // true (special rule)

// The broken transitivity
console.log("\\nTransitivity broken:");
console.log('"" == 0:', "" == 0);
console.log('"0" == 0:', "0" == 0);
console.log('"" == "0":', "" == "0");

// The useful null check
let val1 = null;
let val2 = undefined;
let val3 = 0;
console.log("\\nnull checks:");
console.log(val1 == null);  // true (is null)
console.log(val2 == null);  // true (is undefined)
console.log(val3 == null);  // false (0 is not null/undefined)
`,
          expectedOutput: `=== cases:
true
false
false

== cases:
true
true
true
true

Transitivity broken:
"" == 0: true
"0" == 0: true
"" == "0": false

null checks:
true
true
false`,
        },
        {
          type: 'predict',
          mcq: {
            question: 'What does this expression evaluate to?',
            codeSnippet: `console.log([] == ![]);`,
            options: [
              { id: 'a', label: 'true', isCorrect: true },
              { id: 'b', label: 'false', isCorrect: false },
              { id: 'c', label: 'TypeError', isCorrect: false },
              { id: 'd', label: 'SyntaxError', isCorrect: false },
            ],
            explanation: `This is one of the most mind-bending results in JavaScript. Here's the step-by-step: 1) \`![]\` is evaluated first — \`[]\` is truthy, so \`![]\` is \`false\`. 2) Now we have \`[] == false\`. 3) \`false\` is coerced to \`0\`. 4) \`[]\` is coerced to a primitive via \`.toString()\`, giving \`""\`. 5) \`""\` is coerced to \`0\`. 6) \`0 == 0\` is \`true\`. So an array is "equal" to the negation of itself! This would never happen in Python or Java because they don't perform this chain of implicit coercions. This is the poster child for why you should use \`===\`.`,
            concept: 'Loose equality coercion chain',
          },
        },
      ],
    },
    {
      id: 'truthy-and-falsy',
      title: 'Truthy & Falsy',
      estimatedMinutes: 6,
      phases: [
        {
          type: 'explain',
          content: `In JavaScript, every value has an inherent "truthiness." When a value is used in a boolean context (like an \`if\` statement), JavaScript coerces it to either \`true\` or \`false\`. This concept exists in Python too (empty containers are falsy), but JavaScript's rules have some unique surprises.

**The Complete Falsy List (memorize these!):**
There are exactly 8 falsy values in JavaScript:

\`\`\`js
Boolean(false)      // false — obviously
Boolean(0)          // false
Boolean(-0)         // false — yes, negative zero exists
Boolean(0n)         // false — BigInt zero
Boolean("")         // false — empty string
Boolean(null)       // false
Boolean(undefined)  // false
Boolean(NaN)        // false
\`\`\`

**Everything else is truthy!** Including some values that surprise people:

\`\`\`js
Boolean("false")    // true  — non-empty string (even "false"!)
Boolean("0")        // true  — non-empty string (even "0"!)
Boolean([])         // true  — empty array (unlike Python!)
Boolean({})         // true  — empty object
Boolean(function(){}) // true
Boolean(-1)         // true  — any non-zero number
\`\`\`

**Python vs JavaScript Falsy Comparison:**
In Python, empty containers (\`[]\`, \`{}\`, \`()\`, \`set()\`) are falsy. In JavaScript, empty arrays and objects are TRUTHY. This is a major difference that catches Python developers:

\`\`\`js
// Python: if not []: print("falsy")  → prints "falsy"
// JavaScript:
if ([]) console.log("truthy!"); // Prints "truthy!" — [] is truthy in JS
\`\`\`

**Practical Usage:**
Truthy/falsy is commonly used for default values and guard clauses:

\`\`\`js
function greet(name) {
  name = name || "Guest";     // Falls back to "Guest" if name is falsy
  console.log("Hello, " + name);
}
greet("");     // "Hello, Guest" — but what if "" is a valid name?
greet(0);      // "Hello, Guest" — 0 is falsy too!
\`\`\`

This is why modern JavaScript uses the *nullish coalescing operator* (\`??\`) which only falls back for \`null\`/\`undefined\`, not all falsy values.`,
        },
        {
          type: 'try',
          starterCode: `// 🧪 Test every falsy value and surprising truthy values

// All 8 falsy values
console.log("Falsy values:");
console.log("false:", Boolean(false));
console.log("0:", Boolean(0));
console.log("-0:", Boolean(-0));
console.log('"":', Boolean(""));
console.log("null:", Boolean(null));
console.log("undefined:", Boolean(undefined));
console.log("NaN:", Boolean(NaN));
console.log("0n:", Boolean(0n));

// Surprising truthy values
console.log("\\nSurprise truthy values:");
console.log('"false":', Boolean("false"));
console.log('"0":', Boolean("0"));
console.log("[]:", Boolean([]));
console.log("{}:", Boolean({}));

// Practical: || vs ??
let score = 0;
console.log("\\nDefault values:");
console.log("score || 100:", score || 100);  // 100 (0 is falsy)
console.log("score ?? 100:", score ?? 100);  // 0 (0 is not null/undefined)
`,
          expectedOutput: `Falsy values:
false: false
0: false
-0: false
"": false
null: false
undefined: false
NaN: false
0n: false

Surprise truthy values:
"false": true
"0": true
[]: true
{}: true

Default values:
score || 100: 100
score ?? 100: 0`,
        },
        {
          type: 'predict',
          mcq: {
            question: 'What is the output?',
            codeSnippet: `console.log([] == false);
console.log([] ? "truthy" : "falsy");`,
            options: [
              { id: 'a', label: 'true, "truthy"', isCorrect: true },
              { id: 'b', label: 'false, "falsy"', isCorrect: false },
              { id: 'c', label: 'true, "falsy"', isCorrect: false },
              { id: 'd', label: 'false, "truthy"', isCorrect: false },
            ],
            explanation: `This is one of JavaScript's most paradoxical behaviors. \`[] == false\` is \`true\` because of the coercion chain: \`[]\` → \`""\` → \`0\`, and \`false\` → \`0\`, so \`0 == 0\` is \`true\`. But \`[] ? "truthy" : "falsy"\` evaluates to \`"truthy"\` because the ternary operator checks the *truthiness* of \`[]\`, and all objects (including empty arrays) are truthy. So an empty array is simultaneously "equal to false" AND "truthy." This contradiction is entirely due to the difference between loose equality coercion and boolean coercion — two completely different algorithms. In Python, \`[]\` is consistently falsy in both contexts.`,
            concept: 'Truthy value that equals false',
          },
        },
      ],
    },
    {
      id: 'logical-operators',
      title: 'Logical Operators',
      estimatedMinutes: 6,
      phases: [
        {
          type: 'explain',
          content: `JavaScript's logical operators (\`&&\`, \`||\`, \`!\`, and the newer \`??\`) look similar to those in other languages but behave differently in a crucial way: \`&&\` and \`||\` don't return \`true\` or \`false\` — they return one of their *operand values*.

**Short-Circuit Evaluation with Actual Values**
In Python, \`and\` and \`or\` also return operand values (not booleans). Java's \`&&\` and \`||\` only work with booleans and return booleans. JavaScript follows Python's approach:

\`\`\`js
// || returns the FIRST truthy value, or the last value
console.log("hello" || "world");  // "hello" (first truthy)
console.log(0 || "" || "fallback"); // "fallback" (first truthy)
console.log(0 || "" || null);     // null (all falsy, returns last)

// && returns the FIRST falsy value, or the last value
console.log("hello" && "world");  // "world" (all truthy, returns last)
console.log(0 && "world");       // 0 (first falsy)
console.log("hello" && 0 && "world"); // 0 (first falsy)
\`\`\`

**The NOT Operator (\`!\`)**
\`!\` always returns a boolean. Double-NOT (\`!!\`) is a common idiom for converting any value to its boolean equivalent:

\`\`\`js
console.log(!!"hello"); // true  (non-empty string is truthy)
console.log(!!0);        // false (0 is falsy)
console.log(!![]);       // true  (empty array is truthy)
\`\`\`

**Nullish Coalescing (\`??\`) — ES2020**
\`??\` is like \`||\` but only considers \`null\` and \`undefined\` as "fallback triggers," not all falsy values:

\`\`\`js
let count = 0;
console.log(count || 10);  // 10 (0 is falsy)
console.log(count ?? 10);  // 0 (0 is NOT null/undefined)

let name = "";
console.log(name || "Guest");  // "Guest" (empty string is falsy)
console.log(name ?? "Guest");  // "" (empty string is NOT null/undefined)
\`\`\`

**Optional Chaining (\`?.\`) + Nullish Coalescing**
These operators pair beautifully for safe property access:

\`\`\`js
let user = { address: { city: "Mumbai" } };
console.log(user?.address?.city ?? "Unknown"); // "Mumbai"
console.log(user?.phone?.number ?? "No phone"); // "No phone"
\`\`\`

The combination of \`?.\` and \`??\` largely replaces the old \`&&\` chaining pattern for safe property access and default values.`,
        },
        {
          type: 'try',
          starterCode: `// 🧪 Logical operators return VALUES, not booleans!

// || returns first truthy (or last value)
console.log("a" || "b");
console.log(0 || null || "fallback");
console.log(0 || "" || false);

// && returns first falsy (or last value)
console.log("a" && "b");
console.log(0 && "b");
console.log("a" && "b" && "c");

// !! converts to boolean
console.log(!!"hello");
console.log(!!0);
console.log(!![]);

// ?? only falls back for null/undefined
console.log(0 ?? "default");
console.log(null ?? "default");
console.log(undefined ?? "default");
console.log("" ?? "default");
`,
          expectedOutput: `a
fallback
false
b
0
c
true
false
true
0
default
default
`,
        },
        {
          type: 'predict',
          mcq: {
            question: 'What is the output?',
            codeSnippet: `let a = 0 || null || undefined || "" || "Found!";
let b = 0 ?? null ?? "Found!";
console.log(a, b);`,
            options: [
              { id: 'a', label: '"Found!" "Found!"', isCorrect: false },
              { id: 'b', label: '"Found!" 0', isCorrect: true },
              { id: 'c', label: '"" null', isCorrect: false },
              { id: 'd', label: '"Found!" null', isCorrect: false },
            ],
            explanation: `For \`a\`: The \`||\` operator checks each value for truthiness. \`0\` is falsy → skip, \`null\` is falsy → skip, \`undefined\` is falsy → skip, \`""\` is falsy → skip, \`"Found!"\` is truthy → return it. So \`a = "Found!"\`. For \`b\`: The \`??\` operator only skips \`null\` and \`undefined\`. \`0\` is NOT null/undefined → return it immediately. So \`b = 0\`. The \`??\` operator stops at \`0\` because \`0\` is a valid, non-nullish value. This is why \`??\` was added to the language — \`||\` was being misused for default values and eating legitimate falsy values like \`0\`, \`""\`, and \`false\`.`,
            concept: '|| vs ?? with falsy values',
          },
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
          content: `Operator precedence determines the order in which parts of an expression are evaluated. If you know the precedence rules from C, C++, or Java, JavaScript's rules are almost identical — with a few unique twists around the newer operators.

**The Key Precedence Groups (high to low):**

\`\`\`
1.  ()                    — Grouping (highest)
2.  . [] ()               — Member access, computed access, function call
3.  ++ --                 — Postfix increment/decrement
4.  ! ~ typeof void       — Unary operators
5.  **                    — Exponentiation (right-to-left!)
6.  * / %                — Multiplication, division, modulo
7.  + -                  — Addition, subtraction
8.  << >> >>>            — Bitwise shifts
9.  < > <= >= instanceof — Relational
10. == != === !==        — Equality
11. &                    — Bitwise AND
12. ^                    — Bitwise XOR
13. |                    — Bitwise OR
14. &&                   — Logical AND
15. ||                   — Logical OR
16. ??                   — Nullish coalescing
17. ? :                  — Ternary
18. = += -= etc.         — Assignment (right-to-left)
19. ,                    — Comma (lowest)
\`\`\`

**Tricky Cases:**

\`\`\`js
// Exponentiation is right-to-left (like Python, unlike most operators)
console.log(2 ** 3 ** 2); // 2 ** 9 = 512 (not 8 ** 2 = 64)

// && has higher precedence than ||
console.log(true || false && false); // true (reads as: true || (false && false))

// Assignment is right-to-left
let a, b, c;
a = b = c = 5; // c=5, then b=5, then a=5
\`\`\`

**The ?? Restriction:**
You cannot mix \`??\` with \`&&\` or \`||\` without parentheses — JavaScript throws a SyntaxError:

\`\`\`js
// a || b ?? c;  // SyntaxError!
(a || b) ?? c;   // OK — explicit grouping required
\`\`\`

This was a deliberate design choice to prevent ambiguous expressions.

**The Golden Rule:** When in doubt, use parentheses. They make your intent explicit, improve readability, and prevent precedence bugs. Code is read far more often than it's written — clarity always wins over cleverness.`,
        },
        {
          type: 'try',
          starterCode: `// 🧪 Operator precedence in action

// 1. && has higher precedence than ||
console.log(true || false && false);  // true || (false && false)
console.log((true || false) && false); // different with parens!

// 2. Exponentiation is right-to-left
console.log(2 ** 3 ** 2);   // 2 ** (3 ** 2) = 2 ** 9
console.log((2 ** 3) ** 2); // 8 ** 2 = 64

// 3. Comparison chaining doesn't work like Python!
// Python: 1 < 2 < 3 → True (mathematical chaining)
// JavaScript:
console.log(1 < 2 < 3); // true... but not for the reason you think
console.log(3 > 2 > 1); // false! Why?
// 3 > 2 → true, then true > 1 → 1 > 1 → false

// 4. Unary has higher precedence than binary
console.log(typeof 1 + 2); // "number2" — typeof 1 first, then + 2

// 5. Assignment is right-to-left
let x, y;
x = y = 10;
console.log(x, y);
`,
          expectedOutput: `true
false
512
64
true
false
number2
10 10`,
        },
        {
          type: 'predict',
          mcq: {
            question: 'What does this code output?',
            codeSnippet: `console.log(1 + 2 + "3");
console.log("1" + 2 + 3);`,
            options: [
              { id: 'a', label: '"33" and "123"', isCorrect: true },
              { id: 'b', label: '"123" and "123"', isCorrect: false },
              { id: 'c', label: '6 and 6', isCorrect: false },
              { id: 'd', label: '"33" and "33"', isCorrect: false },
            ],
            explanation: `The \`+\` operator is left-to-right associative, so these are evaluated left to right. In \`1 + 2 + "3"\`: first \`1 + 2 = 3\` (number + number = number), then \`3 + "3" = "33"\` (number + string = string concatenation). In \`"1" + 2 + 3\`: first \`"1" + 2 = "12"\` (string + number = string concatenation), then \`"12" + 3 = "123"\` (string + number = string concatenation again). Once you're in "string mode," you stay in string mode. This is a common source of bugs when building strings with numeric values. Python avoids this entirely by making \`"1" + 2\` a TypeError.`,
            concept: 'Left-to-right evaluation with string coercion',
          },
        },
      ],
    },
  ],
}

export default operators
