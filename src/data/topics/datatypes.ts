import type { Topic } from '../types'

const datatypes: Topic = {
  id: 'datatypes',
  title: 'Data Types & Type System',
  description: 'Learn JavaScript\'s 7 primitive types, understand the critical difference between value and reference types, and discover why typeof sometimes lies to you.',
  icon: '🧬',
  subtopics: [
    {
      id: 'the-7-primitives',
      title: 'The 7 Primitives',
      estimatedMinutes: 7,
      phases: [
        {
          type: 'explain',
          content: `JavaScript has exactly 7 primitive types and 1 non-primitive type (Object). If you're coming from Java, you know the distinction between primitives (\`int\`, \`boolean\`) and reference types (\`String\`, \`Integer\`). JavaScript has a similar split, but the primitives are different.

**The 7 Primitive Types:**

\`\`\`js
typeof "hello"      // "string"
typeof 42           // "number"
typeof true         // "boolean"
typeof undefined    // "undefined"
typeof null         // "object"  ← the famous bug!
typeof Symbol()     // "symbol"
typeof 42n          // "bigint"
\`\`\`

1. **String** — text data, like Python's \`str\` or Java's \`String\`
2. **Number** — all numbers are 64-bit floating point (no int vs float distinction like Python/Java!)
3. **Boolean** — \`true\` or \`false\` (lowercase, unlike Python's \`True\`/\`False\`)
4. **undefined** — declared but not assigned (no equivalent in Python/Java)
5. **null** — intentional absence of value (like Python's \`None\` or Java's \`null\`)
6. **Symbol** (ES6) — unique identifiers, no equivalent in Python/Java
7. **BigInt** (ES2020) — arbitrary precision integers, like Python's unlimited \`int\`

**Key Differences from Other Languages:**

JavaScript has NO separate integer type. \`5\` and \`5.0\` are the same type. This is unlike Java (\`int\` vs \`double\`), C++ (\`int\` vs \`float\`), and even Python (which has distinct \`int\` and \`float\` types).

JavaScript distinguishes \`undefined\` from \`null\`. In Python, you only have \`None\`. In Java, you only have \`null\`. Having two "nothing" values is a source of endless confusion:

\`\`\`js
let x;        // x is undefined (not assigned)
let y = null; // y is null (intentionally empty)
console.log(x == y);  // true (loose equality)
console.log(x === y); // false (strict equality)
\`\`\`

All primitives are *immutable* and compared *by value*. When you pass a string to a function, JavaScript copies the value — the original can't be changed. This is the same as Java's primitive behavior and Python's immutable types like \`str\` and \`int\`.`,
        },
        {
          type: 'try',
          starterCode: `// 🧪 Explore all 7 primitive types

// 1. String
console.log(typeof "ThunderLabs");

// 2. Number — no separate integer type!
console.log(typeof 42);
console.log(typeof 3.14);
console.log(42 === 42.0); // Same type, same value!

// 3. Boolean
console.log(typeof true);

// 4. undefined — the "not assigned" value
let unassigned;
console.log(typeof unassigned);

// 5. null — the "intentionally empty" value
console.log(typeof null); // Surprise!

// 6. Symbol — unique identifier
const sym = Symbol("description");
console.log(typeof sym);

// 7. BigInt — for very large integers
console.log(typeof 9007199254740991n);

// Bonus: undefined vs null
console.log(undefined == null);   // loose equality
console.log(undefined === null);  // strict equality
`,
          expectedOutput: `string
number
number
true
boolean
undefined
object
symbol
bigint
true
false`,
        },
        {
          type: 'predict',
          mcq: {
            question: 'What is the output of this code?',
            codeSnippet: `console.log(typeof typeof 42);`,
            options: [
              { id: 'a', label: '"number"', isCorrect: false },
              { id: 'b', label: '"string"', isCorrect: true },
              { id: 'c', label: '"typeof"', isCorrect: false },
              { id: 'd', label: 'SyntaxError', isCorrect: false },
            ],
            explanation: `This is a fun trick question. Work from the inside out: \`typeof 42\` evaluates to the *string* \`"number"\`. Then \`typeof "number"\` evaluates to \`"string"\`, because \`"number"\` is a string value. The \`typeof\` operator always returns a string, so \`typeof typeof anything\` will always be \`"string"\`. This is a great reminder that \`typeof\` doesn't return a type — it returns a string *describing* the type.`,
            concept: 'typeof always returns a string',
          },
        },
      ],
    },
    {
      id: 'value-vs-reference',
      title: 'Value vs Reference',
      estimatedMinutes: 8,
      phases: [
        {
          type: 'explain',
          animationKey: 'MemoryModelAnim',
          content: `Understanding the difference between value types and reference types is critical in JavaScript — and it's where many bugs hide. If you know Java, you already understand this concept for objects vs primitives. If you know Python, every variable is a reference, but immutable types *behave* like values.

**Primitives are Copied by Value**
When you assign a primitive to another variable, JavaScript copies the actual value:

\`\`\`js
let a = 10;
let b = a;    // b gets a COPY of the value 10
b = 20;
console.log(a); // 10 — unchanged! a and b are independent.
\`\`\`

**Objects are Copied by Reference**
When you assign an object (including arrays and functions), JavaScript copies the *reference* (memory address), not the object itself:

\`\`\`js
let arr1 = [1, 2, 3];
let arr2 = arr1;    // arr2 points to the SAME array
arr2.push(4);
console.log(arr1);  // [1, 2, 3, 4] — arr1 is affected!
\`\`\`

This is exactly how Java handles objects — modifying an object through one reference affects all references. Python works the same way: \`list2 = list1\` makes both names point to the same list.

**Equality with References**
Two objects with identical contents are NOT equal — because equality checks the *reference*, not the *contents*:

\`\`\`js
console.log([1, 2] === [1, 2]); // false — different objects!
console.log({} === {});          // false — different objects!
\`\`\`

This trips up every beginner. In Python, \`[1, 2] == [1, 2]\` is \`True\` because Python compares list *contents*. In Java, you must use \`.equals()\` for content comparison. In JavaScript, \`===\` on objects *always* compares references.

**How to Actually Copy Objects**
To make a true copy (not a reference), you need to explicitly clone:

\`\`\`js
const original = { name: "Thunder", scores: [10, 20] };
const shallow = { ...original };        // Spread operator — shallow copy
const deep = JSON.parse(JSON.stringify(original)); // Deep copy (simple objects only)
\`\`\`

Shallow copies only copy one level deep — nested objects are still shared references. This is exactly the same limitation as Python's \`copy.copy()\` vs \`copy.deepcopy()\`.`,
        },
        {
          type: 'try',
          starterCode: `// 🧪 Value vs Reference in action

// 1. Primitives — independent copies
let x = "hello";
let y = x;
y = "world";
console.log("x:", x, "| y:", y); // x unchanged

// 2. Objects — shared references
let user1 = { name: "Alice", age: 25 };
let user2 = user1;
user2.name = "Bob";
console.log("user1:", user1.name); // user1 affected!

// 3. Arrays — also references
let nums1 = [1, 2, 3];
let nums2 = nums1;
nums2.push(4);
console.log("nums1:", JSON.stringify(nums1)); // nums1 affected!

// 4. Shallow copy with spread
let original = { a: 1, b: { c: 2 } };
let copy = { ...original };
copy.a = 99;
copy.b.c = 99;
console.log("original.a:", original.a);   // Not affected (primitive)
console.log("original.b.c:", original.b.c); // Affected! (nested ref)

// 5. Object equality
console.log([1, 2, 3] === [1, 2, 3]);
console.log({ a: 1 } === { a: 1 });
`,
          expectedOutput: `x: hello | y: world
user1: Bob
nums1: [1,2,3,4]
original.a: 1
original.b.c: 99
false
false`,
        },
        {
          type: 'predict',
          mcq: {
            question: 'What does this code log?',
            codeSnippet: `function modify(obj, num) {
  obj.x = 10;
  num = 10;
}
let myObj = { x: 1 };
let myNum = 1;
modify(myObj, myNum);
console.log(myObj.x, myNum);`,
            options: [
              { id: 'a', label: '1 1', isCorrect: false },
              { id: 'b', label: '10 10', isCorrect: false },
              { id: 'c', label: '10 1', isCorrect: true },
              { id: 'd', label: '1 10', isCorrect: false },
            ],
            explanation: `When you pass an object to a function, you pass the *reference*. So \`obj.x = 10\` modifies the original object. But when you pass a primitive like \`num\`, you pass a *copy* of the value. So \`num = 10\` only changes the local parameter, not the original \`myNum\`. This is called "pass by sharing" — objects are passed by reference (shared), primitives are passed by value (copied). Java works identically: object parameters share references, primitives are copied. Python also works this way — mutable objects (lists, dicts) can be modified in-place, but reassigning the parameter name doesn't affect the caller.`,
            concept: 'Pass by value vs pass by reference',
          },
        },
      ],
    },
    {
      id: 'typeof-and-its-lies',
      title: 'typeof and Its Lies',
      estimatedMinutes: 6,
      phases: [
        {
          type: 'explain',
          content: `The \`typeof\` operator is JavaScript's built-in way to check a value's type at runtime. It sounds simple, but \`typeof\` has several well-known quirks that make it unreliable for certain checks. Understanding when \`typeof\` lies is essential for writing bulletproof code.

**The Normal Cases:**

\`\`\`js
typeof "hello"     // "string"    ✓
typeof 42          // "number"    ✓
typeof true        // "boolean"   ✓
typeof undefined   // "undefined" ✓
typeof Symbol()    // "symbol"    ✓
typeof 42n         // "bigint"    ✓
\`\`\`

**The Lies:**

\`\`\`js
typeof null        // "object"    ✗ — should be "null"!
typeof []          // "object"    ✗ — doesn't tell you it's an array
typeof {}          // "object"    ← same as array!
typeof function(){} // "function" ← technically objects, but gets special treatment
\`\`\`

**Lie #1: \`typeof null === "object"\`**
This is a bug from JavaScript's first implementation in 1995. Values were stored with a type tag, and the tag for objects was \`000\` — which was also the value for \`null\`. The fix was proposed for ES6 but rejected because it would break too much existing code.

**Lie #2: Arrays are "object"**
\`typeof []\` returns \`"object"\` because arrays ARE objects in JavaScript. To properly check for arrays, use \`Array.isArray()\`:

\`\`\`js
Array.isArray([1, 2, 3]); // true
Array.isArray("hello");    // false
\`\`\`

**Lie #3: Functions get special treatment**
Functions are technically objects too, but \`typeof\` returns \`"function"\` for them. This is actually helpful — but inconsistent with how arrays are handled.

In Python, you'd use \`type()\` or \`isinstance()\` for reliable type checking. In Java, \`instanceof\` handles this. In JavaScript, you need a combination of \`typeof\`, \`Array.isArray()\`, \`instanceof\`, and \`Object.prototype.toString.call()\` for truly reliable type checking:

\`\`\`js
Object.prototype.toString.call([]);   // "[object Array]"
Object.prototype.toString.call(null); // "[object Null]"
\`\`\`

This last approach is the most reliable but also the most verbose. Welcome to JavaScript!`,
        },
        {
          type: 'try',
          starterCode: `// 🧪 Discover typeof's quirks

// The "normal" cases
console.log("string:", typeof "hello");
console.log("number:", typeof 42);
console.log("boolean:", typeof true);
console.log("undefined:", typeof undefined);

// The "lies"
console.log("null:", typeof null);           // Bug!
console.log("array:", typeof [1, 2, 3]);     // Unhelpful
console.log("object:", typeof { a: 1 });     // Same as array!
console.log("function:", typeof function(){}); // Special treatment

// Better alternatives
console.log("Array.isArray([]):", Array.isArray([]));
console.log("Array.isArray({}):", Array.isArray({}));

// The bulletproof method
console.log(Object.prototype.toString.call(null));
console.log(Object.prototype.toString.call([]));
console.log(Object.prototype.toString.call({}));
console.log(Object.prototype.toString.call(42));
`,
          expectedOutput: `string: string
number: number
boolean: boolean
undefined: undefined
null: object
array: object
object: object
function: function
Array.isArray([]): true
Array.isArray({}): false
[object Null]
[object Array]
[object Object]
[object Number]`,
        },
        {
          type: 'predict',
          mcq: {
            question: 'What does this code output?',
            codeSnippet: `console.log(typeof NaN);
console.log(NaN === NaN);`,
            options: [
              { id: 'a', label: '"number" and true', isCorrect: false },
              { id: 'b', label: '"NaN" and false', isCorrect: false },
              { id: 'c', label: '"number" and false', isCorrect: true },
              { id: 'd', label: '"undefined" and false', isCorrect: false },
            ],
            explanation: `\`NaN\` stands for "Not a Number," but ironically, \`typeof NaN\` returns \`"number"\`. This is because NaN is defined by the IEEE 754 floating-point standard as a special numeric value representing an invalid computation result. Even more confusing: \`NaN\` is the ONLY value in JavaScript that is not equal to itself. \`NaN === NaN\` is \`false\`. To check for NaN, you must use \`Number.isNaN(value)\` or the older \`isNaN(value)\` (which has its own coercion quirks). In Python, \`float('nan') == float('nan')\` is also \`False\` — this behavior comes from the IEEE 754 spec, not JavaScript specifically. Java's \`Double.NaN == Double.NaN\` is also \`false\`.`,
            concept: 'NaN is a number that doesn\'t equal itself',
          },
        },
      ],
    },
  ],
}

export default datatypes
