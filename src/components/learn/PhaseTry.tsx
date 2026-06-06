import { useState, lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import { Play, Terminal } from 'lucide-react'
import type { Phase } from '../../data/types'
import { runUserCode } from '../../lib/runCode'
import Button from '../ui/Button'

// Lazy load Monaco
const MonacoEditor = lazy(() => import('@monaco-editor/react'))

interface PhaseTryProps {
  phase: Phase
  onNext: () => void
}

export default function PhaseTry({ phase, onNext }: PhaseTryProps) {
  const [code, setCode] = useState(phase.starterCode || '// Write your code here\n')
  const [output, setOutput] = useState<string[]>([])
  const [error, setError] = useState<string | null>(null)
  const [hasRun, setHasRun] = useState(false)

  const handleRun = () => {
    const result = runUserCode(code)
    setOutput(result.output)
    setError(result.error)
    setHasRun(true)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Editor */}
      <div
        style={{
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--border)',
          overflow: 'hidden',
          marginBottom: 16,
        }}
      >
        {/* Editor header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '10px 16px',
            background: 'var(--bg-elevated)',
            borderBottom: '1px solid var(--border)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div
              style={{
                display: 'flex',
                gap: 6,
              }}
            >
              <span style={{ width: 12, height: 12, borderRadius: '50%', background: 'var(--error)' }} />
              <span style={{ width: 12, height: 12, borderRadius: '50%', background: 'var(--warning)' }} />
              <span style={{ width: 12, height: 12, borderRadius: '50%', background: 'var(--success)' }} />
            </div>
            <span
              style={{
                fontSize: 12,
                fontFamily: 'var(--font-mono)',
                color: 'var(--text-muted)',
                marginLeft: 8,
              }}
            >
              script.js
            </span>
          </div>
          <Button size="sm" onClick={handleRun}>
            <Play size={14} />
            Run
          </Button>
        </div>

        {/* Monaco */}
        <Suspense
          fallback={
            <div
              className="animate-shimmer"
              style={{ height: 300 }}
            />
          }
        >
          <MonacoEditor
            height={300}
            defaultLanguage="javascript"
            value={code}
            onChange={(v) => setCode(v || '')}
            theme="vs-dark"
            options={{
              minimap: { enabled: false },
              fontSize: 14,
              fontFamily: 'JetBrains Mono, monospace',
              lineNumbers: 'on',
              scrollBeyondLastLine: false,
              padding: { top: 16 },
              renderLineHighlight: 'all',
              tabSize: 2,
              wordWrap: 'on',
              automaticLayout: true,
            }}
          />
        </Suspense>
      </div>

      {/* Output panel */}
      <div
        style={{
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--border)',
          overflow: 'hidden',
          marginBottom: 24,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '10px 16px',
            background: 'var(--bg-elevated)',
            borderBottom: '1px solid var(--border)',
          }}
        >
          <Terminal size={14} style={{ color: 'var(--text-muted)' }} />
          <span
            style={{
              fontSize: 12,
              fontFamily: 'var(--font-mono)',
              color: 'var(--text-muted)',
            }}
          >
            Output
          </span>
        </div>
        <div
          style={{
            padding: '16px',
            background: 'var(--code-bg)',
            fontFamily: 'var(--font-mono)',
            fontSize: 13,
            lineHeight: 1.8,
            minHeight: 80,
            color: 'var(--text-secondary)',
          }}
        >
          {!hasRun && (
            <span style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>
              Click "Run" to see output...
            </span>
          )}
          {output.map((line, i) => (
            <div key={i} style={{ color: 'var(--text-primary)' }}>
              {line}
            </div>
          ))}
          {error && (
            <div style={{ color: 'var(--error)', marginTop: output.length > 0 ? 8 : 0 }}>
              ✗ {error}
            </div>
          )}
        </div>
      </div>

      {/* Expected output hint */}
      {phase.expectedOutput && (
        <div
          style={{
            padding: '12px 16px',
            background: 'var(--accent-soft)',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border)',
            fontSize: 13,
            color: 'var(--text-secondary)',
            marginBottom: 24,
            fontFamily: 'var(--font-mono)',
          }}
        >
          💡 Expected output: <span style={{ color: 'var(--accent)' }}>{phase.expectedOutput}</span>
        </div>
      )}

      {/* CTA */}
      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <Button onClick={onNext}>
          I've tried it, move on →
        </Button>
      </div>
    </motion.div>
  )
}
