import type { Topic } from '../types'

const eventLoop: Topic = {
  id: 'event-loop',
  title: 'The Event Loop',
  description: 'Understand the micro and macro task queues and how JavaScript handles async operations.',
  icon: 'RefreshCw',
  subtopics: [
    {
      id: 'the-event-loop-sandbox',
      title: 'Interactive Event Loop',
      estimatedMinutes: 5,
      phases: [
        {
          type: 'explain',
          content: `JavaScript is single-threaded, meaning it can only execute one piece of code at a time on its main thread (the Call Stack). 
          
But if it's single-threaded, how does it handle network requests or timeouts without freezing the entire page? The answer is the browser's **Web APIs** combined with the **Event Loop**.

When you call \`setTimeout()\` or make a fetch request, JavaScript hands that work off to the browser (Web APIs) and keeps executing the rest of your synchronous code.

Once the Web API finishes its work, it doesn't just jam the callback function back onto the stack. Instead, it places it into a queue:
- **Macrotask Queue** (Timeouts, Intervals, DOM events)
- **Microtask Queue** (Promises)

The **Event Loop** is a continuously running process that checks two things:
1. Is the Call Stack empty?
2. Are there any pending tasks in the queues?

If the stack is empty, it takes the first task from the queue and pushes it onto the stack to execute. **Microtasks always have higher priority than Macrotasks!**

Play with the interactive sandbox below to see this dance in action. Watch how synchronous code executes first, then microtasks (Promises), and finally macrotasks (Timeouts).`,
          animationKey: 'EventLoopSandbox'
        },
        {
          type: 'try',
          starterCode: `// Challenge: Can you predict the output order?
console.log("1");

setTimeout(() => {
  console.log("2");
}, 0);

Promise.resolve().then(() => {
  console.log("3");
});

console.log("4");`,
          expectedOutput: `1
4
3
2`
        },
        {
          type: 'predict',
          mcqs: [
            {
              question: 'What is the correct order of execution priorities in the Event Loop?',
              codeSnippet: `// Concept Check`,
              options: [
                { id: 'a', label: 'Call Stack → Macrotask Queue → Microtask Queue', isCorrect: false },
                { id: 'b', label: 'Call Stack → Microtask Queue → Macrotask Queue', isCorrect: true },
                { id: 'c', label: 'Microtask Queue → Call Stack → Macrotask Queue', isCorrect: false },
                { id: 'd', label: 'They all execute at the exact same time', isCorrect: false }
              ],
              explanation: 'The Call Stack (synchronous code) must empty first. Then, the Event Loop processes the entire Microtask Queue (Promises). Finally, it processes one task from the Macrotask Queue (Timeouts/Intervals).',
              concept: 'Event Loop Priorities'
            }
          ]
        }
      ]
    }
  ]
}

export default eventLoop
