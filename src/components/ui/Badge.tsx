import React from 'react'

interface BadgeProps {
  variant?: 'default' | 'success' | 'warning' | 'error' | 'coming-soon'
  children: React.ReactNode
  className?: string
  style?: React.CSSProperties
}

const variantStyles: Record<string, React.CSSProperties> = {
  default: {
    background: 'var(--accent-soft)',
    color: 'var(--accent)',
    border: '1px solid transparent',
  },
  success: {
    background: 'var(--success-soft)',
    color: 'var(--success)',
    border: '1px solid transparent',
  },
  warning: {
    background: 'rgba(245, 158, 11, 0.1)',
    color: 'var(--warning)',
    border: '1px solid transparent',
  },
  error: {
    background: 'var(--error-soft)',
    color: 'var(--error)',
    border: '1px solid transparent',
  },
  'coming-soon': {
    background: 'var(--bg-elevated)',
    color: 'var(--text-muted)',
    border: '1px solid var(--border)',
  },
}

export default function Badge({
  variant = 'default',
  children,
  className,
  style,
}: BadgeProps) {
  return (
    <span
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 4,
        padding: '3px 10px',
        borderRadius: 'var(--radius-sm)',
        fontSize: 12,
        fontFamily: 'var(--font-mono)',
        fontWeight: 600,
        letterSpacing: '0.02em',
        ...variantStyles[variant],
        ...style,
      }}
    >
      {children}
    </span>
  )
}
