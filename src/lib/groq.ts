const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions'
const GROQ_MODEL = 'llama-3.3-70b-versatile'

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

  const storeData = localStorage.getItem('thunderlabs-user')
  let storeApiKey = null
  if (storeData) {
    try {
      storeApiKey = JSON.parse(storeData).state.groqApiKey
    } catch (e) {}
  }
  const apiKey = storeApiKey || import.meta.env.VITE_GROQ_API_KEY

  if (!apiKey) {
    throw new Error('API Key missing. Click "Settings" in the navbar to add your Groq API Key.')
  }

  console.log('[ThunderLabs] Calling Groq API...')

  const response = await fetch(GROQ_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: GROQ_MODEL,
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 500,
      temperature: 0.4,
    }),
  })

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}))
    console.error('Groq API Error Details:', errorData)
    throw new Error(`Groq API error: ${response.status} ${errorData.error?.message || response.statusText}`)
  }

  const data = await response.json()
  console.log('[ThunderLabs] Groq response:', data)

  const content = data.choices?.[0]?.message?.content
  if (!content) {
    throw new Error('AI returned empty response')
  }
  return content
}
