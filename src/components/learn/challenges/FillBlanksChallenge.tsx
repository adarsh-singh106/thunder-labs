import { useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { useSound } from '../../../hooks/useSound'
import Button from '../../ui/Button'

interface FillBlanksChallengeProps {
  template: string
  answers: string[]
  options?: string[]
  onSuccess: () => void
}

export default function FillBlanksChallenge({ template, answers, options, onSuccess }: FillBlanksChallengeProps) {
  const parts = template.split('____')
  const [inputs, setInputs] = useState<string[]>(Array(answers.length).fill(''))
  const [isSuccess, setIsSuccess] = useState(false)
  const { playSound } = useSound()

  const handleInputChange = (index: number, value: string) => {
    const newInputs = [...inputs]
    newInputs[index] = value
    setInputs(newInputs)
  }

  const checkAnswers = () => {
    const isCorrect = inputs.every((val, i) => val.trim() === answers[i])
    if (isCorrect) {
      playSound('success')
      setIsSuccess(true)
      setTimeout(onSuccess, 1500)
    } else {
      playSound('pop')
      // Optional: shake animation state could go here
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {options && options.length > 0 && (
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
          <span style={{ fontSize: 13, color: 'var(--text-secondary)', fontWeight: 600 }}>Word Bank:</span>
          {options.map((opt, i) => (
            <div key={i} style={{ padding: '6px 14px', background: 'rgba(99, 102, 241, 0.1)', border: '1px solid rgba(99, 102, 241, 0.3)', borderRadius: 16, fontSize: 13, fontFamily: 'var(--font-mono)', color: 'var(--primary)', fontWeight: 600 }}>
              {opt}
            </div>
          ))}
        </div>
      )}

      <div style={{ 
        padding: '24px', 
        background: 'var(--code-bg)', 
        border: '1px solid var(--border)', 
        borderRadius: 'var(--radius-lg)',
        fontFamily: 'var(--font-mono)',
        fontSize: 16,
        lineHeight: 2,
        color: 'var(--text-primary)',
        whiteSpace: 'pre-wrap'
      }}>
        {parts.map((part, index) => (
          <span key={index}>
            {part}
            {index < answers.length && (
              <input
                type="text"
                value={inputs[index]}
                onChange={(e) => handleInputChange(index, e.target.value)}
                disabled={isSuccess}
                style={{
                  display: 'inline-block',
                  width: Math.max(60, answers[index].length * 14),
                  background: isSuccess ? 'rgba(16, 185, 129, 0.2)' : 'var(--bg-elevated)',
                  border: `1px solid ${isSuccess ? 'var(--success)' : 'var(--primary)'}`,
                  borderRadius: 6,
                  color: isSuccess ? 'var(--success)' : 'var(--accent)',
                  padding: '2px 8px',
                  margin: '0 8px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 16,
                  textAlign: 'center',
                  outline: 'none',
                  transition: 'all 0.2s'
                }}
              />
            )}
          </span>
        ))}
      </div>

      {!isSuccess ? (
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <Button onClick={checkAnswers}>Check Answer</Button>
        </div>
      ) : (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ padding: '16px 20px', background: 'rgba(16, 185, 129, 0.1)', borderRadius: 'var(--radius-md)', border: '1px solid rgba(16, 185, 129, 0.3)', fontSize: 14, color: 'var(--success)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 10 }}>
          <Sparkles size={18} /> Correct! Excellent work.
        </motion.div>
      )}
    </div>
  )
}
