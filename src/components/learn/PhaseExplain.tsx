import { motion } from 'framer-motion'
import { lazy, Suspense } from 'react'
import ReactMarkdown from 'react-markdown'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism'
import type { Phase } from '../../data/types'
import Button from '../ui/Button'

// Lazy load animation components
const animations: Record<string, React.LazyExoticComponent<React.ComponentType>> = {
  MemoryModelAnim: lazy(() => import('../animations/MemoryModelAnim')),
  HoistingAnim: lazy(() => import('../animations/HoistingAnim')),
  CoercionAnim: lazy(() => import('../animations/CoercionAnim')),
  BinaryFloatAnim: lazy(() => import('../animations/BinaryFloatAnim')),
  ScopeAnim: lazy(() => import('../animations/ScopeAnim')),
  EventLoopSandbox: lazy(() => import('../animations/EventLoopSandbox')),
}

interface PhaseExplainProps {
  phase: Phase
  onNext: () => void
}

export default function PhaseExplain({ phase, onNext }: PhaseExplainProps) {
  const AnimComponent = phase.animationKey ? animations[phase.animationKey] : null

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Content */}
      {phase.content && (
        <div style={{ marginBottom: 48, fontSize: 18, lineHeight: 1.9, color: 'var(--text-secondary)', letterSpacing: '-0.01em' }}>
          <ReactMarkdown
            components={{
              p: ({ node, ...props }) => (
                <p style={{ marginBottom: 24 }} {...props} />
              ),
              h1: ({ node, ...props }) => <h1 style={{ fontSize: 32, fontWeight: 800, color: 'var(--text-primary)', marginBottom: 24, marginTop: 40 }} {...props} />,
              h2: ({ node, ...props }) => (
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 40, marginBottom: 24 }}>
                  <div style={{ width: 8, height: 24, background: 'var(--primary)', borderRadius: 4 }} />
                  <h2 style={{ fontSize: 26, fontWeight: 700, color: 'var(--text-primary)', margin: 0 }} {...props} />
                </div>
              ),
              h3: ({ node, ...props }) => <h3 style={{ fontSize: 20, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 16, marginTop: 32 }} {...props} />,
              strong: ({ node, ...props }) => (
                <strong style={{ color: 'var(--text-primary)', fontWeight: 700 }} {...props} />
              ),
              blockquote: ({ node, ...props }) => (
                <blockquote style={{ borderLeft: '4px solid var(--accent)', fontStyle: 'italic', background: 'var(--accent-soft)', padding: '20px 24px', borderRadius: '0 12px 12px 0', margin: '32px 0', color: 'var(--text-primary)' }} {...props} />
              ),
              ul: ({ node, ...props }) => (
                <ul style={{ listStyleType: 'disc', paddingLeft: 24, marginBottom: 24 }} {...props} />
              ),
              li: ({ node, ...props }) => (
                <li style={{ marginBottom: 12 }} {...props} />
              ),
              code: ({ node, ...props }) => {
                const match = /inline/.exec(props.className || '')
                const language = match ? '' : (props.className?.replace('language-', '') || 'javascript')
                
                return !match && String(props.children).includes('\n') ? (
                  <div style={{ margin: '32px 0', borderRadius: 'var(--radius-lg)', overflow: 'hidden', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}>
                    <div style={{ background: '#1e1e1e', padding: '10px 16px', display: 'flex', gap: 6, borderBottom: '1px solid #333' }}>
                      <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#ff5f56' }} />
                      <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#ffbd2e' }} />
                      <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#27c93f' }} />
                    </div>
                    <SyntaxHighlighter
                      language={language}
                      style={vscDarkPlus}
                      customStyle={{ margin: 0, padding: '20px 24px', background: '#1e1e1e', fontSize: 15, fontFamily: 'var(--font-mono)' }}
                      PreTag="div"
                      {...props}
                    >
                      {String(props.children).replace(/\n$/, '')}
                    </SyntaxHighlighter>
                  </div>
                ) : (
                  <code
                    style={{
                      background: 'var(--primary-glow)',
                      color: 'var(--primary)',
                      padding: '4px 8px',
                      borderRadius: '4px',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.9em',
                      fontWeight: 700,
                      wordBreak: 'break-word',
                      boxShadow: '0 0 0 1px rgba(99, 102, 241, 0.2) inset',
                    }}
                    {...props}
                  />
                )
              },
            }}
          >
            {phase.content}
          </ReactMarkdown>
        </div>
      )}

      {/* Animation */}
      {AnimComponent && (
        <div
          style={{
            marginBottom: 32,
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border)',
            overflow: 'hidden',
            background: 'var(--bg-surface)',
          }}
        >
          <Suspense
            fallback={
              <div
                className="animate-shimmer"
                style={{
                  height: 400,
                  borderRadius: 'var(--radius-lg)',
                }}
              />
            }
          >
            <AnimComponent />
          </Suspense>
        </div>
      )}

      {/* CTA */}
      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <Button onClick={onNext}>
          Ready to try it? →
        </Button>
      </div>
    </motion.div>
  )
}
