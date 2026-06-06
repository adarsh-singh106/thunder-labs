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
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-2 font-semibold transition-all duration-200 cursor-pointer',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        // Variants
        variant === 'primary' &&
          'bg-primary text-white hover:bg-primary-hover shadow-[0_0_20px_var(--primary-glow)] hover:shadow-[0_0_30px_var(--primary-glow)]',
        variant === 'ghost' &&
          'bg-transparent border border-border text-text-secondary hover:bg-elevated hover:text-text-primary hover:border-border-bright',
        variant === 'success' &&
          'bg-success text-white hover:opacity-90',
        variant === 'danger' &&
          'bg-error text-white hover:opacity-90',
        // Sizes
        size === 'sm' && 'text-sm px-3 py-1.5 rounded-[var(--radius-sm)]',
        size === 'md' && 'text-sm px-5 py-2.5 rounded-[var(--radius-md)]',
        size === 'lg' && 'text-base px-7 py-3 rounded-[var(--radius-md)]',
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}
