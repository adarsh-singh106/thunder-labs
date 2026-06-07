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

export async function getTaskHintOrExplanation(params: {
  instruction: string
  taskData: any
  knownLanguage: string
  isSkip: boolean
}): Promise<string> {
  const { instruction, taskData, knownLanguage, isSkip } = params

  const prompt = isSkip
    ? `You are an expert programming instructor. A student who knows ${knownLanguage} gave up on the following task and decided to skip it.
Task Instruction: ${instruction}
Task Details: ${JSON.stringify(taskData)}

Give them a detailed explanation from first principles. Explain the underlying mental model they need to understand to solve this type of problem in JavaScript. DO NOT use markdown lists. DO NOT just give the answer—give the underlying logic and why the task was designed this way. Keep it to 3-4 paragraphs.`
    : `You are an expert programming instructor. A student who knows ${knownLanguage} is stuck on the following task.
Task Instruction: ${instruction}
Task Details: ${JSON.stringify(taskData)}

Give them a gentle, helpful hint that guides them toward the answer without giving it away directly. Relate it to ${knownLanguage} if possible. Keep it under 3 sentences.`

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

  const response = await fetch(GROQ_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: GROQ_MODEL,
      messages: [{ role: 'user', content: prompt }],
      max_tokens: isSkip ? 600 : 200,
      temperature: 0.5,
    }),
  })

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}))
    throw new Error(`Groq API error: ${response.status} ${errorData.error?.message || response.statusText}`)
  }

  const data = await response.json()
  const content = data.choices?.[0]?.message?.content
  if (!content) throw new Error('AI returned empty response')
  
  return content
}
