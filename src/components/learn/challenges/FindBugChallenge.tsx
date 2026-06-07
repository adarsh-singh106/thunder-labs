import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, X, Sparkles, Bug } from 'lucide-react'
import { useSound } from '../../../hooks/useSound'

interface FindBugChallengeProps {
  code: string
  errorLine: number
  fix?: string
  onSuccess: () => void
}

export default function FindBugChallenge({ code, errorLine, fix, onSuccess }: FindBugChallengeProps) {
  const lines = code.split('\n')
  const [clickedLine, setClickedLine] = useState<number | null>(null)
  const [isSuccess, setIsSuccess] = useState(false)
  const { playSound } = useSound()

  const handleLineClick = (index: number) => {
    if (isSuccess) return
    const lineNum = index + 1
    setClickedLine(lineNum)
    
    if (lineNum === errorLine) {
      playSound('success')
      setIsSuccess(true)
      setTimeout(onSuccess, 2000)
    } else {
      playSound('pop')
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ padding: '16px', background: 'rgba(244, 63, 94, 0.1)', border: '1px solid rgba(244, 63, 94, 0.3)', borderRadius: 'var(--radius-md)', color: 'var(--error)', display: 'flex', alignItems: 'center', gap: 12, fontWeight: 600 }}>
        <Bug size={20} />
        There is a bug hiding in this code! Click the line that causes the error.
      </div>
      
      <div style={{ 
        background: 'var(--code-bg)', 
        border: '1px solid var(--border)', 
        borderRadius: 'var(--radius-lg)',
        fontFamily: 'var(--font-mono)',
        fontSize: 14,
        overflow: 'hidden',
        boxShadow: '0 10px 40px rgba(0,0,0,0.15)'
      }}>
        {lines.map((line, i) => {
          const lineNum = i + 1
          const isErrorLine = lineNum === errorLine
          const isSelected = clickedLine === lineNum
          const isWrong = isSelected && !isErrorLine

          return (
            <div
              key={i}
              onClick={() => handleLineClick(i)}
              style={{
                display: 'flex',
                padding: '8px 16px',
                cursor: isSuccess ? 'default' : 'pointer',
                background: isSuccess && isErrorLine ? 'rgba(16, 185, 129, 0.15)' : isWrong ? 'rgba(244, 63, 94, 0.15)' : 'transparent',
                transition: 'background 0.2s',
              }}
              onMouseEnter={(e) => {
                if (!isSuccess) e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)'
              }}
              onMouseLeave={(e) => {
                if (!isSuccess || !isErrorLine) e.currentTarget.style.background = isWrong ? 'rgba(244, 63, 94, 0.15)' : 'transparent'
              }}
            >
              <div style={{ width: 30, color: '#666', userSelect: 'none' }}>{lineNum}</div>
              <div style={{ flex: 1, color: isSuccess && isErrorLine ? 'var(--success)' : isWrong ? 'var(--error)' : 'var(--text-primary)', whiteSpace: 'pre' }}>
                {isSuccess && isErrorLine && fix ? fix : line || ' '}
              </div>
              {isSuccess && isErrorLine && <Check size={16} color="var(--success)" />}
              {isWrong && <X size={16} color="var(--error)" />}
            </div>
          )
        })}
      </div>

      <AnimatePresence>
        {isSuccess && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ padding: '16px 20px', background: 'rgba(16, 185, 129, 0.1)', borderRadius: 'var(--radius-md)', border: '1px solid rgba(16, 185, 129, 0.3)', fontSize: 14, color: 'var(--success)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 10 }}>
            <Sparkles size={18} /> Bug squashed! {fix && "Code automatically fixed."}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
