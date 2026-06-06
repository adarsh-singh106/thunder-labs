import React from 'react'
import { cn } from '../../lib/utils'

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
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        'rounded-[var(--radius-lg)] border transition-all duration-300',
        variant === 'default' &&
          'bg-surface border-border hover:border-border-bright',
        variant === 'elevated' &&
          'bg-elevated border-border hover:border-border-bright',
        variant === 'glow' &&
          'bg-surface border-border hover:border-primary hover:shadow-[0_0_30px_var(--primary-glow)]',
        padding === 'sm' && 'p-4',
        padding === 'md' && 'p-6',
        padding === 'lg' && 'p-8',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
