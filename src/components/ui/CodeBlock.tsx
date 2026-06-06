interface CodeBlockProps {
  code: string
  language?: string
  className?: string
}

export default function CodeBlock({
  code,
  className,
}: CodeBlockProps) {
  return (
    <div
      className={className}
      style={{
        background: 'var(--code-bg)',
        border: '1px solid var(--code-border)',
        borderRadius: 'var(--radius-md)',
        padding: '16px 20px',
        fontFamily: 'var(--font-mono)',
        fontSize: '14px',
        lineHeight: 1.7,
        overflowX: 'auto',
        color: 'var(--text-primary)',
        whiteSpace: 'pre',
      }}
    >
      {code}
    </div>
  )
}
