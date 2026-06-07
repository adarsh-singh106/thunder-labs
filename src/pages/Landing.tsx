import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import {
  Eye,
  Brain,
  ArrowRight,
  Sparkles,
  Code2,
  BookOpen,
  Lock,
  Zap,
  TerminalSquare
} from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'
import { useUserStore } from '../store/useUserStore'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { useEffect, useState } from 'react'

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-50px' },
  transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
}

const stagger = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
}

const topicPreviews = [
  { title: 'Introduction', icon: BookOpen, count: 3, available: true },
  { title: 'Variables', icon: Code2, count: 3, available: true },
  { title: 'Data Types', icon: Sparkles, count: 3, available: true },
  { title: 'Operators', icon: Brain, count: 4, available: true },
  { title: 'Numbers & Strings', icon: Code2, count: 3, available: true },
  { title: 'Functions & Scope', icon: Code2, count: 0, available: false },
  { title: 'Arrays', icon: Code2, count: 0, available: false },
  { title: 'Async/Await', icon: Code2, count: 0, available: false },
]

export default function Landing() {
  const { onboardingComplete } = useUserStore()
  const startLink = onboardingComplete ? '/learn' : '/onboarding'
  useScrollReveal()
  const { scrollY } = useScroll()
  const heroY = useTransform(scrollY, [0, 500], [0, 150])
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0])

  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <div style={{ minHeight: '100vh', background: '#030712', overflowX: 'hidden' }}>
      <Navbar />

      {/* Extreme Visual Hero Section */}
      <section
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          padding: '120px 24px 60px',
          perspective: '1000px'
        }}
      >
        {/* Dynamic Background Elements */}
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
          <div
            className="hero-grid"
            style={{
              position: 'absolute',
              inset: -100,
              opacity: 0.15,
              transform: `rotateX(60deg) translateY(${mousePosition.y}px) translateX(${mousePosition.x}px)`,
              transformOrigin: 'top',
              maskImage: 'linear-gradient(to bottom, black 20%, transparent 80%)',
              WebkitMaskImage: 'linear-gradient(to bottom, black 20%, transparent 80%)',
            }}
          />
          {/* Animated Ambient Orbs */}
          <motion.div
            animate={{
              x: [0, 100, -50, 0],
              y: [0, -50, 100, 0],
              scale: [1, 1.2, 0.9, 1],
            }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            style={{
              position: 'absolute',
              top: '10%',
              left: '10%',
              width: '40vw',
              height: '40vw',
              background: 'radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, transparent 60%)',
              filter: 'blur(80px)',
            }}
          />
          <motion.div
            animate={{
              x: [0, -80, 50, 0],
              y: [0, 80, -60, 0],
              scale: [1, 1.3, 0.8, 1],
            }}
            transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
            style={{
              position: 'absolute',
              bottom: '10%',
              right: '5%',
              width: '50vw',
              height: '50vw',
              background: 'radial-gradient(circle, rgba(167, 139, 250, 0.12) 0%, transparent 60%)',
              filter: 'blur(80px)',
            }}
          />
          <motion.div
            animate={{
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              position: 'absolute',
              top: '40%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: 800,
              height: 800,
              background: 'radial-gradient(circle, rgba(139, 92, 246, 0.08) 0%, transparent 50%)',
              filter: 'blur(60px)',
            }}
          />
        </div>

        <motion.div
          style={{
            maxWidth: 1000,
            textAlign: 'center',
            position: 'relative',
            zIndex: 10,
            y: heroY,
            opacity: heroOpacity,
            rotateX: mousePosition.y * -0.5,
            rotateY: mousePosition.x * 0.5,
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, type: 'spring', bounce: 0.4 }}
          >
            <div style={{ display: 'inline-block', position: 'relative' }}>
              <div style={{ position: 'absolute', inset: -4, background: 'linear-gradient(90deg, #6366f1, #a855f7, #ec4899)', filter: 'blur(10px)', opacity: 0.5, borderRadius: 100 }} />
              <Badge variant="default" style={{ marginBottom: 32, display: 'inline-flex', padding: '8px 16px', fontSize: 14, background: 'rgba(3, 7, 18, 0.8)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.1)' }}>
                <Sparkles size={16} style={{ color: '#a855f7', marginRight: 8 }} /> Next-Generation Developer Learning
              </Badge>
            </div>

            <h1
              style={{
                fontSize: 'clamp(48px, 8vw, 96px)',
                fontWeight: 900,
                lineHeight: 1.05,
                letterSpacing: '-0.04em',
                marginBottom: 32,
                color: '#ffffff',
                textShadow: '0 10px 40px rgba(0,0,0,0.5)',
              }}
            >
              Understand Code.<br />
              <span style={{ 
                background: 'linear-gradient(135deg, #818cf8 0%, #c084fc 50%, #f472b6 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                display: 'inline-block',
                position: 'relative'
              }}>
                Master the Machine.
              </span>
            </h1>

            <p
              style={{
                fontSize: 'clamp(18px, 2.5vw, 24px)',
                color: 'rgba(255,255,255,0.6)',
                maxWidth: 720,
                margin: '0 auto 48px',
                lineHeight: 1.6,
                fontWeight: 400,
              }}
            >
              ThunderLabs is an immersive, interactive environment that rewires your brain to think like a senior engineer. Stop watching videos. Start building mental models.
            </p>

            <div
              style={{
                display: 'flex',
                gap: 20,
                justifyContent: 'center',
                flexWrap: 'wrap',
                position: 'relative',
              }}
            >
              <Link to={startLink} style={{ textDecoration: 'none' }}>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button size="lg" style={{ 
                    height: 60, 
                    padding: '0 40px', 
                    fontSize: 18, 
                    fontWeight: 700,
                    background: 'linear-gradient(90deg, #4f46e5, #9333ea)',
                    border: 'none',
                    boxShadow: '0 0 40px rgba(124, 58, 237, 0.4)'
                  }}>
                    Initialize Mindset
                    <ArrowRight size={20} />
                  </Button>
                </motion.div>
              </Link>
            </div>
          </motion.div>

          {/* Floating UI Mockup Hologram */}
          <motion.div
            initial={{ opacity: 0, y: 100, rotateX: 20 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ delay: 0.4, duration: 1.2, type: 'spring' }}
            style={{
              marginTop: 80,
              width: '100%',
              maxWidth: 900,
              margin: '80px auto 0',
              position: 'relative',
              transformStyle: 'preserve-3d',
            }}
          >
            <div style={{ position: 'absolute', inset: -20, background: 'linear-gradient(to bottom, #6366f1, transparent)', filter: 'blur(60px)', opacity: 0.15, borderRadius: 24, zIndex: 0 }} />
            
            <div style={{ 
              position: 'relative',
              background: 'rgba(15, 23, 42, 0.6)', 
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 24, 
              padding: 24,
              boxShadow: '0 30px 60px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.1)',
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
              zIndex: 1,
              overflow: 'hidden'
            }}>
              {/* Fake Window Header */}
              <div style={{ display: 'flex', gap: 8, borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: 16 }}>
                <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ff5f56' }} />
                <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ffbd2e' }} />
                <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#27c93f' }} />
              </div>
              
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, textAlign: 'left' }}>
                <div style={{ flex: '1 1 300px', background: 'rgba(0,0,0,0.3)', borderRadius: 12, padding: 16, border: '1px solid rgba(255,255,255,0.03)' }}>
                  <div style={{ color: '#818cf8', fontFamily: 'var(--font-mono)', fontSize: 13, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}><TerminalSquare size={14}/> execution_context.js</div>
                  <pre style={{ margin: 0, color: '#e2e8f0', fontFamily: 'var(--font-mono)', fontSize: 14, lineHeight: 1.6 }}>
                    <span style={{ color: '#c678dd' }}>function</span> <span style={{ color: '#61afef' }}>createUniverse</span>() {'{'}<br/>
                    {'  '}<span style={{ color: '#c678dd' }}>const</span> laws <span style={{ color: '#56b6c2' }}>=</span> [<span style={{ color: '#98c379' }}>"physics"</span>, <span style={{ color: '#98c379' }}>"logic"</span>];<br/>
                    {'  '}<span style={{ color: '#e5c07b' }}>console</span>.<span style={{ color: '#61afef' }}>log</span>(<span style={{ color: '#98c379' }}>"Initializing..."</span>);<br/>
                    {'  '}<span style={{ color: '#c678dd' }}>return</span> <span style={{ color: '#c678dd' }}>function</span>() {'{'}<br/>
                    {'    '}<span style={{ color: '#5c6370', fontStyle: 'italic' }}>// Closure retains laws</span><br/>
                    {'    '}<span style={{ color: '#e5c07b' }}>console</span>.<span style={{ color: '#61afef' }}>log</span>(laws);<br/>
                    {'  '}{'}'};<br/>
                    {'}'}
                  </pre>
                </div>
                <div style={{ flex: '1 1 280px', display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <div style={{ background: 'rgba(99, 102, 241, 0.1)', border: '1px solid rgba(99, 102, 241, 0.3)', borderRadius: 12, padding: 16 }}>
                    <div style={{ color: '#818cf8', fontWeight: 600, fontSize: 14, marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}><Zap size={14} /> AI Analysis</div>
                    <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 13, lineHeight: 1.5 }}>
                      The inner function forms a <strong>Closure</strong>. Even after <code>createUniverse()</code> finishes execution, the inner function maintains access to the <code>laws</code> array stored in the heap.
                    </div>
                  </div>
                  <div style={{ background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.3)', borderRadius: 12, padding: 16, flex: 1 }}>
                    <div style={{ color: '#34d399', fontWeight: 600, fontSize: 14, marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}><CheckCircle size={14} /> Output Verified</div>
                    <div style={{ color: 'rgba(255,255,255,0.9)', fontFamily: 'var(--font-mono)', fontSize: 13 }}>
                      › "Initializing..."<br/>
                      › ["physics", "logic"]
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Why ThunderLabs */}
      <section
        style={{
          padding: '120px 24px',
          maxWidth: 1200,
          margin: '0 auto',
          position: 'relative',
        }}
      >
        <motion.div {...fadeUp} style={{ textAlign: 'center', marginBottom: 80 }}>
          <h2
            style={{
              fontSize: 'clamp(32px, 5vw, 48px)',
              fontWeight: 800,
              color: '#ffffff',
              marginBottom: 16,
              letterSpacing: '-0.02em'
            }}
          >
            The Ultimate <span style={{ color: '#a855f7' }}>Pedagogy</span>
          </h2>
          <p
            style={{
              color: 'rgba(255,255,255,0.6)',
              fontSize: 20,
              maxWidth: 600,
              margin: '0 auto',
            }}
          >
            Engineered from first principles to guarantee retention.
          </p>
        </motion.div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
            gap: 32,
          }}
        >
          {[
            {
              icon: Eye,
              title: 'Cinematic Visuals',
              desc: 'High-fidelity SVG animations render abstract concepts like the Event Loop and Memory Heap as tangible, moving machines.',
              color: '#3b82f6',
            },
            {
              icon: Code2,
              title: 'Sandboxed Execution',
              desc: 'Write raw JavaScript in an isolated environment. Break things. Watch the engine react instantly without crashing your browser.',
              color: '#8b5cf6',
            },
            {
              icon: Brain,
              title: 'First-Thought Principles',
              desc: 'Hand-crafted engineering insights dissect exactly why JavaScript was designed this way, eliminating the "magic".',
              color: '#10b981',
            },
          ].map((card, i) => (
            <motion.div
              key={card.title}
              {...stagger}
              transition={{ delay: i * 0.2, duration: 0.6 }}
              className="scroll-reveal"
            >
              <div
                style={{ 
                  height: '100%',
                  background: 'rgba(15, 23, 42, 0.4)',
                  border: '1px solid rgba(255,255,255,0.05)',
                  borderRadius: 24,
                  padding: 40,
                  position: 'relative',
                  overflow: 'hidden',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
                  transition: 'transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-10px)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 4, background: card.color, opacity: 0.8 }} />
                <div style={{ position: 'absolute', top: -50, left: -50, width: 150, height: 150, background: card.color, filter: 'blur(80px)', opacity: 0.15 }} />
                
                <div
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: 16,
                    background: `color-mix(in srgb, ${card.color} 20%, transparent)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 24,
                    border: `1px solid color-mix(in srgb, ${card.color} 40%, transparent)`
                  }}
                >
                  <card.icon size={32} style={{ color: card.color }} />
                </div>
                <h3
                  style={{
                    fontSize: 24,
                    fontWeight: 700,
                    color: '#ffffff',
                    marginBottom: 16,
                  }}
                >
                  {card.title}
                </h3>
                <p
                  style={{
                    fontSize: 16,
                    color: 'rgba(255,255,255,0.6)',
                    lineHeight: 1.8,
                  }}
                >
                  {card.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Curriculum Preview with Glass Cards */}
      <section style={{ padding: '120px 24px', background: '#020617', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <motion.div {...fadeUp} style={{ textAlign: 'center', marginBottom: 80 }}>
            <h2
              style={{
                fontSize: 'clamp(32px, 5vw, 48px)',
                fontWeight: 800,
                color: '#ffffff',
                marginBottom: 16,
              }}
            >
              The Curriculum
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 20 }}>
              Unlock the secrets of the language.
            </p>
          </motion.div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
              gap: 24,
            }}
          >
            {topicPreviews.map((topic, i) => (
              <motion.div
                key={topic.title}
                {...stagger}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="scroll-reveal"
              >
                <div
                  style={{
                    background: topic.available ? 'rgba(30, 41, 59, 0.4)' : 'rgba(15, 23, 42, 0.3)',
                    border: `1px solid ${topic.available ? 'rgba(99, 102, 241, 0.2)' : 'rgba(255,255,255,0.05)'}`,
                    borderRadius: 20,
                    padding: 32,
                    height: '100%',
                    position: 'relative',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    transition: 'all 0.3s'
                  }}
                  onMouseEnter={(e) => topic.available && (e.currentTarget.style.borderColor = 'rgba(168, 85, 247, 0.5)')}
                  onMouseLeave={(e) => topic.available && (e.currentTarget.style.borderColor = 'rgba(99, 102, 241, 0.2)')}
                >
                  {topic.available && <div style={{ position: 'absolute', top: -30, right: -30, width: 100, height: 100, background: '#6366f1', filter: 'blur(50px)', opacity: 0.2 }} />}
                  
                  {!topic.available && (
                    <Badge variant="default" style={{ position: 'absolute', top: 16, right: 16, background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.1)' }}>
                      <Lock size={12} style={{ marginRight: 4 }} /> Locked
                    </Badge>
                  )}
                  
                  <div style={{ background: topic.available ? 'rgba(99, 102, 241, 0.1)' : 'rgba(255,255,255,0.05)', padding: 12, borderRadius: 12, marginBottom: 20 }}>
                    <topic.icon
                      size={28}
                      style={{ color: topic.available ? '#818cf8' : 'rgba(255,255,255,0.3)' }}
                    />
                  </div>
                  
                  <h4
                    style={{
                      fontSize: 20,
                      fontWeight: 700,
                      color: topic.available ? '#ffffff' : 'rgba(255,255,255,0.4)',
                      marginBottom: 8,
                    }}
                  >
                    {topic.title}
                  </h4>
                  
                  {topic.count > 0 && (
                    <span
                      style={{
                        fontSize: 14,
                        color: topic.available ? 'rgba(255,255,255,0.5)' : 'rgba(255,255,255,0.2)',
                        fontFamily: 'var(--font-mono)',
                      }}
                    >
                      {topic.count} core modules
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Extreme CTA */}
      <section
        style={{
          padding: '160px 24px',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at center, rgba(168, 85, 247, 0.15) 0%, transparent 60%)', filter: 'blur(40px)', pointerEvents: 'none' }} />
        
        <motion.div {...fadeUp} style={{ position: 'relative', zIndex: 10 }}>
          <h2
            style={{
              fontSize: 'clamp(40px, 6vw, 72px)',
              fontWeight: 900,
              color: '#ffffff',
              marginBottom: 24,
              letterSpacing: '-0.03em'
            }}
          >
            Your training begins now.
          </h2>
          <p
            style={{
              color: 'rgba(255,255,255,0.6)',
              fontSize: 22,
              maxWidth: 600,
              margin: '0 auto 48px',
            }}
          >
            Join the elite tier of developers who truly understand the engine they build on.
          </p>
          <Link to={startLink} style={{ textDecoration: 'none' }}>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} style={{ display: 'inline-block' }}>
              <Button size="lg" style={{ 
                height: 64, 
                padding: '0 48px', 
                fontSize: 20, 
                fontWeight: 800,
                background: '#ffffff',
                color: '#000000',
                border: 'none',
                boxShadow: '0 0 50px rgba(255,255,255,0.3), 0 0 100px rgba(168, 85, 247, 0.2)'
              }}>
                Initialize
                <Zap size={20} fill="#000000" />
              </Button>
            </motion.div>
          </Link>
        </motion.div>
      </section>

      <Footer />
    </div>
  )
}

function CheckCircle(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  )
}
