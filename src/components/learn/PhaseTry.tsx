import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import type { Phase, Challenge } from '../../data/types'
import { useSound } from '../../hooks/useSound'
import AIExplanation from './AIExplanation'
import Button from '../ui/Button'

import CodeChallenge from './challenges/CodeChallenge'
import FillBlanksChallenge from './challenges/FillBlanksChallenge'
import FindBugChallenge from './challenges/FindBugChallenge'
import DragDropChallenge from './challenges/DragDropChallenge'

interface PhaseTryProps {
  phase: Phase
  onNext: () => void
}

export default function PhaseTry({ phase, onNext }: PhaseTryProps) {
  // Map legacy fields to a single challenge if no challenges array exists
  const challenges: Challenge[] = useMemo(() => {
    if (phase.challenges && phase.challenges.length > 0) {
      return phase.challenges
    }
    return [
      {
        id: 'legacy-code',
        type: 'code',
        instruction: 'Write the code to achieve the expected output.',
        codeTask: {
          starterCode: phase.starterCode || '// Write your code here\\n',
          expectedOutput: phase.expectedOutput || '',
        }
      }
    ]
  }, [phase])

  const [currentIdx, setCurrentIdx] = useState(0)
  const [showHint, setShowHint] = useState(false)
  const [isSkipping, setIsSkipping] = useState(false)
  const { playSound } = useSound()
  
  const currentChallenge = challenges[currentIdx]
  const isComplete = currentIdx >= challenges.length

  const handleTaskSuccess = () => {
    setShowHint(false)
    setIsSkipping(false)

    if (currentIdx < challenges.length - 1) {
      setCurrentIdx((i) => i + 1)
    } else {
      // All tasks complete!
      setCurrentIdx(challenges.length)
      playSound('success')
    }
  }

  if (isComplete) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} style={{ padding: 40, textAlign: 'center', background: 'var(--bg-elevated)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--success)' }}>
        <CheckCircle2 size={48} color="var(--success)" style={{ margin: '0 auto 20px' }} />
        <h2 style={{ fontSize: 24, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 12 }}>Challenge Complete!</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 32 }}>You successfully completed all interactive tasks for this topic.</p>
        <Button onClick={onNext} size="lg">Proceed to the next phase →</Button>
      </motion.div>
    )
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Progress Timeline Header */}
      {challenges.length > 1 && (
        <div style={{ paddingBottom: 24, borderBottom: '1px solid var(--border)' }}>
          <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 16 }}>
            Task {Math.min(currentIdx + 1, challenges.length)} of {challenges.length}
          </div>
          
          {/* Timeline Bar & Dots */}
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            {/* Background Line */}
            <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: 2, background: 'var(--border)', transform: 'translateY(-50%)', zIndex: 0 }} />
            
            {/* Active Fill Line */}
            <div style={{ position: 'absolute', top: '50%', left: 0, height: 2, background: 'var(--primary)', transform: 'translateY(-50%)', zIndex: 0, width: `${(Math.min(currentIdx, challenges.length - 1) / (challenges.length - 1)) * 100}%`, transition: 'width 0.4s ease' }} />

            {/* Dots */}
            {challenges.map((_, i) => {
              const isPast = i < currentIdx
              const isActive = i === currentIdx
              return (
                <div key={i} style={{
                  position: 'relative',
                  zIndex: 1,
                  width: 24,
                  height: 24,
                  borderRadius: '50%',
                  background: isPast ? 'var(--success)' : isActive ? 'var(--primary)' : 'var(--bg-surface)',
                  border: `2px solid ${isPast ? 'var(--success)' : isActive ? 'var(--primary)' : 'var(--border)'}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.3s ease',
                  boxShadow: isActive ? '0 0 10px rgba(99, 102, 241, 0.4)' : 'none'
                }}>
                  {isPast && <CheckCircle2 size={12} color="#fff" />}
                  {isActive && <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#fff' }} />}
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Instruction */}
      <motion.div
        key={`instr-${currentChallenge.id}`}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ fontSize: 18, color: 'var(--text-primary)', fontWeight: 600, lineHeight: 1.5 }}
      >
        {currentChallenge.instruction}
      </motion.div>

      {/* Challenge Renderer */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentChallenge.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          {currentChallenge.type === 'code' && currentChallenge.codeTask && (
            <CodeChallenge
              starterCode={currentChallenge.codeTask.starterCode}
              expectedOutput={currentChallenge.codeTask.expectedOutput}
              testCode={currentChallenge.codeTask.testCode}
              onSuccess={handleTaskSuccess}
            />
          )}
          {currentChallenge.type === 'fill-blanks' && currentChallenge.blankTask && (
            <FillBlanksChallenge
              template={currentChallenge.blankTask.template}
              answers={currentChallenge.blankTask.answers}
              options={currentChallenge.blankTask.options}
              onSuccess={handleTaskSuccess}
            />
          )}
          {currentChallenge.type === 'find-bug' && currentChallenge.bugTask && (
            <FindBugChallenge
              code={currentChallenge.bugTask.code}
              errorLine={currentChallenge.bugTask.errorLine}
              fix={currentChallenge.bugTask.fix}
              onSuccess={handleTaskSuccess}
            />
          )}
          {currentChallenge.type === 'drag-drop' && currentChallenge.dragTask && (
            <DragDropChallenge
              items={currentChallenge.dragTask.items}
              correctOrder={currentChallenge.dragTask.correctOrder}
              onSuccess={handleTaskSuccess}
            />
          )}
        </motion.div>
      </AnimatePresence>

      {/* Hint / Explanation Block */}
      {isSkipping && (
        <div style={{ marginTop: 24 }}>
          <AIExplanation explanation={currentChallenge.explanation || "No detailed explanation provided for this task, but you can safely proceed!"} loading={false} error={null} />
        </div>
      )}
      {showHint && !isSkipping && (
        <div style={{ marginTop: 24, padding: 16, background: 'rgba(99, 102, 241, 0.1)', color: 'var(--primary)', borderRadius: 'var(--radius-md)', border: '1px solid rgba(99, 102, 241, 0.2)', fontSize: 14 }}>
          💡 <strong>Hint:</strong> {currentChallenge.hint || "Try thinking about the core concept. If you're really stuck, you can skip to see the explanation."}
        </div>
      )}

      {/* Action Buttons for Stuck Users */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12, marginTop: 32 }}>
        {isSkipping ? (
           <Button onClick={() => {
              handleTaskSuccess()
           }}>Proceed to Next Question</Button>
        ) : (
          <>
            {!showHint ? (
              <button
                onClick={() => setShowHint(true)}
                style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', fontSize: 13, cursor: 'pointer', textDecoration: 'underline' }}
              >
                I'm stuck, give me a hint
              </button>
            ) : (
              <button
                onClick={() => setIsSkipping(true)}
                style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', fontSize: 13, cursor: 'pointer', textDecoration: 'underline' }}
              >
                Skip this question
              </button>
            )}
          </>
        )}
      </div>
    </div>
  )
}
