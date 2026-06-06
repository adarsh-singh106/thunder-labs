import type { Topic } from '../types'

const numbersStrings: Topic = {
  id: 'numbers-strings',
  title: 'Numbers & Strings',
  description: 'Dive deep into JavaScript\'s floating-point number system, the Math object, and powerful string methods you\'ll use every day.',
  icon: '🔢',
  subtopics: [
    {
      id: 'floating-point',
      title: 'Floating Point Numbers',
      estimatedMinutes: 8,
      phases: [
        {
          type: 'explain',
          animationKey: 'BinaryFloatAnim',
          content: `JavaScript has ONE number type: 64-bit IEEE 754 double-precision floating point. There are no integers, no floats, no longs, no shorts — just \`number\`. If you come from Java (\`int\`, \`long\`, \`float\`, \`double\`), C++ (\`int\`, \`float\`, \`double\`), or even Python (\`int\` vs \`float\`), this is a major difference.

**The Famous Problem:**

\`\`\`js
console.log(0.1 + 0.2);          // 0.30000000000000004
console.log(0.1 + 0.2 === 0.3);  // false!
\`\`\`

This isn't a JavaScript bug — it's how ALL IEEE 754 floating-point math works. Python has the same issue (\`0.1 + 0.2\` is also \`0.30000000000000004\`), Java too. But in those languages, you have alternatives: Python's \`Decimal\` module, Java's \`BigDecimal\`. JavaScript only recently got \`BigInt\` (for integers only), and has no built-in decimal type.

**Safe Integer Range:**
Because all numbers are 64-bit floats, integers are only precise up to a certain limit:

\`\`\`js
console.log(Number.MAX_SAFE_INTEGER);  // 9007199254740991 (2^53 - 1)
console.log(9007199254740992 === 9007199254740993); // true! (both round to same float)
\`\`\`

Beyond \`2^53 - 1\`, JavaScript can't distinguish between consecutive integers. That's about 9 quadrillion, which sounds huge but matters for database IDs and financial calculations.

**Special Numeric Values:**

\`\`\`js
console.log(1 / 0);        // Infinity
console.log(-1 / 0);       // -Infinity
console.log("hello" * 2);  // NaN (Not a Number)
console.log(typeof NaN);   // "number" (the irony)
console.log(0 === -0);     // true (positive and negative zero are "equal")
console.log(1/0 === 1/-0); // false (Infinity !== -Infinity)
\`\`\`

**Practical Advice:**
For currency, store amounts in cents (integers) and divide by 100 for display. For precise comparisons, check if the difference is within a small epsilon:

\`\`\`js
Math.abs(0.1 + 0.2 - 0.3) < Number.EPSILON // true — close enough
\`\`\``,
        },
        {
          type: 'try',
          starterCode: `// 🧪 Explore JavaScript's number system

// 1. The classic floating-point problem
console.log("0.1 + 0.2 =", 0.1 + 0.2);
console.log("0.1 + 0.2 === 0.3?", 0.1 + 0.2 === 0.3);

// 2. Epsilon comparison — the right way
const result = 0.1 + 0.2;
const expected = 0.3;
console.log("Close enough?", Math.abs(result - expected) < Number.EPSILON);

// 3. Safe integer limits
console.log("MAX_SAFE_INTEGER:", Number.MAX_SAFE_INTEGER);
console.log("Is it safe?", Number.isSafeInteger(9007199254740991));
console.log("One more safe?", Number.isSafeInteger(9007199254740992));

// 4. Special values
console.log("1/0 =", 1 / 0);
console.log("-1/0 =", -1 / 0);
console.log('"abc" * 2 =', "abc" * 2);
console.log("isNaN(NaN):", Number.isNaN(NaN));

// 5. Number conversion methods
console.log('parseInt("42px"):', parseInt("42px"));
console.log('Number("42px"):', Number("42px"));
console.log('+"42":', +"42");
`,
          expectedOutput: `0.1 + 0.2 = 0.30000000000000004
0.1 + 0.2 === 0.3? false
Close enough? true
MAX_SAFE_INTEGER: 9007199254740991
Is it safe? true
One more safe? false
1/0 = Infinity
-1/0 = -Infinity
"abc" * 2 = NaN
isNaN(NaN): true
parseInt("42px"): 42
Number("42px"): NaN
+"42": 42`,
        },
        {
          type: 'predict',
          mcq: {
            question: 'What does this code output?',
            codeSnippet: `console.log(0.1 + 0.2 == 0.3);
console.log(parseInt("123abc456"));
console.log(Number(""));`,
            options: [
              { id: 'a', label: 'true, NaN, NaN', isCorrect: false },
              { id: 'b', label: 'false, 123, 0', isCorrect: true },
              { id: 'c', label: 'false, 123, NaN', isCorrect: false },
              { id: 'd', label: 'false, NaN, 0', isCorrect: false },
            ],
            explanation: `Three tricky behaviors: 1) \`0.1 + 0.2 == 0.3\` is \`false\` — even loose equality can't save you from floating-point precision issues. The result of \`0.1 + 0.2\` is \`0.30000000000000004\`, which is not equal to \`0.3\`. 2) \`parseInt("123abc456")\` returns \`123\` — parseInt reads characters from left to right and stops at the first non-numeric character. It successfully parses "123" and ignores "abc456". 3) \`Number("")\` returns \`0\`, not \`NaN\`. Empty strings are coerced to \`0\` in numeric contexts. This is different from \`Number("abc")\` which returns \`NaN\`. In Python, \`int("")\` raises a ValueError, which is arguably more sensible.`,
            concept: 'parseInt vs Number and empty string coercion',
          },
        },
      ],
    },
    {
      id: 'math-object',
      title: 'The Math Object',
      estimatedMinutes: 5,
      phases: [
        {
          type: 'explain',
          content: `JavaScript's \`Math\` object is a built-in collection of mathematical constants and functions. Unlike Java's \`java.lang.Math\` class (which you instantiate or use statically) or Python's \`math\` module (which you import), JavaScript's \`Math\` is a global object that's always available — no imports needed.

**Key Constants:**

\`\`\`js
Math.PI      // 3.141592653589793
Math.E       // 2.718281828459045
Math.LN2     // 0.6931471805599453
Math.SQRT2   // 1.4142135623730951
\`\`\`

**Rounding Methods:**
JavaScript gives you four ways to round, and understanding the difference prevents bugs:

\`\`\`js
Math.floor(4.7)   // 4  — always rounds DOWN (toward -∞)
Math.ceil(4.2)    // 5  — always rounds UP (toward +∞)
Math.round(4.5)   // 5  — rounds to nearest, .5 rounds UP
Math.trunc(4.7)   // 4  — removes decimal part (toward 0)

// The difference matters with negatives:
Math.floor(-4.2)  // -5 (rounds toward -∞)
Math.trunc(-4.2)  // -4 (removes decimal, toward 0)
Math.ceil(-4.7)   // -4 (rounds toward +∞)
\`\`\`

Python's \`math.floor()\` and \`math.ceil()\` work identically. Java's methods are similar but return \`double\`, not \`int\`.

**Random Numbers:**
\`Math.random()\` returns a float in \`[0, 1)\` — just like Python's \`random.random()\`:

\`\`\`js
// Random integer between min and max (inclusive)
function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
console.log(randomInt(1, 6)); // Simulates a dice roll
\`\`\`

**Power and Roots:**

\`\`\`js
Math.pow(2, 10)  // 1024 (same as 2 ** 10)
Math.sqrt(144)   // 12
Math.cbrt(27)    // 3
Math.hypot(3, 4) // 5 (Pythagorean theorem)
\`\`\`

**Min, Max, and Abs:**

\`\`\`js
Math.max(1, 5, 3)     // 5
Math.min(1, 5, 3)     // 1
Math.abs(-42)         // 42
Math.max(...[1,5,3])  // 5 — spread an array into arguments
\`\`\`

One gotcha: \`Math.max()\` with no arguments returns \`-Infinity\`, and \`Math.min()\` returns \`Infinity\`. This seems backwards but makes mathematical sense for identity elements.`,
        },
        {
          type: 'try',
          starterCode: `// 🧪 Explore the Math object

// Rounding — watch the negatives!
console.log("floor(4.7):", Math.floor(4.7));
console.log("ceil(4.2):", Math.ceil(4.2));
console.log("round(4.5):", Math.round(4.5));
console.log("trunc(4.7):", Math.trunc(4.7));

console.log("\\nNegative rounding:");
console.log("floor(-4.2):", Math.floor(-4.2));
console.log("trunc(-4.2):", Math.trunc(-4.2));
console.log("ceil(-4.7):", Math.ceil(-4.7));

// Random integer generator
function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
console.log("\\nRandom dice roll:", randomInt(1, 6));

// Useful calculations
console.log("\\nMath tricks:");
console.log("2^10:", Math.pow(2, 10));
console.log("hypot(3,4):", Math.hypot(3, 4));
console.log("max(1,5,3):", Math.max(1, 5, 3));
console.log("abs(-42):", Math.abs(-42));

// Gotchas
console.log("\\nGotchas:");
console.log("max():", Math.max());
console.log("min():", Math.min());
`,
          expectedOutput: `floor(4.7): 4
ceil(4.2): 5
round(4.5): 5
trunc(4.7): 4

Negative rounding:
floor(-4.2): -5
trunc(-4.2): -4
ceil(-4.7): -4

Random dice roll: <random 1-6>

Math tricks:
2^10: 1024
hypot(3,4): 5
max(1,5,3): 5
abs(-42): 42

Gotchas:
max(): -Infinity
min(): Infinity`,
        },
        {
          type: 'predict',
          mcq: {
            question: 'What does this code output?',
            codeSnippet: `console.log(Math.max());
console.log(Math.min());
console.log(Math.max() < Math.min());`,
            options: [
              { id: 'a', label: '0, 0, false', isCorrect: false },
              { id: 'b', label: '-Infinity, Infinity, true', isCorrect: true },
              { id: 'c', label: 'undefined, undefined, false', isCorrect: false },
              { id: 'd', label: 'NaN, NaN, false', isCorrect: false },
            ],
            explanation: `\`Math.max()\` with no arguments returns \`-Infinity\`, and \`Math.min()\` returns \`Infinity\`. This seems backwards, but it makes mathematical sense: these are *identity elements* for the operations. Any number is greater than \`-Infinity\`, so \`Math.max(-Infinity, n)\` will always return \`n\`. Similarly, any number is less than \`Infinity\`, so \`Math.min(Infinity, n)\` returns \`n\`. This means \`Math.max() < Math.min()\` is \`-Infinity < Infinity\`, which is \`true\`. In Python, \`max()\` and \`min()\` with no arguments raise a ValueError instead — arguably a more developer-friendly approach.`,
            concept: 'Math.max/min identity elements',
          },
        },
      ],
    },
    {
      id: 'string-methods',
      title: 'String Methods',
      estimatedMinutes: 7,
      phases: [
        {
          type: 'explain',
          content: `Strings in JavaScript are primitive, immutable, UTF-16 encoded sequences. If you know Python's string methods, JavaScript's are very similar in spirit — but the method names and some behaviors differ. If you know Java's \`String\` class, you'll feel right at home with the API.

**Template Literals (Backticks):**
JavaScript's most modern string feature — like Python's f-strings:

\`\`\`js
const name = "ThunderLabs";
const year = 2025;
console.log(\`Welcome to \${name} in \${year}!\`);
// Python equivalent: f"Welcome to {name} in {year}!"
\`\`\`

Template literals also support multi-line strings without escape characters.

**Searching:**

\`\`\`js
const str = "JavaScript is awesome";
str.includes("Script")     // true (Python: "Script" in str)
str.startsWith("Java")     // true (Python: str.startswith("Java"))
str.endsWith("some")       // true
str.indexOf("is")          // 11 (Python: str.index("is") or str.find("is"))
str.lastIndexOf("a")       // 3
\`\`\`

**Extracting:**

\`\`\`js
str.slice(0, 4)            // "Java" (Python: str[0:4])
str.slice(-7)              // "awesome" (negative index from end)
str.substring(0, 4)        // "Java" (similar to slice, but no negatives)
str.charAt(0)              // "J" (or just str[0])
\`\`\`

**Transforming (returns NEW string — strings are immutable):**

\`\`\`js
"  hello  ".trim()         // "hello" (Python: "  hello  ".strip())
"  hello  ".trimStart()    // "hello  "
"hello".toUpperCase()      // "HELLO"
"HELLO".toLowerCase()      // "hello"
"hello".padStart(10, ".")  // ".....hello"
"ha".repeat(3)             // "hahaha" (Python: "ha" * 3)
"a-b-c".split("-")        // ["a", "b", "c"] (same as Python)
"hello".replace("l", "L") // "heLlo" — only replaces FIRST match!
"hello".replaceAll("l","L") // "heLLo" — replaces all
\`\`\`

**The \`replace\` Gotcha:**
Unlike Python's \`str.replace()\` which replaces ALL occurrences by default, JavaScript's \`.replace()\` only replaces the FIRST match unless you use \`.replaceAll()\` or a regex with the global flag \`/g\`:

\`\`\`js
"hello".replace("l", "L")      // "heLlo" (first only!)
"hello".replace(/l/g, "L")     // "heLLo" (regex global flag)
\`\`\`

This is one of the most common string-related bugs in JavaScript.`,
        },
        {
          type: 'try',
          starterCode: `// 🧪 Master JavaScript string methods

const sentence = "JavaScript powers the modern web";

// Searching
console.log("includes 'powers':", sentence.includes("powers"));
console.log("startsWith 'Java':", sentence.startsWith("Java"));
console.log("indexOf 'the':", sentence.indexOf("the"));

// Extracting
console.log("slice(0,10):", sentence.slice(0, 10));
console.log("slice(-3):", sentence.slice(-3));

// Template literals
const lang = "JavaScript";
const age = 2025 - 1995;
console.log(\`\${lang} is \${age} years old!\`);

// Transforming
console.log("trim:", "  hello  ".trim());
console.log("toUpperCase:", "thunder".toUpperCase());
console.log("padStart:", "42".padStart(5, "0"));
console.log("repeat:", "⚡".repeat(3));

// The replace gotcha!
console.log("replace (first only):", "banana".replace("a", "o"));
console.log("replaceAll:", "banana".replaceAll("a", "o"));

// Split and join
const parts = "one-two-three".split("-");
console.log("split:", JSON.stringify(parts));
console.log("join:", parts.join(" + "));
`,
          expectedOutput: `includes 'powers': true
startsWith 'Java': true
indexOf 'the': 22
slice(0,10): JavaScript
slice(-3): web
JavaScript is 30 years old!
trim: hello
toUpperCase: THUNDER
padStart: 00042
repeat: ⚡⚡⚡
replace (first only): bonana
replaceAll: bonono
split: ["one","two","three"]
join: one + two + three`,
        },
        {
          type: 'predict',
          mcq: {
            question: 'What is the output of this code?',
            codeSnippet: `const str = "Hello";
str[0] = "h";
console.log(str);
console.log(str.length);`,
            options: [
              { id: 'a', label: '"hello" and 5', isCorrect: false },
              { id: 'b', label: '"Hello" and 5', isCorrect: true },
              { id: 'c', label: 'TypeError', isCorrect: false },
              { id: 'd', label: '"hHello" and 6', isCorrect: false },
            ],
            explanation: `Strings in JavaScript are *immutable* — you cannot change individual characters. \`str[0] = "h"\` silently fails in non-strict mode (no error, no change). In strict mode, it would throw a TypeError. The string remains "Hello" with a length of 5. This is the same as Python, where \`str[0] = "h"\` raises a TypeError. Java strings are also immutable. To modify a string in JavaScript, you must create a new one: \`const newStr = "h" + str.slice(1)\`. The silent failure in non-strict mode is particularly dangerous — your code appears to work but the string is never actually modified.`,
            concept: 'String immutability',
          },
        },
      ],
    },
  ],
}

export default numbersStrings
