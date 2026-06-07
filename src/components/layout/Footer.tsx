import { Zap, Code2, MessageCircle } from 'lucide-react'

export default function Footer() {
  return (
    <footer
      style={{
        borderTop: '1px solid var(--border)',
        background: 'var(--bg-surface)',
        padding: '48px 24px 32px',
      }}
    >
      <div
        style={{
          maxWidth: 1280,
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 24,
        }}
      >
        {/* Logo + Tagline */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: 'var(--radius-sm)',
              background: 'linear-gradient(135deg, var(--primary), var(--accent))',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Zap size={16} color="white" fill="white" />
          </div>
          <span
            style={{
              fontSize: 18,
              fontWeight: 700,
              color: 'var(--text-primary)',
            }}
          >
            Thunder<span style={{ color: 'var(--accent)' }}>Labs</span>
          </span>
        </div>

        <p
          style={{
            color: 'var(--text-secondary)',
            fontSize: 14,
            textAlign: 'center',
            maxWidth: 400,
          }}
        >
          JavaScript, finally explained. Interactive learning for developers who
          already know how to think.
        </p>

        {/* Links */}
        <div style={{ display: 'flex', gap: 24 }}>
          <a
            href="https://github.com/adarsh-singh106/thunder-labs"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: 'var(--text-muted)',
              transition: 'color 0.2s',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              fontSize: 13,
              textDecoration: 'none',
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.color = 'var(--text-primary)')
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.color = 'var(--text-muted)')
            }
          >
            <Code2 size={16} />
            GitHub
          </a>
          <a
            href="https://x.com/adarsh_singh057"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: 'var(--text-muted)',
              transition: 'color 0.2s',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              fontSize: 13,
              textDecoration: 'none',
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.color = 'var(--text-primary)')
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.color = 'var(--text-muted)')
            }
          >
            <MessageCircle size={16} />
            Twitter/X
          </a>
        </div>

        {/* Bottom line */}
        <p
          style={{
            color: 'var(--text-muted)',
            fontSize: 12,
            fontFamily: 'var(--font-mono)',
          }}
        >
          Built for the Thunder Course Hackathon, June 2026
        </p>
      </div>
    </footer>
  )
}
