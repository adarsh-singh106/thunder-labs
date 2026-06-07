import React, { useState } from 'react'

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'elevated' | 'glow'
  padding?: 'sm' | 'md' | 'lg'
  children: React.ReactNode
}

export default function Card({
  variant = 'default',
  padding = 'md',
  className,
  children,
  style,
  ...props
}: CardProps) {
  const [hovered, setHovered] = useState(false)

  const paddingMap = {
    sm: '16px',
    md: '24px',
    lg: '32px',
  }

  const baseStyle: React.CSSProperties = {
    borderRadius: 'var(--radius-lg)',
    border: '1px solid var(--border)',
    padding: paddingMap[padding],
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  }

  const variantStyle: React.CSSProperties =
    variant === 'elevated'
      ? { background: 'var(--bg-elevated)' }
      : variant === 'glow'
      ? {
          background: 'var(--bg-surface)',
          borderColor: hovered ? 'var(--primary)' : 'var(--border)',
          boxShadow: hovered
            ? '0 0 30px var(--primary-glow), 0 8px 32px rgba(0,0,0,0.12)'
            : 'none',
        }
      : { background: 'var(--bg-surface)' }

  return (
    <div
      className={className}
      style={{
        ...baseStyle,
        ...variantStyle,
        ...style,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      {...props}
    >
      {children}
    </div>
  )
}
