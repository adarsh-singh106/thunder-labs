import { motion } from 'framer-motion'
import { lazy, Suspense } from 'react'
import type { Phase } from '../../data/types'
import Button from '../ui/Button'

// Lazy load animation components
const animations: Record<string, React.LazyExoticComponent<React.ComponentType>> = {
  MemoryModelAnim: lazy(() => import('../animations/MemoryModelAnim')),
  HoistingAnim: lazy(() => import('../animations/HoistingAnim')),
  CoercionAnim: lazy(() => import('../animations/CoercionAnim')),
  BinaryFloatAnim: lazy(() => import('../animations/BinaryFloatAnim')),
  ScopeAnim: lazy(() => import('../animations/ScopeAnim')),
}

interface PhaseExplainProps {
  phase: Phase
  onNext: () => void
}

export default function PhaseExplain({ phase, onNext }: PhaseExplainProps) {
  const AnimComponent = phase.animationKey ? animations[phase.animationKey] : null

  // Simple markdown-like rendering
  const renderContent = (content: string) => {
    const lines = content.split('\n')
    return lines.map((line, i) => {
      // Code blocks
      if (line.startsWith('```')) return null
      
      // Bold
      let processed: React.ReactNode = line
      
      // Inline code
      if (line.includes('`')) {
        const parts = line.split(/(`[^`]+`)/)
        processed = parts.map((part, j) => {
          if (part.startsWith('`') && part.endsWith('`')) {
            return (
              <code
                key={j}
                style={{
                  background: 'var(--code-bg)',
                  border: '1px solid var(--code-border)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '2px 6px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.9em',
                  color: 'var(--accent)',
                }}
              >
                {part.slice(1, -1)}
              </code>
            )
          }
          // Handle bold within parts
          if (part.includes('**')) {
            const boldParts = part.split(/(\*\*[^*]+\*\*)/)
            return boldParts.map((bp, k) => {
              if (bp.startsWith('**') && bp.endsWith('**')) {
                return <strong key={k} style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{bp.slice(2, -2)}</strong>
              }
              return bp
            })
          }
          return part
        })
      } else if (line.includes('**')) {
        const boldParts = line.split(/(\*\*[^*]+\*\*)/)
        processed = boldParts.map((bp, k) => {
          if (bp.startsWith('**') && bp.endsWith('**')) {
            return <strong key={k} style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{bp.slice(2, -2)}</strong>
          }
          return bp
        })
      }
      
      if (line.trim() === '') return <br key={i} />
      
      return (
        <p
          key={i}
          style={{
            marginBottom: 12,
            color: 'var(--text-secondary)',
            lineHeight: 1.8,
            fontSize: 15,
          }}
        >
          {processed}
        </p>
      )
    })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Content */}
      {phase.content && (
        <div style={{ marginBottom: 32 }}>{renderContent(phase.content)}</div>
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
