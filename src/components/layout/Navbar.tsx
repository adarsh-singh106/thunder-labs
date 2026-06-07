import { Link, useLocation } from 'react-router-dom'
import { Zap, Menu, X, Code2, Settings } from 'lucide-react'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ThemeToggle from '../ui/ThemeToggle'
import SettingsModal from './SettingsModal'

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const location = useLocation()

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/learn', label: 'Learn' },
  ]

  return (
    <>
      <div
        style={{
          position: 'sticky',
          top: 24,
          zIndex: 50,
          padding: '0 24px',
          margin: '24px 0 32px 0',
          display: 'flex',
          justifyContent: 'center',
          pointerEvents: 'none', // allow clicks to pass through the wrapper
        }}
      >
        <header
          style={{
            height: 64,
            width: '100%',
            maxWidth: 1000,
            background: 'var(--bg-elevated)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            borderRadius: 32,
            border: '1px solid var(--border-bright)',
            boxShadow: '0 10px 40px rgba(0, 0, 0, 0.15), 0 0 20px rgba(99, 102, 241, 0.08)',
            pointerEvents: 'auto', // re-enable clicks on the header itself
            position: 'relative',
          }}
        >
          <div
            style={{
              height: '100%',
              padding: '0 24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            {/* Logo */}
            <Link
              to="/"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                textDecoration: 'none',
              }}
            >
              <div
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 12,
                  background: 'linear-gradient(135deg, var(--primary), var(--accent))',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 0 15px var(--primary-glow)',
                }}
              >
                <Zap size={18} color="white" fill="white" />
              </div>
              <span
                style={{
                  fontSize: 19,
                  fontWeight: 800,
                  color: 'var(--text-primary)',
                  letterSpacing: '-0.02em',
                }}
              >
                Thunder<span style={{ color: 'var(--accent)' }}>Labs</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
              }}
              className="hidden md:flex"
            >
              {navLinks.map((link) => {
                const isActive = location.pathname === link.to
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    style={{
                      padding: '8px 18px',
                      borderRadius: 20,
                      color: isActive ? 'var(--primary)' : 'var(--text-secondary)',
                      fontWeight: isActive ? 600 : 500,
                      textDecoration: 'none',
                      background: isActive ? 'var(--primary-glow)' : 'transparent',
                      transition: 'all 0.2s',
                    }}
                  >
                    {link.label}
                  </Link>
                )
              })}
              
              <div style={{ width: 1, height: 24, background: 'var(--border)', margin: '0 8px' }} />
              
              <button
                onClick={() => setSettingsOpen(true)}
                style={{
                  padding: 8,
                  color: 'var(--text-secondary)',
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
                onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
                title="Settings & API Key"
              >
                <Settings size={20} />
              </button>
              
              <ThemeToggle />
              
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  padding: 8,
                  color: 'var(--text-secondary)',
                  display: 'flex',
                  alignItems: 'center',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
                onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
              >
                <Code2 size={20} />
              </a>
            </nav>

            {/* Mobile menu toggle */}
            <button
              className="md:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--text-primary)',
                padding: 8,
                cursor: 'pointer',
              }}
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Nav Dropdown */}
          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                style={{
                  position: 'absolute',
                  top: 'calc(100% + 12px)',
                  left: 0,
                  right: 0,
                  background: 'var(--bg-surface)',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid var(--border-bright)',
                  borderRadius: 24,
                  overflow: 'hidden',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
                }}
                className="md:hidden"
              >
                <nav style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {navLinks.map((link) => (
                    <Link
                      key={link.to}
                      to={link.to}
                      onClick={() => setMobileOpen(false)}
                      style={{
                        padding: '12px 20px',
                        borderRadius: 16,
                        background:
                          location.pathname === link.to
                            ? 'var(--primary-glow)'
                            : 'transparent',
                        color:
                          location.pathname === link.to
                            ? 'var(--primary)'
                            : 'var(--text-primary)',
                        textDecoration: 'none',
                        fontWeight: 600,
                      }}
                    >
                      {link.label}
                    </Link>
                  ))}
                  
                  <div style={{ height: 1, background: 'var(--border)', margin: '4px 0' }} />

                  <button
                    onClick={() => {
                      setMobileOpen(false)
                      setSettingsOpen(true)
                    }}
                    style={{
                      padding: '12px 20px',
                      borderRadius: 16,
                      background: 'transparent',
                      color: 'var(--text-primary)',
                      textAlign: 'left',
                      border: 'none',
                      fontWeight: 600,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 12,
                      cursor: 'pointer',
                    }}
                  >
                    <Settings size={20} /> Settings
                  </button>
                  
                  <div style={{ padding: '12px 20px', display: 'flex', alignItems: 'center', gap: 12 }}>
                    <ThemeToggle />
                    <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>Theme</span>
                  </div>
                </nav>
              </motion.div>
            )}
          </AnimatePresence>
        </header>
      </div>

      <SettingsModal isOpen={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </>
  )
}
