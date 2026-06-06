const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions'
const GROQ_MODEL = 'llama-3.1-70b-versatile'

export async function getWrongAnswerExplanation(params: {
  concept: string
  codeSnippet: string
  correctAnswer: string
  userAnswer: string
  knownLanguage: string
}): Promise<string> {
  const { concept, codeSnippet, correctAnswer, userAnswer, knownLanguage } = params

  const prompt = `You are a JavaScript instructor. A student who knows ${knownLanguage} got an MCQ wrong.

Concept being tested: ${concept}
Code snippet:
\`\`\`js
${codeSnippet}
\`\`\`
Correct answer: ${correctAnswer}
Student selected: ${userAnswer}

Respond with EXACTLY 3 lines. No markdown. No bullet points. No extra text.
Line 1: Why the student's answer made intuitive sense (validate their thinking, be kind)
Line 2: The specific JavaScript rule or behavior they are missing (be precise and technical)
Line 3: A one-sentence memory hook they can use to remember this rule forever`

  const apiKey = import.meta.env.VITE_GROQ_API_KEY

  if (!apiKey) {
    throw new Error('VITE_GROQ_API_KEY is not set. Add it to your .env.local file.')
  }

  const response = await fetch(GROQ_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: GROQ_MODEL,
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 200,
      temperature: 0.4,
    }),
  })

  if (!response.ok) {
    throw new Error(`Groq API error: ${response.status} ${response.statusText}`)
  }

  const data = await response.json()
  return data.choices[0].message.content
}
