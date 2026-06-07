import { useState } from 'react'
import { useSound } from '../../hooks/useSound'
import { motion } from 'framer-motion'
import { CheckCircle2, XCircle, PartyPopper } from 'lucide-react'
import type { Phase } from '../../data/types'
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
  const [currentIdx, setCurrentIdx] = useState(0)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null)
  const [showConfetti, setShowConfetti] = useState(false)
  const { markComplete, markMCQResult } = useProgressStore()
  const { playSound } = useSound()

  const mcqs = phase.mcqs || []
  const currentMcq = mcqs[currentIdx]

  if (!mcqs || mcqs.length === 0) return <div style={{ color: 'var(--text-muted)' }}>No prediction task available.</div>

  const handleSelect = (optionId: string) => {
    if (isCorrect) return // Already answered correctly

    const option = currentMcq.options.find((o) => o.id === optionId)
    if (!option) return

    setSelectedId(optionId)

    if (option.isCorrect) {
      setIsCorrect(true)
      setShowConfetti(true)
      markMCQResult(subtopicId, true)
      playSound('success')
      setTimeout(() => setShowConfetti(false), 3000)
    } else {
      setIsCorrect(false)
      markMCQResult(subtopicId, false)
      playSound('pop')
    }
  }

  const handleRetry = () => {
    setSelectedId(null)
    setIsCorrect(null)
  }

  const handleNextBtn = () => {
    if (currentIdx < mcqs.length - 1) {
      setCurrentIdx(currentIdx + 1)
      setSelectedId(null)
      setIsCorrect(null)
    } else {
      markComplete(subtopicId)
      onNext()
    }
  }

  return (
    <motion.div
      key={currentIdx}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Progress Timeline Header for MCQs */}
      {mcqs.length > 1 && (
        <div style={{ paddingBottom: 24, borderBottom: '1px solid var(--border)', marginBottom: 24 }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 16 }}>
            Question {Math.min(currentIdx + 1, mcqs.length)} of {mcqs.length}
          </div>
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: 2, background: 'var(--border)', transform: 'translateY(-50%)', zIndex: 0 }} />
            <div style={{ position: 'absolute', top: '50%', left: 0, height: 2, background: 'var(--primary)', transform: 'translateY(-50%)', zIndex: 0, width: `${(Math.min(currentIdx, mcqs.length - 1) / (mcqs.length - 1)) * 100}%`, transition: 'width 0.4s ease' }} />
            {mcqs.map((_, i) => {
              const isPast = i < currentIdx
              const isActive = i === currentIdx
              return (
                <div key={i} style={{
                  position: 'relative', zIndex: 1, width: 24, height: 24, borderRadius: '50%',
                  background: isPast ? 'var(--success)' : isActive ? 'var(--primary)' : 'var(--bg-surface)',
                  border: `2px solid ${isPast ? 'var(--success)' : isActive ? 'var(--primary)' : 'var(--border)'}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transition: 'all 0.3s ease', boxShadow: isActive ? '0 0 10px rgba(99, 102, 241, 0.4)' : 'none'
                }}>
                  {isPast && <CheckCircle2 size={12} color="#fff" />}
                  {isActive && <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#fff' }} />}
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Code snippet */}
      {currentMcq.codeSnippet && (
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
          {currentMcq.codeSnippet}
        </div>
      )}

      {/* Question */}
      <h3
        style={{
          fontSize: 18,
          fontWeight: 600,
          color: 'var(--text-primary)',
          marginBottom: 20,
        }}
      >
        {currentMcq.question}
      </h3>

      {/* Options */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 24 }}>
        {currentMcq.options.map((option: { id: string; isCorrect: boolean; label: string }) => {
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
              {currentMcq.explanation}
            </p>
          </div>
        </motion.div>
      )}

      {isCorrect === false && (
        <AIExplanation explanation={currentMcq.explanation} loading={false} error={null} />
      )}

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12, marginTop: 20 }}>
        {isCorrect === false && (
          <Button variant="ghost" onClick={handleRetry}>Try Again</Button>
        )}
        {isCorrect !== null && (
          <Button onClick={handleNextBtn}>
            {currentIdx < mcqs.length - 1 ? 'Next Question →' : 'Complete Topic →'}
          </Button>
        )}
      </div>
    </motion.div>
  )
}
