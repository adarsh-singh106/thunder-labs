import type { Topic } from '../types'

const introduction: Topic = {
  id: 'introduction',
  title: 'Introduction to JavaScript',
  description: 'The insane history of how a language built in 10 days conquered the world, and why C++ is not running in your browser.',
  icon: 'History',
  subtopics: [
    {
      id: 'browser-war',
      title: 'The Browser War & 10 Days in May',
      estimatedMinutes: 5,
      phases: [
        {
          type: 'explain',
          content: `Before you write a single line of JavaScript, you must understand *why* it exists. In 1995, web pages were static. Netscape wanted the web to come alive.

They partnered with Sun Microsystems, who had just built **Java**. The dream was to run Java applets inside the browser, making the underlying OS (Windows) irrelevant—a direct attack on Microsoft.

But Java was too heavy. It ran in a sealed box, started slowly, and was meant for professional engineers. Netscape realized they needed a **second** language—a lightweight "glue" language that web designers could weave directly into HTML to handle button clicks and basic form validation.

Netscape engineer Brendan Eich was hired to build this glue language. Under immense pressure, he built the prototype in roughly **10 days in May 1995**.

> [!WARNING]
> Because of marketing pressure, he was forced to make it look like Java's "silly little brother." They named it JavaScript just to ride Java's hype. **Java and JavaScript are as related as "car" and "carpet."**

Fast forward 30 years: Java applets were evicted from browsers due to security and speed issues. The silly little glue language became the foundation of the modern web.

\`\`\`animation
FormValidationAnim
\`\`\`
`,
        },
        {
          type: 'try',
          challenges: [
            {
              id: 'intro-1',
              type: 'code',
              instruction: 'Experience the "glue" language. Write a simple console.log command that outputs "Hello World".',
              codeTask: {
                starterCode: '// Type console.log("Hello World"); below\n',
                testCode: `if (!output.some(l => l.includes('Hello World'))) throw new Error('TEST_FAIL: Make sure you log exactly "Hello World".');`
              },
              hint: "Use `console.log()` and pass the string inside quotes.",
              explanation: "This is the entry point to JavaScript. Unlike Java, you didn't have to define a class or a main method. It just runs!"
            },
            {
              id: 'intro-1-2',
              type: 'fill-blanks',
              instruction: 'Fill in the blank to log a number.',
              blankTask: {
                template: "console.____(42);",
                answers: ['log'],
                options: ['print', 'log', 'write', 'echo']
              },
              explanation: "JavaScript uses console.log, unlike Python's print or PHP's echo."
            }
          ]
        },
        {
          type: 'predict',
          mcqs: [
            {
              question: 'Why did JavaScript win the browser war against Java?',
              codeSnippet: ``,
              options: [
                { id: 'a', label: 'It was much faster than Java.', isCorrect: false },
                { id: 'b', label: 'It was woven directly into the page and ran instantly without plugins, whereas Java sat in a slow, isolated sandbox box.', isCorrect: true },
                { id: 'c', label: 'It was better designed.', isCorrect: false },
                { id: 'd', label: 'Microsoft bought JavaScript.', isCorrect: false },
              ],
              explanation: `JavaScript won by being in the right place. It required no plugins, started instantly, and could easily manipulate the HTML page around it.`,
              concept: 'JavaScript History',
            },
            {
              question: 'How long did it take Brendan Eich to build the first prototype of JavaScript?',
              codeSnippet: ``,
              options: [
                { id: 'a', label: '10 Months', isCorrect: false },
                { id: 'b', label: '10 Days', isCorrect: true },
                { id: 'c', label: '3 Years', isCorrect: false },
                { id: 'd', label: 'He just copied Java', isCorrect: false },
              ],
              explanation: `It was famously built in roughly 10 days in May 1995 under intense pressure from Netscape.`,
              concept: 'JavaScript Origins',
            }
          ],
        },
      ],
    },
    {
      id: 'security-sandbox',
      title: 'Why Not C++ in the Browser?',
      estimatedMinutes: 6,
      phases: [
        {
          type: 'explain',
          content: `You might ask: "If we wanted a fast language, why not just run C++ in the browser?"

The answer is **Security and Sandboxing.**

C++ is incredibly powerful. It gives you raw, low-level control over the operating system and memory. If a browser ran arbitrary C++ code from a random website, that code could easily:
- Execute system commands like \`system("rm -rf /")\` and wipe your hard drive.
- Open \`<fstream>\` and read your private files.
- Use raw pointers to peek into memory and steal passwords.

\`\`\`lab
// This is JavaScript. It is sandboxed!
// Try to access the file system (this will fail)
try {
  const fs = require('fs');
} catch (error) {
  console.log("Safe! Browser blocked it:", error.message);
}
\`\`\`

JavaScript is executed inside a **Sandbox**. It has absolutely zero access to your file system, your operating system processes, or your raw RAM addresses unless the browser explicitly provides a safe API.

Furthermore, in 1995, consumer PCs had **4MB to 8MB of RAM**. Running a full, heavy C++ runtime alongside Windows 95 and the browser was simply physically impossible.
`,
        },
        {
          type: 'try',
          challenges: [
            {
              id: 'intro-2',
              type: 'fill-blanks',
              instruction: 'Fill in the blanks regarding the browser environment.',
              blankTask: {
                template: "Unlike C++, JavaScript runs in a secure ____ and does not have direct access to the ____ system or raw memory.",
                answers: ['sandbox', 'file'],
                options: ['sandbox', 'file', 'compiler', 'network', 'kernel']
              },
              hint: "Browsers isolate code in a safe container, and prevent access to your hard drive.",
              explanation: "The sandbox is the security boundary that prevents malicious websites from destroying your computer or reading your personal data."
            }
          ]
        },
        {
          type: 'predict',
          mcqs: [
            {
              question: 'Which of the following is a primary reason JavaScript uses Automatic Garbage Collection?',
              codeSnippet: ``,
              options: [
                { id: 'a', label: 'To make the language run faster.', isCorrect: false },
                { id: 'b', label: 'Because web designers (the original target audience) shouldn\'t have to deal with manual memory allocation and the catastrophic memory leak bugs that come with it.', isCorrect: true },
                { id: 'c', label: 'To save hard drive space.', isCorrect: false },
                { id: 'd', label: 'Because it was a marketing requirement from Sun.', isCorrect: false },
              ],
              explanation: `Manual memory management (like in C++) is incredibly prone to memory leaks. By handling it automatically, JS became forgiving and accessible to non-engineers.`,
              concept: 'Garbage Collection',
            }
          ],
        },
      ],
    }
  ],
}

export default introduction
