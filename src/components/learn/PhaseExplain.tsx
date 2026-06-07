import React, { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import ReactMarkdown from 'react-markdown'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism'
import { AlertTriangle, Info, Lightbulb, Zap } from 'lucide-react'
import type { Phase } from '../../data/types'
import Button from '../ui/Button'
import CodeChallenge from './challenges/CodeChallenge'

// Lazy load animation components
const animations: Record<string, React.LazyExoticComponent<React.ComponentType>> = {
  MemoryModelAnim: lazy(() => import('../animations/MemoryModelAnim')),
  HoistingAnim: lazy(() => import('../animations/HoistingAnim')),
  CoercionAnim: lazy(() => import('../animations/CoercionAnim')),
  BinaryFloatAnim: lazy(() => import('../animations/BinaryFloatAnim')),
  ScopeAnim: lazy(() => import('../animations/ScopeAnim')),
  EventLoopSandbox: lazy(() => import('../animations/EventLoopSandbox')),
  FormValidationAnim: lazy(() => import('../animations/FormValidationAnim')),
}

interface PhaseExplainProps {
  phase: Phase
  onNext: () => void
}

export default function PhaseExplain({ phase, onNext }: PhaseExplainProps) {
  // Legacy fallback for top-level animationKey
  const LegacyAnimComponent = phase.animationKey ? animations[phase.animationKey] : null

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
              blockquote: ({ node, children, ...props }) => {
                const text = String(children)
                let type = 'quote'
                let color = 'var(--accent)'
                let bg = 'var(--accent-soft)'
                let Icon = Info

                if (text.includes('[!NOTE]') || text.includes('[!INFO]')) { type = 'note'; color = '#3b82f6'; bg = 'rgba(59, 130, 246, 0.1)'; Icon = Info }
                else if (text.includes('[!WARNING]')) { type = 'warning'; color = '#f59e0b'; bg = 'rgba(245, 158, 11, 0.1)'; Icon = AlertTriangle }
                else if (text.includes('[!IMPORTANT]')) { type = 'important'; color = '#8b5cf6'; bg = 'rgba(139, 92, 246, 0.1)'; Icon = Zap }
                else if (text.includes('[!TIP]')) { type = 'tip'; color = '#10b981'; bg = 'rgba(16, 185, 129, 0.1)'; Icon = Lightbulb }

                if (type !== 'quote') {
                  const content = React.Children.map(children, child => {
                    if (typeof child === 'string') return child.replace(/\[!(NOTE|INFO|WARNING|IMPORTANT|TIP)\]/g, '')
                    if (React.isValidElement(child) && (child.props as any).children) {
                      return React.cloneElement(child as React.ReactElement<any>, {
                        children: String((child.props as any).children).replace(/\[!(NOTE|INFO|WARNING|IMPORTANT|TIP)\]/g, '')
                      })
                    }
                    return child
                  })
                  
                  return (
                    <div style={{ display: 'flex', gap: 16, background: bg, borderLeft: `4px solid ${color}`, padding: '20px 24px', borderRadius: '0 12px 12px 0', margin: '32px 0' }}>
                      <Icon color={color} size={24} style={{ flexShrink: 0, marginTop: 4 }} />
                      <div style={{ color: 'var(--text-primary)', fontSize: 17 }}>{content}</div>
                    </div>
                  )
                }

                return (
                  <blockquote style={{ borderLeft: '4px solid var(--accent)', fontStyle: 'italic', background: 'var(--accent-soft)', padding: '20px 24px', borderRadius: '0 12px 12px 0', margin: '32px 0', color: 'var(--text-primary)' }} {...props}>
                    {children}
                  </blockquote>
                )
              },
              code: ({ node, ...props }) => {
                const match = /inline/.exec(props.className || '')
                const language = match ? '' : (props.className?.replace('language-', '') || '')
                
                // --- INLINE ANIMATION INTERCEPTION ---
                if (language === 'animation') {
                  const animKey = String(props.children).trim()
                  const Anim = animations[animKey]
                  if (Anim) {
                    return (
                      <div style={{ margin: '40px 0', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', overflow: 'hidden', background: 'var(--bg-surface)' }}>
                        <Suspense fallback={<div className="animate-shimmer" style={{ height: 400 }} />}>
                          <Anim />
                        </Suspense>
                      </div>
                    )
                  }
                  return <div style={{ color: 'var(--error)' }}>Animation {animKey} not found.</div>
                }

                // --- INLINE LAB INTERCEPTION ---
                if (language === 'lab') {
                  return (
                    <div style={{ margin: '40px 0' }}>
                      <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
                        <Zap size={14} /> Interactive Lab
                      </div>
                      <CodeChallenge starterCode={String(props.children).trim()} isSandbox={true} />
                    </div>
                  )
                }

                // --- INLINE MERMAID INTERCEPTION ---
                if (language === 'mermaid') {
                  const MermaidComponent = lazy(() => import('./MermaidRenderer'))
                  return (
                    <div style={{ margin: '40px 0', padding: 24, borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', background: 'var(--bg-elevated)', display: 'flex', justifyContent: 'center' }}>
                      <Suspense fallback={<div className="animate-shimmer" style={{ height: 200, width: '100%' }} />}>
                        <MermaidComponent chart={String(props.children).trim()} />
                      </Suspense>
                    </div>
                  )
                }
                
                return !match && String(props.children).includes('\\n') ? (
                  <div style={{ margin: '32px 0', borderRadius: 'var(--radius-lg)', overflow: 'hidden', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}>
                    <div style={{ background: '#1e1e1e', padding: '10px 16px', display: 'flex', gap: 6, borderBottom: '1px solid #333' }}>
                      <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#ff5f56' }} />
                      <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#ffbd2e' }} />
                      <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#27c93f' }} />
                    </div>
                    <SyntaxHighlighter
                      language={language || 'javascript'}
                      style={vscDarkPlus as any}
                      customStyle={{ margin: 0, padding: '20px 24px', background: '#1e1e1e', fontSize: 15, fontFamily: 'var(--font-mono)' }}
                      PreTag="div"
                    >
                      {String(props.children).replace(/\\n$/, '')}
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

      {/* Legacy Top-Level Animation (if any) */}
      {LegacyAnimComponent && (
        <div style={{ marginBottom: 32, borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', overflow: 'hidden', background: 'var(--bg-surface)' }}>
          <Suspense fallback={<div className="animate-shimmer" style={{ height: 400 }} />}>
            <LegacyAnimComponent />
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
