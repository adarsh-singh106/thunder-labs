import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, ArrowLeft, Code2, Briefcase, Lightbulb, Zap } from 'lucide-react'
import type { Language, Goal } from '../data/types'
import { useUserStore } from '../store/useUserStore'
import Button from '../components/ui/Button'

const languageOptions: { value: Language; label: string; icon: string }[] = [
  { value: 'python', label: 'Python', icon: '🐍' },
  { value: 'java', label: 'Java', icon: '☕' },
  { value: 'c++', label: 'C++', icon: '⚡' },
  { value: 'c', label: 'C', icon: '🔧' },
  { value: 'other', label: 'Other', icon: '💻' },
]

const goalOptions: { value: Goal; label: string; icon: React.ElementType; desc: string }[] = [
  {
    value: 'understand',
    label: 'Deeply understand JS',
    icon: Lightbulb,
    desc: 'Build a mental model that sticks',
  },
  {
    value: 'interview',
    label: 'Prepare for interviews',
    icon: Briefcase,
    desc: 'Master the tricky questions',
  },
  {
    value: 'projects',
    label: 'Build projects',
    icon: Code2,
    desc: 'Get fluent enough to ship code',
  },
]

export default function Onboarding() {
  const [step, setStep] = useState(0)
  const [knowsProgramming, setKnowsProgramming] = useState<boolean | null>(null)
  const [selectedLang, setSelectedLang] = useState<Language | null>(null)
  const [selectedGoal, setSelectedGoal] = useState<Goal | null>(null)
  const navigate = useNavigate()
  const { setProfile } = useUserStore()

  const handleComplete = () => {
    if (selectedLang && selectedGoal) {
      setProfile(selectedLang, selectedGoal)
      navigate('/learn')
    }
  }

  const slideVariants = {
    enter: { opacity: 0, x: 60 },
    center: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -60 },
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--bg-base)',
        padding: 24,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background glow */}
      <div
        style={{
          position: 'absolute',
          width: 500,
          height: 500,
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 70%)',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
        }}
      />

      <div
        style={{
          maxWidth: 560,
          width: '100%',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {/* Progress bar */}
        <div
          style={{
            display: 'flex',
            gap: 8,
            marginBottom: 48,
          }}
        >
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              style={{
                flex: 1,
                height: 3,
                borderRadius: 2,
                background:
                  i <= step ? 'var(--primary)' : 'var(--border)',
                transition: 'background 0.3s ease',
              }}
            />
          ))}
        </div>

        <AnimatePresence mode="wait">
          {/* Step 0: Do you know programming? */}
          {step === 0 && (
            <motion.div
              key="step0"
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
            >
              <h2
                style={{
                  fontSize: 28,
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                  marginBottom: 12,
                }}
              >
                Do you know at least one programming language?
              </h2>
              <p
                style={{
                  color: 'var(--text-secondary)',
                  fontSize: 15,
                  marginBottom: 32,
                }}
              >
                ThunderLabs is built for people who already understand
                programming basics.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <button
                  onClick={() => {
                    setKnowsProgramming(true)
                    setStep(1)
                  }}
                  style={{
                    padding: '16px 24px',
                    background:
                      knowsProgramming === true
                        ? 'var(--primary-glow)'
                        : 'var(--bg-surface)',
                    border: `1px solid ${knowsProgramming === true ? 'var(--primary)' : 'var(--border)'}`,
                    borderRadius: 'var(--radius-md)',
                    cursor: 'pointer',
                    fontSize: 16,
                    fontWeight: 500,
                    color: 'var(--text-primary)',
                    textAlign: 'left',
                    transition: 'all 0.2s',
                  }}
                >
                  ✅ Yes, I do
                </button>
                <button
                  onClick={() => {
                    setKnowsProgramming(false)
                    setSelectedLang('other')
                    setStep(1)
                  }}
                  style={{
                    padding: '16px 24px',
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--border)',
                    borderRadius: 'var(--radius-md)',
                    cursor: 'pointer',
                    fontSize: 16,
                    fontWeight: 500,
                    color: 'var(--text-primary)',
                    textAlign: 'left',
                    transition: 'all 0.2s',
                  }}
                >
                  ❌ Not really
                </button>
              </div>

              {knowsProgramming === false && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  style={{
                    marginTop: 20,
                    padding: '16px 20px',
                    background: 'var(--accent-soft)',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border)',
                    fontSize: 14,
                    color: 'var(--text-secondary)',
                    lineHeight: 1.7,
                  }}
                >
                  💡 ThunderLabs is built for developers who already know the
                  basics. We recommend starting with{' '}
                  <a
                    href="https://cs50.harvard.edu"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: 'var(--primary)', textDecoration: 'underline' }}
                  >
                    CS50
                  </a>{' '}
                  or{' '}
                  <a
                    href="https://www.theodinproject.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: 'var(--primary)', textDecoration: 'underline' }}
                  >
                    The Odin Project
                  </a>{' '}
                  first. But you're still welcome to explore!
                </motion.div>
              )}
            </motion.div>
          )}

          {/* Step 1: Which language? */}
          {step === 1 && (
            <motion.div
              key="step1"
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
            >
              <h2
                style={{
                  fontSize: 28,
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                  marginBottom: 12,
                }}
              >
                Which language do you know best?
              </h2>
              <p
                style={{
                  color: 'var(--text-secondary)',
                  fontSize: 15,
                  marginBottom: 32,
                }}
              >
                We'll use it to draw comparisons and speed up your learning.
              </p>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))',
                  gap: 12,
                }}
              >
                {languageOptions.map((lang) => (
                  <button
                    key={lang.value}
                    onClick={() => {
                      setSelectedLang(lang.value)
                      setTimeout(() => setStep(2), 300)
                    }}
                    style={{
                      padding: '20px 16px',
                      background:
                        selectedLang === lang.value
                          ? 'var(--primary-glow)'
                          : 'var(--bg-surface)',
                      border: `1px solid ${selectedLang === lang.value ? 'var(--primary)' : 'var(--border)'}`,
                      borderRadius: 'var(--radius-lg)',
                      cursor: 'pointer',
                      textAlign: 'center',
                      transition: 'all 0.2s',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <div style={{ fontSize: 28, marginBottom: 8 }}>
                      {lang.icon}
                    </div>
                    <div style={{ fontSize: 14, fontWeight: 500 }}>
                      {lang.label}
                    </div>
                  </button>
                ))}
              </div>

              <button
                onClick={() => setStep(0)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  marginTop: 24,
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  color: 'var(--text-muted)',
                  fontSize: 13,
                }}
              >
                <ArrowLeft size={14} />
                Back
              </button>
            </motion.div>
          )}

          {/* Step 2: What brings you here? */}
          {step === 2 && (
            <motion.div
              key="step2"
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
            >
              <h2
                style={{
                  fontSize: 28,
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                  marginBottom: 12,
                }}
              >
                What brings you here?
              </h2>
              <p
                style={{
                  color: 'var(--text-secondary)',
                  fontSize: 15,
                  marginBottom: 32,
                }}
              >
                This helps us prioritize what matters most to you.
              </p>

              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 12,
                }}
              >
                {goalOptions.map((goal) => (
                  <button
                    key={goal.value}
                    onClick={() => {
                      setSelectedGoal(goal.value)
                      setTimeout(() => setStep(3), 300)
                    }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 16,
                      padding: '16px 20px',
                      background:
                        selectedGoal === goal.value
                          ? 'var(--primary-glow)'
                          : 'var(--bg-surface)',
                      border: `1px solid ${selectedGoal === goal.value ? 'var(--primary)' : 'var(--border)'}`,
                      borderRadius: 'var(--radius-md)',
                      cursor: 'pointer',
                      textAlign: 'left',
                      transition: 'all 0.2s',
                      color: 'var(--text-primary)',
                      width: '100%',
                    }}
                  >
                    <div
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: 'var(--radius-sm)',
                        background: 'var(--bg-elevated)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <goal.icon size={20} style={{ color: 'var(--primary)' }} />
                    </div>
                    <div>
                      <div style={{ fontSize: 15, fontWeight: 500 }}>
                        {goal.label}
                      </div>
                      <div
                        style={{
                          fontSize: 13,
                          color: 'var(--text-muted)',
                          marginTop: 2,
                        }}
                      >
                        {goal.desc}
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              <button
                onClick={() => setStep(1)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  marginTop: 24,
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  color: 'var(--text-muted)',
                  fontSize: 13,
                }}
              >
                <ArrowLeft size={14} />
                Back
              </button>
            </motion.div>
          )}

          {/* Step 3: Confirmation */}
          {step === 3 && (
            <motion.div
              key="step3"
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
              style={{ textAlign: 'center' }}
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                style={{
                  width: 80,
                  height: 80,
                  borderRadius: '50%',
                  background:
                    'linear-gradient(135deg, var(--primary), var(--accent))',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 32px',
                }}
              >
                <Zap size={36} color="white" fill="white" />
              </motion.div>

              <h2
                style={{
                  fontSize: 28,
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                  marginBottom: 12,
                }}
              >
                Perfect.
              </h2>
              <p
                style={{
                  fontSize: 18,
                  color: 'var(--text-secondary)',
                  marginBottom: 40,
                }}
              >
                Let's build your JavaScript mental model.
              </p>

              <Button size="lg" onClick={handleComplete}>
                Enter ThunderLabs
                <ArrowRight size={18} />
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
