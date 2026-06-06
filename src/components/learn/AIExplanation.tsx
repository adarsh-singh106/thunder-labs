import { motion } from 'framer-motion'
import { Copy, Check } from 'lucide-react'
import { useState } from 'react'

interface AIExplanationProps {
  explanation: string | null
  loading: boolean
  error: string | null
}

export default function AIExplanation({
  explanation,
  loading,
  error,
}: AIExplanationProps) {
  const [copied, setCopied] = useState(false)

  if (loading) {
    return (
      <motion.div
        initial={{ opacity: 0, height: 0 }}
        animate={{ opacity: 1, height: 'auto' }}
        style={{
          background: 'var(--bg-elevated)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-lg)',
          padding: 24,
          marginTop: 16,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div
            className="animate-shimmer"
            style={{ height: 16, borderRadius: 8, width: '90%' }}
          />
          <div
            className="animate-shimmer"
            style={{ height: 16, borderRadius: 8, width: '80%' }}
          />
          <div
            className="animate-shimmer"
            style={{ height: 16, borderRadius: 8, width: '70%' }}
          />
        </div>
        <p
          style={{
            fontSize: 12,
            color: 'var(--text-muted)',
            marginTop: 16,
            fontFamily: 'var(--font-mono)',
          }}
        >
          AI is thinking...
        </p>
      </motion.div>
    )
  }

  if (error) {
    return (
      <motion.div
        initial={{ opacity: 0, height: 0 }}
        animate={{ opacity: 1, height: 'auto' }}
        style={{
          background: 'var(--error-soft)',
          border: '1px solid var(--error)',
          borderRadius: 'var(--radius-lg)',
          padding: 20,
          marginTop: 16,
          color: 'var(--error)',
          fontSize: 14,
        }}
      >
        {error}
      </motion.div>
    )
  }

  if (!explanation) return null

  const lines = explanation.split('\n').filter((l) => l.trim())

  const handleCopy = () => {
    navigator.clipboard.writeText(explanation)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      style={{
        background: 'var(--bg-elevated)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-lg)',
        padding: 24,
        marginTop: 16,
        position: 'relative',
      }}
    >
      {/* Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 20,
        }}
      >
        <span
          style={{
            fontSize: 12,
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            color: 'var(--accent)',
            fontFamily: 'var(--font-mono)',
          }}
        >
          🤖 AI Explanation
        </span>
        <button
          onClick={handleCopy}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 4,
            padding: '4px 10px',
            background: 'var(--bg-surface)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-sm)',
            cursor: 'pointer',
            color: copied ? 'var(--success)' : 'var(--text-muted)',
            fontSize: 12,
            fontFamily: 'var(--font-mono)',
            transition: 'all 0.2s',
          }}
        >
          {copied ? <Check size={12} /> : <Copy size={12} />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>

      {/* Lines */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {lines.map((line, i) => (
          <p
            key={i}
            style={{
              fontSize: 14,
              lineHeight: 1.7,
              color:
                i === 0
                  ? 'var(--text-muted)' // Why their answer made sense
                  : i === 1
                  ? 'var(--text-primary)' // The JS rule
                  : 'var(--accent)', // Memory hook
              fontWeight: i === 1 ? 500 : 400,
              paddingLeft: 16,
              borderLeft:
                i === 1
                  ? '3px solid var(--primary)'
                  : i === 2
                  ? '3px solid var(--accent)'
                  : '3px solid var(--border)',
            }}
          >
            {line}
          </p>
        ))}
      </div>
    </motion.div>
  )
}
