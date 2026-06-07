import { useState, lazy, Suspense } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, Terminal, Check, X, RotateCcw, Sparkles } from 'lucide-react'
import { runUserCode } from '../../../lib/runCode'
import { useSound } from '../../../hooks/useSound'

const MonacoEditor = lazy(() => import('@monaco-editor/react'))

interface CodeChallengeProps {
  starterCode: string
  expectedOutput?: string
  testCode?: string
  isSandbox?: boolean
  onSuccess?: () => void
}

export default function CodeChallenge({ starterCode, expectedOutput, testCode, isSandbox, onSuccess }: CodeChallengeProps) {
  const [code, setCode] = useState(starterCode || '// Write your code here\\n')
  const [output, setOutput] = useState<string[]>([])
  const [error, setError] = useState<string | null>(null)
  const [hasRun, setHasRun] = useState(false)
  const [isRunning, setIsRunning] = useState(false)
  const [matched, setMatched] = useState<boolean | null>(null)
  const { playSound } = useSound()

  const handleRun = () => {
    setIsRunning(true)
    playSound('pop')
    
    setTimeout(() => {
      // If we have testCode, append it to verify the state
      const codeToRun = testCode ? `${code}\n\n// --- TEST CODE ---\n${testCode}` : code
      const result = runUserCode(codeToRun)
      
      // Filter out any logs generated strictly by testCode if we want, but for now we just capture all.
      setOutput(result.output)
      
      if (result.error) {
        // Did the error come from our test code? (Convention: TEST_FAIL: message)
        if (result.error.includes('TEST_FAIL:')) {
          setError(result.error.replace('TEST_FAIL:', '').trim())
          setMatched(false)
        } else {
          setError(result.error)
          setMatched(false)
        }
        setHasRun(true)
        setIsRunning(false)
        playSound('pop')
        return
      }

      setError(null)
      setHasRun(true)
      setIsRunning(false)

      if (!isSandbox) {
        let isSuccess = true
        
        // If there is an expected literal console output, check it
        if (expectedOutput) {
          const outputStr = result.output.join('\n').trim()
          const expected = expectedOutput.trim()
          isSuccess = outputStr === expected
        }

        setMatched(isSuccess)
        if (isSuccess) {
          playSound('success')
          if (onSuccess) setTimeout(onSuccess, 1500)
        } else {
          playSound('pop')
        }
      }
    }, 200)
  }

  const handleReset = () => {
    playSound('pop')
    setCode(starterCode || '// Write your code here\\n')
    setOutput([])
    setError(null)
    setHasRun(false)
    setMatched(null)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Editor */}
      <div style={{ borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', overflow: 'hidden', boxShadow: '0 10px 40px rgba(0,0,0,0.15)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 16px', background: '#1e1e1e', borderBottom: '1px solid #333' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ display: 'flex', gap: 6 }}>
              <span style={{ width: 12, height: 12, borderRadius: '50%', background: '#ff5f56' }} />
              <span style={{ width: 12, height: 12, borderRadius: '50%', background: '#ffbd2e' }} />
              <span style={{ width: 12, height: 12, borderRadius: '50%', background: '#27c93f' }} />
            </div>
            <span style={{ fontSize: 12, fontFamily: 'var(--font-mono)', color: '#888', marginLeft: 8 }}>script.js</span>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={handleReset} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 12px', background: 'transparent', border: '1px solid #444', borderRadius: 6, color: '#aaa', fontSize: 12, fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s' }}>
              <RotateCcw size={12} /> Reset
            </button>
            <button onClick={handleRun} disabled={isRunning} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 16px', background: isRunning ? '#333' : 'var(--success)', border: 'none', borderRadius: 6, color: '#fff', fontSize: 13, fontWeight: 700, cursor: isRunning ? 'not-allowed' : 'pointer', boxShadow: isRunning ? 'none' : '0 0 15px rgba(16, 185, 129, 0.3)', transition: 'all 0.2s' }}>
              <Play size={14} /> {isRunning ? 'Running...' : 'Run Code'}
            </button>
          </div>
        </div>

        <Suspense fallback={<div className="animate-shimmer" style={{ height: 300 }} />}>
          <MonacoEditor
            height={300}
            defaultLanguage="javascript"
            value={code}
            onChange={(v) => setCode(v || '')}
            theme="vs-dark"
            options={{ minimap: { enabled: false }, fontSize: 14, fontFamily: 'JetBrains Mono, monospace', lineNumbers: 'on', scrollBeyondLastLine: false, padding: { top: 16 }, tabSize: 2, wordWrap: 'on' }}
          />
        </Suspense>
      </div>

      {/* Output panel */}
      <div style={{ borderRadius: 'var(--radius-lg)', border: `1px solid ${error ? 'var(--error)' : matched === true ? 'var(--success)' : 'var(--border)'}`, overflow: 'hidden', transition: 'border-color 0.3s', boxShadow: matched === true ? '0 0 20px rgba(16, 185, 129, 0.1)' : error ? '0 0 20px rgba(244, 63, 94, 0.1)' : 'none' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 16px', background: '#1e1e1e', borderBottom: '1px solid #333' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Terminal size={14} style={{ color: '#888' }} />
            <span style={{ fontSize: 12, fontFamily: 'var(--font-mono)', color: '#888' }}>Console Output</span>
          </div>
          {hasRun && (
            <AnimatePresence>
              <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, fontWeight: 700, color: error ? 'var(--error)' : matched === true ? 'var(--success)' : '#888' }}>
                {error ? <><X size={14} /> {testCode ? 'Test Failed' : 'Error'}</> : matched === true ? <><Check size={14} /> Passed!</> : null}
              </motion.div>
            </AnimatePresence>
          )}
        </div>
        <div style={{ padding: '16px 20px', background: '#0d0d0d', fontFamily: 'var(--font-mono)', fontSize: 14, lineHeight: 1.8, minHeight: 80, color: '#e0e0e0', wordBreak: 'break-word', overflowWrap: 'anywhere', whiteSpace: 'pre-wrap' }}>
          {!hasRun && <span style={{ color: '#555', fontStyle: 'italic' }}>▸ Click "Run Code" to execute your JavaScript...</span>}
          {output.map((line, i) => <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }} style={{ color: '#e0e0e0' }}><span style={{ color: 'var(--success)', marginRight: 8 }}>▸</span>{line}</motion.div>)}
          {error && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ color: 'var(--error)', marginTop: output.length > 0 ? 8 : 0 }}>✗ {error}</motion.div>}
        </div>
      </div>

      {expectedOutput && matched === false && !error && (
        <AnimatePresence mode="wait">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ padding: '16px', background: 'var(--accent-soft)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', fontSize: 13, color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>
            💡 Expected output:<br />
            <pre style={{ color: 'var(--accent)', fontWeight: 700, marginTop: 8, whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>{expectedOutput}</pre>
          </motion.div>
        </AnimatePresence>
      )}
      
      {matched === true && (
        <AnimatePresence mode="wait">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} style={{ padding: '16px 20px', background: 'rgba(16, 185, 129, 0.1)', borderRadius: 'var(--radius-md)', border: '1px solid rgba(16, 185, 129, 0.3)', fontSize: 14, color: 'var(--success)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 10 }}>
            <Sparkles size={18} /> Perfect! You nailed it! 🎉
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  )
}
