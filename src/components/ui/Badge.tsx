import { cn } from '../../lib/utils'

interface BadgeProps {
  variant?: 'default' | 'success' | 'warning' | 'error' | 'coming-soon'
  children: React.ReactNode
  className?: string
}

export default function Badge({
  variant = 'default',
  children,
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 px-2 py-0.5 rounded-[var(--radius-sm)] text-xs font-mono font-medium',
        variant === 'default' && 'bg-accent-soft text-accent',
        variant === 'success' && 'bg-success-soft text-success',
        variant === 'warning' &&
          'bg-[rgba(245,158,11,0.1)] text-warning',
        variant === 'error' && 'bg-error-soft text-error',
        variant === 'coming-soon' &&
          'bg-elevated text-text-muted border border-border',
        className
      )}
    >
      {children}
    </span>
  )
}
