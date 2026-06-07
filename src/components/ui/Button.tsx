import React from 'react'
import { cn } from '../../lib/utils'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost' | 'success' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  children: React.ReactNode
}

export default function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  style,
  ...props
}: ButtonProps) {
  const sizeStyles = {
    sm: { padding: '6px 12px', fontSize: '14px', borderRadius: 'var(--radius-sm)' },
    md: { padding: '10px 20px', fontSize: '14px', borderRadius: 'var(--radius-md)' },
    lg: { padding: '12px 28px', fontSize: '16px', borderRadius: 'var(--radius-md)' },
  }

  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-2 font-semibold transition-all duration-200 cursor-pointer',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        variant === 'primary' &&
          'bg-primary text-white hover:bg-primary-hover shadow-[0_0_20px_var(--primary-glow)] hover:shadow-[0_0_30px_var(--primary-glow)]',
        variant === 'ghost' &&
          'bg-transparent border border-border text-text-secondary hover:bg-elevated hover:text-text-primary hover:border-border-bright',
        variant === 'success' &&
          'bg-success text-white hover:opacity-90',
        variant === 'danger' &&
          'bg-error text-white hover:opacity-90',
        className
      )}
      style={{
        ...sizeStyles[size],
        ...style
      }}
      {...props}
    >
      {children}
    </button>
  )
}
