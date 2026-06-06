import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Home } from 'lucide-react'
import Button from '../components/ui/Button'

export default function NotFound() {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--bg-base)',
        padding: 24,
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          textAlign: 'center',
          maxWidth: 400,
        }}
      >
        <div
          style={{
            fontSize: '120px',
            fontWeight: 800,
            lineHeight: 1,
            color: 'var(--border-bright)',
            marginBottom: 24,
            fontFamily: 'var(--font-mono)',
          }}
        >
          404
        </div>
        <h1
          style={{
            fontSize: 24,
            fontWeight: 700,
            color: 'var(--text-primary)',
            marginBottom: 12,
          }}
        >
          Page not found
        </h1>
        <p
          style={{
            color: 'var(--text-secondary)',
            marginBottom: 32,
            lineHeight: 1.6,
          }}
        >
          Looks like this JavaScript concept hasn't been written yet, or the URL
          is incorrect.
        </p>
        <Link to="/">
          <Button>
            <Home size={18} />
            Back to Home
          </Button>
        </Link>
      </motion.div>
    </div>
  )
}
