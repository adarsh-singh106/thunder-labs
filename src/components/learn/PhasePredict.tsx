import { useState } from 'react'
import { useSound } from '../../hooks/useSound'
import { motion } from 'framer-motion'
import { CheckCircle2, XCircle, PartyPopper } from 'lucide-react'
import type { Phase } from '../../data/types'
import { useGroq } from '../../hooks/useGroq'
import { useUserStore } from '../../store/useUserStore'
import { useProgressStore } from '../../store/useProgressStore'
import AIExplanation from './AIExplanation'
import Button from '../ui/Button'

interface PhasePredictProps {
  phase: Phase
  subtopicId: string
  onNext: () => void
}

export default function PhasePredict({
  phase,
  subtopicId,
  onNext,
}: PhasePredictProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null)
  const [showConfetti, setShowConfetti] = useState(false)
  const { explanation, loading, error, fetchExplanation, reset } = useGroq()
  const { knownLanguage } = useUserStore()
  const { markComplete, markMCQResult } = useProgressStore()
  const { playSound } = useSound()

  const mcq = phase.mcq
  if (!mcq) return null

  const handleSelect = (optionId: string) => {
    if (isCorrect) return // Already answered correctly

    const option = mcq.options.find((o) => o.id === optionId)
    if (!option) return

    setSelectedId(optionId)

    if (option.isCorrect) {
      setIsCorrect(true)
      setShowConfetti(true)
      markComplete(subtopicId)
      markMCQResult(subtopicId, true)
      playSound('success')
      setTimeout(() => setShowConfetti(false), 3000)
    } else {
      setIsCorrect(false)
      markMCQResult(subtopicId, false)
      playSound('pop')
      const correctOption = mcq.options.find((o) => o.isCorrect)
      fetchExplanation({
        concept: mcq.concept,
        codeSnippet: mcq.codeSnippet,
        correctAnswer: correctOption?.label || '',
        userAnswer: option.label,
        knownLanguage: knownLanguage || 'Python',
      })
    }
  }

  const handleRetry = () => {
    setSelectedId(null)
    setIsCorrect(null)
    reset()
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Code snippet */}
      <div
        style={{
          background: 'var(--code-bg)',
          border: '1px solid var(--code-border)',
          borderRadius: 'var(--radius-md)',
          padding: '20px 24px',
          fontFamily: 'var(--font-mono)',
          fontSize: 14,
          lineHeight: 1.7,
          color: 'var(--text-primary)',
          whiteSpace: 'pre',
          overflowX: 'auto',
          marginBottom: 24,
        }}
      >
        {mcq.codeSnippet}
      </div>

      {/* Question */}
      <h3
        style={{
          fontSize: 18,
          fontWeight: 600,
          color: 'var(--text-primary)',
          marginBottom: 20,
        }}
      >
        {mcq.question}
      </h3>

      {/* Options */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 24 }}>
        {mcq.options.map((option) => {
          let borderColor = 'var(--border)'
          let bgColor = 'var(--bg-surface)'
          let textColor = 'var(--text-primary)'

          if (selectedId === option.id) {
            if (option.isCorrect) {
              borderColor = 'var(--success)'
              bgColor = 'var(--success-soft)'
              textColor = 'var(--success)'
            } else {
              borderColor = 'var(--error)'
              bgColor = 'var(--error-soft)'
              textColor = 'var(--error)'
            }
          } else if (isCorrect !== null && option.isCorrect) {
            // Show correct answer after wrong selection
            borderColor = 'var(--success)'
            bgColor = 'var(--success-soft)'
          }

          return (
            <motion.button
              key={option.id}
              whileHover={isCorrect ? {} : { scale: 1.01 }}
              whileTap={isCorrect ? {} : { scale: 0.99 }}
              onClick={() => handleSelect(option.id)}
              disabled={isCorrect === true}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                padding: '14px 20px',
                background: bgColor,
                border: `1px solid ${borderColor}`,
                borderRadius: 'var(--radius-md)',
                cursor: isCorrect ? 'default' : 'pointer',
                textAlign: 'left',
                fontSize: 14,
                color: textColor,
                transition: 'all 0.2s ease',
                width: '100%',
              }}
            >
              {/* Option letter */}
              <span
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 'var(--radius-sm)',
                  background:
                    selectedId === option.id
                      ? option.isCorrect
                        ? 'var(--success)'
                        : 'var(--error)'
                      : 'var(--bg-elevated)',
                  color:
                    selectedId === option.id
                      ? 'white'
                      : 'var(--text-secondary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 12,
                  fontWeight: 600,
                  fontFamily: 'var(--font-mono)',
                  flexShrink: 0,
                }}
              >
                {option.id.toUpperCase()}
              </span>
              <span style={{ flex: 1, fontFamily: 'var(--font-mono)', wordBreak: 'break-word', overflowWrap: 'anywhere' }}>{option.label}</span>
              {selectedId === option.id && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 20 }}
                >
                  {option.isCorrect ? (
                    <CheckCircle2 size={20} style={{ color: 'var(--success)' }} />
                  ) : (
                    <XCircle size={20} style={{ color: 'var(--error)' }} />
                  )}
                </motion.span>
              )}
            </motion.button>
          )
        })}
      </div>

      {/* Correct answer celebration */}
      {isCorrect && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '16px 20px',
            background: 'var(--success-soft)',
            border: '1px solid var(--success)',
            borderRadius: 'var(--radius-md)',
            marginBottom: 16,
          }}
        >
          {showConfetti && (
            <motion.span
              initial={{ rotate: 0 }}
              animate={{ rotate: [0, -15, 15, -10, 0] }}
              transition={{ duration: 0.6 }}
            >
              <PartyPopper size={24} style={{ color: 'var(--success)' }} />
            </motion.span>
          )}
          <div>
            <p
              style={{
                fontWeight: 600,
                color: 'var(--success)',
                fontSize: 15,
              }}
            >
              Correct! 🎉
            </p>
            <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 4 }}>
              You nailed it. Moving on to the next subtopic.
            </p>
          </div>
        </motion.div>
      )}

      {/* Wrong answer — AI Explanation */}
      {isCorrect === false && (
        <AIExplanation
          explanation={explanation}
          loading={loading}
          error={error || null}
        />
      )}

      {/* Actions */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12, marginTop: 20 }}>
        {isCorrect === false && (
          <Button variant="ghost" onClick={handleRetry}>
            Try Again
          </Button>
        )}
        {isCorrect && (
          <Button onClick={onNext}>
            Next Subtopic →
          </Button>
        )}
      </div>
    </motion.div>
  )
}
