import { useState } from 'react'
import { getWrongAnswerExplanation } from '../lib/groq'

export function useGroq() {
  const [explanation, setExplanation] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchExplanation = async (
    params: Parameters<typeof getWrongAnswerExplanation>[0]
  ) => {
    setLoading(true)
    setError(null)
    setExplanation(null)
    try {
      const result = await getWrongAnswerExplanation(params)
      setExplanation(result)
    } catch (e) {
      setError(
        e instanceof Error
          ? e.message
          : 'Could not load explanation. Check your API key.'
      )
    } finally {
      setLoading(false)
    }
  }

  const reset = () => {
    setExplanation(null)
    setError(null)
    setLoading(false)
  }

  return { explanation, loading, error, fetchExplanation, reset }
}
