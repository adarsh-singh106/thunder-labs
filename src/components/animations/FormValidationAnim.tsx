import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, Pause, RotateCcw, FastForward } from 'lucide-react'
import { useSound } from '../../hooks/useSound'

const steps = [
  { id: 0, caption: "1995: The user types a username and clicks 'Submit'..." },
  { id: 1, caption: "The form data travels slowly across the internet to the server..." },
  { id: 2, caption: "The server processes it and finds an error (Username taken)." },
  { id: 3, caption: "The server sends an entirely new HTML page back across the ocean..." },
  { id: 4, caption: "The browser fully reloads just to show a single error message. Frustrating!" },
  { id: 5, caption: "Modern Web: JavaScript runs DIRECTLY in the browser." },
  { id: 6, caption: "Validation happens instantly as you type. No server trip required!" }
]

export default function FormValidationAnim() {
  const [currentStep, setCurrentStep] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const { playSound } = useSound()

  useEffect(() => {
    if (!isPlaying) return
    const timer = setInterval(() => {
      setCurrentStep(s => {
        if (s < steps.length - 1) {
          playSound('tick')
          return s + 1
        }
        setIsPlaying(false)
        playSound('success')
        return s
      })
    }, 3500)
    return () => clearInterval(timer)
  }, [isPlaying, playSound])

  const handleReplay = () => {
    playSound('pop')
    setCurrentStep(0)
    setIsPlaying(true)
  }

  const togglePlay = () => {
    playSound('pop')
    if (currentStep >= steps.length - 1) {
      setCurrentStep(0)
    }
    setIsPlaying(!isPlaying)
  }

  const skipToEnd = () => {
    playSound('pop')
    setCurrentStep(steps.length - 1)
    setIsPlaying(false)
  }

  const step = steps[currentStep]
  const isModern = currentStep >= 5

  return (
    <div style={{ background: 'var(--bg-surface)', padding: 16, borderRadius: 'var(--radius-lg)' }}>
      {/* Controls */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 16, background: 'var(--bg-elevated)', padding: 12, borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
        <button onClick={togglePlay} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 14px', background: isPlaying ? 'var(--primary)' : 'var(--bg-surface)', color: 'var(--text-primary)', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', cursor: 'pointer', fontSize: 13, fontFamily: 'var(--font-mono)' }}>
          {isPlaying ? <><Pause size={14} /> Pause</> : <><Play size={14} /> Play</>}
        </button>
        <button onClick={handleReplay} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 14px', background: 'var(--bg-surface)', color: 'var(--text-primary)', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', cursor: 'pointer', fontSize: 13, fontFamily: 'var(--font-mono)' }}>
          <RotateCcw size={14} /> Replay
        </button>
        <button onClick={skipToEnd} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 14px', background: 'var(--bg-surface)', color: 'var(--text-primary)', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', cursor: 'pointer', fontSize: 13, fontFamily: 'var(--font-mono)', marginLeft: 'auto' }}>
          <FastForward size={14} /> Skip
        </button>
      </div>

      {/* SVG Animation Area */}
      <div style={{ position: 'relative', width: '100%', height: 400, background: 'var(--bg-elevated)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', overflow: 'hidden' }}>
        <svg width="100%" height="100%" viewBox="0 0 800 400">
          <defs>
            <linearGradient id="internetGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.2" />
              <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0.2" />
            </linearGradient>
            
            {/* Server Icon */}
            <g id="server">
              <rect x="0" y="0" width="80" height="120" rx="8" fill="#1e293b" stroke="#334155" strokeWidth="2" />
              <line x1="10" y1="20" x2="70" y2="20" stroke="#334155" strokeWidth="2" />
              <line x1="10" y1="40" x2="70" y2="40" stroke="#334155" strokeWidth="2" />
              <circle cx="20" cy="80" r="4" fill="#10b981" />
              <circle cx="40" cy="80" r="4" fill="#3b82f6" />
            </g>
          </defs>

          {/* Background Internet Cloud */}
          <ellipse cx="400" cy="200" rx="150" ry="80" fill="url(#internetGrad)" filter="blur(20px)" />
          <text x="400" y="200" fill="#64748b" fontSize="14" fontWeight="600" textAnchor="middle" opacity="0.6">THE INTERNET</text>

          {/* Left Side: Browser */}
          <g transform="translate(50, 80)">
            {/* Browser Window */}
            <motion.rect width="250" height="240" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="2" />
            <rect x="0" y="0" width="250" height="30" rx="8" fill="#1e293b" />
            <circle cx="15" cy="15" r="4" fill="#ef4444" />
            <circle cx="30" cy="15" r="4" fill="#f59e0b" />
            <circle cx="45" cy="15" r="4" fill="#10b981" />
            <text x="125" y="20" fill="#94a3b8" fontSize="12" textAnchor="middle" fontFamily="monospace">Browser</text>

            {/* Form Reload Flash */}
            {currentStep === 4 && (
              <motion.rect initial={{ opacity: 1 }} animate={{ opacity: 0 }} transition={{ duration: 0.5 }} width="250" height="240" rx="8" fill="#ffffff" />
            )}

            {/* Form Title */}
            <text x="20" y="60" fill="#f8fafc" fontSize="16" fontWeight="bold">Create Account</text>

            {/* Form Field */}
            <text x="20" y="90" fill="#94a3b8" fontSize="12">Username:</text>
            <rect x="20" y="100" width="200" height="30" rx="4" fill="#1e293b" stroke={isModern && currentStep === 6 ? "#ef4444" : currentStep >= 4 ? "#ef4444" : "#334155"} strokeWidth="1" />
            
            {/* Typed Text */}
            <motion.text x="30" y="120" fill="#f8fafc" fontSize="14">
              {currentStep > 0 && !isModern ? 'cooluser99' : ''}
              {currentStep === 6 ? <tspan>cooluser<motion.tspan initial={{opacity:0}} animate={{opacity:1}} transition={{duration:0.5}}>99</motion.tspan></tspan> : null}
            </motion.text>

            {/* Error Message */}
            <AnimatePresence>
              {(currentStep >= 4 && !isModern) || (currentStep === 6) ? (
                <motion.text initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} x="20" y="145" fill="#ef4444" fontSize="12">
                  ✖ Username is already taken!
                </motion.text>
              ) : null}
            </AnimatePresence>

            {/* Submit Button */}
            {!isModern && (
              <motion.rect 
                whileTap={{ scale: 0.95 }}
                x="20" y={160} width="80" height="30" rx="4" fill="#3b82f6" 
                opacity={currentStep > 0 && currentStep < 4 ? 0.5 : 1}
              />
            )}
            {!isModern && <text x="60" y={180} fill="#ffffff" fontSize="12" textAnchor="middle">Submit</text>}

            {/* Modern Indicator */}
            {isModern && (
              <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <rect x="20" y="200" width="210" height="24" rx="4" fill="rgba(16, 185, 129, 0.1)" />
                <text x="30" y="216" fill="#10b981" fontSize="11" fontWeight="bold">JS Engine Active (Instant Check)</text>
              </motion.g>
            )}

            {/* Loading Spinner */}
            {currentStep > 0 && currentStep < 4 && !isModern && (
              <motion.g animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }} transform="translate(125, 200)">
                <circle cx="0" cy="0" r="10" fill="none" stroke="#64748b" strokeWidth="2" strokeDasharray="16 16" />
              </motion.g>
            )}
          </g>

          {/* Right Side: Server */}
          <g transform="translate(600, 140)">
            <use href="#server" />
            <text x="40" y="-10" fill="#94a3b8" fontSize="14" fontWeight="600" textAnchor="middle">Server</text>
            
            {/* Server Processing State */}
            {currentStep === 2 && (
              <motion.circle initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1.5, opacity: 0 }} transition={{ repeat: Infinity, duration: 1 }} cx="40" cy="60" r="20" fill="#ef4444" />
            )}
            {currentStep === 2 && (
               <text x="40" y="140" fill="#ef4444" fontSize="12" textAnchor="middle" fontWeight="bold">Checking DB...</text>
            )}
          </g>

          {/* Connection Lines */}
          <line x1="300" y1="200" x2="600" y2="200" stroke="#334155" strokeWidth="2" strokeDasharray="4 4" />

          {/* Data Packets */}
          {currentStep === 1 && (
            <motion.g initial={{ x: 300 }} animate={{ x: 570 }} transition={{ duration: 2, ease: "linear" }}>
              <rect x="0" y="185" width="30" height="20" rx="2" fill="#3b82f6" />
              <text x="15" y="200" fill="#fff" fontSize="10" textAnchor="middle">FORM</text>
            </motion.g>
          )}

          {currentStep === 3 && (
            <motion.g initial={{ x: 570 }} animate={{ x: 300 }} transition={{ duration: 2, ease: "linear" }}>
              <rect x="0" y="185" width="40" height="20" rx="2" fill="#ef4444" />
              <text x="20" y="200" fill="#fff" fontSize="10" textAnchor="middle">HTML</text>
            </motion.g>
          )}

          {/* Modern Web Barrier */}
          {isModern && (
            <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
              <line x1="330" y1="100" x2="330" y2="300" stroke="#ef4444" strokeWidth="3" strokeDasharray="8 8" />
              <circle cx="330" cy="200" r="15" fill="#1e293b" stroke="#ef4444" strokeWidth="2" />
              <text x="330" y="205" fill="#ef4444" fontSize="16" textAnchor="middle" fontWeight="bold">X</text>
              <text x="330" y="90" fill="#ef4444" fontSize="12" textAnchor="middle">Server request prevented</text>
            </motion.g>
          )}
        </svg>
      </div>

      {/* Caption Box */}
      <AnimatePresence mode="wait">
        <motion.div key={currentStep} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }} style={{ padding: '16px 24px', background: 'var(--bg-elevated)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', textAlign: 'center', marginTop: '12px' }}>
          <p style={{ margin: 0, fontSize: '15px', fontWeight: 600, color: 'var(--text-primary)', lineHeight: 1.5 }}>
            {step.caption}
          </p>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
