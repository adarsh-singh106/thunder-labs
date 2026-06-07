import type { Topic } from '../types'

const controlFlow: Topic = {
  id: 'control-flow',
  title: 'Control Flow & Loops',
  description: 'Master decision making with if/else chains and learn to control repetition with loops.',
  icon: 'GitBranch',
  subtopics: [
    {
      id: 'if-else',
      title: 'if, else, and else if',
      estimatedMinutes: 6,
      phases: [
        {
          type: 'explain',
          content: `Control flow is how you tell the computer to make decisions. It's like a flowchart.

**1. The Basic \`if\` Statement**
The code inside the block only runs if the condition is truthy.

\`\`\`lab
let temperature = 30;

if (temperature > 25) {
  console.log("It's a hot day! Wear shorts.");
}
\`\`\`

**2. The \`if...else\` Statement**
Provides a fallback if the condition is false. One of the blocks is guaranteed to run.

\`\`\`lab
let age = 16;

if (age >= 18) {
  console.log("You are old enough to vote.");
} else {
  console.log("You are not old enough to vote yet.");
}
\`\`\`

**3. The \`if...else if...else\` Chain**
Allows you to check multiple conditions in order. It evaluates top to bottom, and stops at the very first true condition!

\`\`\`mermaid
graph TD
    A[Start] --> B{score >= 90?}
    B -- Yes --> C["Grade: A"]
    B -- No --> D{score >= 80?}
    D -- Yes --> E["Grade: B"]
    D -- No --> F{score >= 70?}
    F -- Yes --> G["Grade: C"]
    F -- No --> H["Grade: F"]
    C --> I[Exit Chain]
    E --> I
    G --> I
    H --> I
\`\`\`

\`\`\`lab
let score = 85;

if (score >= 90) {
  console.log("Grade: A");
} else if (score >= 80) {
  console.log("Grade: B"); // It prints this and skips the rest!
} else if (score >= 70) {
  console.log("Grade: C");
} else {
  console.log("Grade: F");
}
\`\`\`

`,
        },
        {
          type: 'try',
          challenges: [
            {
              id: 'cf-1',
              type: 'code',
              instruction: 'Write an if/else chain that logs "Child" for age < 13, "Teen" for age < 18, and "Adult" for everyone else. Test it with age = 15.',
              codeTask: {
                starterCode: 'let age = 15;\n\n// Write your if/else chain here\n\n',
                testCode: `if (!output.some(l => l.includes('Teen'))) throw new Error('TEST_FAIL: The output must be exactly "Teen".');`
              },
              hint: "Use `if (age < 13)`, then `else if (age < 18)`, then an `else` block.",
              explanation: "The chain evaluates top to bottom. `age < 13` is false, so it moves to `age < 18`, which is true. It logs 'Teen' and exits the chain."
            }
          ]
        },
        {
          type: 'predict',
          mcqs: [
            {
              question: 'In an if/else if/else chain, what happens if multiple conditions evaluate to true?',
              codeSnippet: `let x = 10;\nif (x > 5) console.log("A");\nelse if (x > 8) console.log("B");`,
              options: [
                { id: 'a', label: 'It prints both A and B.', isCorrect: false },
                { id: 'b', label: 'It throws a SyntaxError.', isCorrect: false },
                { id: 'c', label: 'It only prints A and skips the rest.', isCorrect: true },
                { id: 'd', label: 'It only prints B.', isCorrect: false },
              ],
              explanation: `An if/else chain stops executing the moment it finds the first truthy condition. Because \`x > 5\` is true, it executes that block and completely ignores the \`else if\`.`,
              concept: 'if/else chain short-circuiting',
            }
          ],
        },
      ],
    },
    {
      id: 'loops',
      title: 'For & While Loops',
      estimatedMinutes: 8,
      phases: [
        {
          type: 'explain',
          content: `Loops allow you to repeat actions.

**1. The \`for\` Loop**
Use this when you know exactly how many times you want to repeat something. It has 3 parts: Initialization, Condition, and Final-Expression.

\`\`\`lab
// Start at 1; keep going while i <= 5; after each loop, add 1 to i
for (let i = 1; i <= 5; i++) {
  console.log("Repetition number:", i);
}
\`\`\`

**2. The \`while\` Loop**
Use this when you want to keep looping as long as a condition is true, without knowing exactly how many times it will run.

> [!WARNING]
> If you forget to update the condition inside the loop, it will run forever (an infinite loop) and crash the browser!

\`\`\`lab
let health = 10;

while (health > 0) {
  console.log("Attacking! Health is:", health);
  health -= 3; // Crucial: We must reduce health so the loop eventually stops!
}

console.log("Defeated!");
\`\`\`
`,
        },
        {
          type: 'try',
          challenges: [
            {
              id: 'loop-1',
              type: 'fill-blanks',
              instruction: 'Fill in the blanks to create a valid `for` loop that counts from 0 to 4.',
              blankTask: {
                template: "for (let i = 0; ____; ____) {\n  console.log(i);\n}",
                answers: ['i < 5', 'i++'],
                options: ['i < 5', 'i < 4', 'i++', 'i--', 'i = 5']
              },
              hint: "You want the condition to be true while `i` is less than 5, and you want to increment `i` by 1 each time.",
              explanation: "The condition `i < 5` ensures the loop runs for 0, 1, 2, 3, and 4. `i++` increments the counter after each execution."
            }
          ]
        },
        {
          type: 'predict',
          mcqs: [
            {
              question: 'What is the biggest danger of a `while` loop?',
              codeSnippet: ``,
              options: [
                { id: 'a', label: 'It is slower than a for loop.', isCorrect: false },
                { id: 'b', label: 'If the condition variable is never updated inside the loop, it creates an infinite loop that crashes the program.', isCorrect: true },
                { id: 'c', label: 'It can only count up to 1000.', isCorrect: false },
                { id: 'd', label: 'It cannot be used with arrays.', isCorrect: false },
              ],
              explanation: `A while loop relies entirely on its condition eventually evaluating to false. If you forget to mutate the variables involved in the condition, it will run forever.`,
              concept: 'Infinite loops',
            }
          ],
        },
      ],
    }
  ],
}

export default controlFlow
