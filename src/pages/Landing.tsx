import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Eye,
  Brain,
  Bot,
  ArrowRight,
  Sparkles,
  Code2,
  BookOpen,
  Lock,
} from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import { useUserStore } from '../store/useUserStore'
import { useScrollReveal } from '../hooks/useScrollReveal'

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-50px' },
  transition: { duration: 0.6 },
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

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-base)' }}>
      <Navbar />

      {/* Hero Section */}
      <section
        style={{
          minHeight: 'calc(100vh - 64px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          overflow: 'hidden',
          padding: '60px 24px',
        }}
      >
        {/* Background grid */}
        <div
          className="hero-grid"
          style={{
            position: 'absolute',
            inset: 0,
            opacity: 0.3,
            maskImage:
              'radial-gradient(ellipse at center, black 30%, transparent 70%)',
            WebkitMaskImage:
              'radial-gradient(ellipse at center, black 30%, transparent 70%)',
          }}
        />

        {/* Floating glow orbs */}
        <div style={{
          position: 'absolute',
          top: '-100px',
          left: '20%',
          width: 350,
          height: 350,
          background: 'radial-gradient(circle, rgba(99, 102, 241, 0.12) 0%, transparent 70%)',
          filter: 'blur(40px)',
          pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute',
          bottom: '-50px',
          right: '15%',
          width: 300,
          height: 300,
          background: 'radial-gradient(circle, rgba(167, 139, 250, 0.14) 0%, transparent 70%)',
          filter: 'blur(40px)',
          pointerEvents: 'none',
        }} />

        {/* Center glow */}
        <div
          style={{
            position: 'absolute',
            width: 600,
            height: 600,
            borderRadius: '50%',
            background:
              'radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            pointerEvents: 'none',
          }}
        />

        <div
          style={{
            maxWidth: 900,
            textAlign: 'center',
            position: 'relative',
            zIndex: 1,
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Badge variant="default" className="mb-4" style={{ marginBottom: 20, display: 'inline-flex' }}>
              ⚡ Interactive JavaScript Learning
            </Badge>

            <h1
              style={{
                fontSize: 'clamp(36px, 6vw, 72px)',
                fontWeight: 800,
                lineHeight: 1.1,
                letterSpacing: '-0.03em',
                marginBottom: 24,
                color: 'var(--text-primary)',
              }}
            >
              JavaScript,{' '}
              <span className="text-gradient">finally explained.</span>
            </h1>

            <p
              style={{
                fontSize: 'clamp(16px, 2vw, 20px)',
                color: 'var(--text-secondary)',
                maxWidth: 640,
                margin: '0 auto 40px',
                lineHeight: 1.7,
              }}
            >
              ThunderLabs teaches JS through animations, live code, and
              AI-powered feedback. Built for developers who already know how to
              think.
            </p>

            <div
              style={{
                display: 'flex',
                gap: 16,
                justifyContent: 'center',
                flexWrap: 'wrap',
              }}
            >
              <Link to={startLink}>
                <Button size="lg">
                  Start Learning
                  <ArrowRight size={18} />
                </Button>
              </Link>
              <Link to="/learn">
                <Button variant="ghost" size="lg">
                  See the Curriculum
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* Floating code snippet */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            style={{
              marginTop: 60,
              maxWidth: 480,
              margin: '60px auto 0',
              background: 'var(--code-bg)',
              border: '1px solid var(--code-border)',
              borderRadius: 'var(--radius-lg)',
              padding: '20px 24px',
              fontFamily: 'var(--font-mono)',
              fontSize: 14,
              textAlign: 'left',
              lineHeight: 1.8,
              position: 'relative',
            }}
            className="animate-pulse-glow"
          >
            <div style={{ display: 'flex', gap: 6, marginBottom: 16 }}>
              <span style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--error)', opacity: 0.8 }} />
              <span style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--warning)', opacity: 0.8 }} />
              <span style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--success)', opacity: 0.8 }} />
            </div>
            <div>
              <span style={{ color: 'var(--text-muted)' }}>{'// JavaScript quirks'}</span>
              <br />
              <span style={{ color: 'var(--accent)' }}>typeof</span>{' '}
              <span style={{ color: 'var(--text-primary)' }}>null</span>{' '}
              <span style={{ color: 'var(--text-muted)' }}>===</span>{' '}
              <span style={{ color: 'var(--success)' }}>"object"</span>{' '}
              <span style={{ color: 'var(--text-muted)' }}>{'// true 🤯'}</span>
              <br />
              <span style={{ color: 'var(--text-primary)' }}>0.1</span>{' '}
              <span style={{ color: 'var(--text-muted)' }}>+</span>{' '}
              <span style={{ color: 'var(--text-primary)' }}>0.2</span>{' '}
              <span style={{ color: 'var(--text-muted)' }}>===</span>{' '}
              <span style={{ color: 'var(--text-primary)' }}>0.3</span>{' '}
              <span style={{ color: 'var(--text-muted)' }}>{'// false 😱'}</span>
              <br />
              <span style={{ color: 'var(--text-primary)' }}>NaN</span>{' '}
              <span style={{ color: 'var(--text-muted)' }}>===</span>{' '}
              <span style={{ color: 'var(--text-primary)' }}>NaN</span>{' '}
              <span style={{ color: 'var(--text-muted)' }}>{'// false 🫠'}</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why ThunderLabs */}
      <section
        style={{
          padding: '100px 24px',
          maxWidth: 1200,
          margin: '0 auto',
        }}
      >
        <motion.div {...fadeUp} style={{ textAlign: 'center', marginBottom: 60 }}>
          <h2
            style={{
              fontSize: 'clamp(24px, 4vw, 36px)',
              fontWeight: 700,
              color: 'var(--text-primary)',
              marginBottom: 16,
            }}
          >
            Why ThunderLabs?
          </h2>
          <p
            style={{
              color: 'var(--text-secondary)',
              fontSize: 16,
              maxWidth: 500,
              margin: '0 auto',
            }}
          >
            Three pillars of learning that actually stick.
          </p>
        </motion.div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
            gap: 24,
          }}
        >
          {[
            {
              icon: Eye,
              title: 'Visual First',
              desc: 'Every concept has an animation you can replay. Not a static diagram. A live model of how JavaScript actually works under the hood.',
              color: 'var(--primary)',
            },
            {
              icon: Brain,
              title: 'Active Testing',
              desc: 'Predict the output. Get it wrong. That\'s when the real learning happens. Your mistakes are the best teacher.',
              color: 'var(--accent)',
            },
            {
              icon: Bot,
              title: 'AI Explanations',
              desc: 'When you\'re wrong, AI tells you exactly why your mental model is broken. In plain English. Three lines. Zero fluff.',
              color: 'var(--success)',
            },
          ].map((card, i) => (
            <motion.div
              key={card.title}
              {...stagger}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className="scroll-reveal"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <Card
                variant="glow"
                style={{ height: '100%' }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 'var(--radius-md)',
                    background: `color-mix(in srgb, ${card.color} 15%, transparent)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 20,
                  }}
                >
                  <card.icon size={24} style={{ color: card.color }} />
                </div>
                <h3
                  style={{
                    fontSize: 20,
                    fontWeight: 600,
                    color: 'var(--text-primary)',
                    marginBottom: 12,
                  }}
                >
                  {card.title}
                </h3>
                <p
                  style={{
                    fontSize: 14,
                    color: 'var(--text-secondary)',
                    lineHeight: 1.7,
                  }}
                >
                  {card.desc}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section
        style={{
          padding: '80px 24px',
          background: 'var(--bg-surface)',
          borderTop: '1px solid var(--border)',
          borderBottom: '1px solid var(--border)',
        }}
      >
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <motion.div {...fadeUp} style={{ textAlign: 'center', marginBottom: 60 }}>
            <h2
              style={{
                fontSize: 'clamp(24px, 4vw, 36px)',
                fontWeight: 700,
                color: 'var(--text-primary)',
                marginBottom: 16,
              }}
            >
              How It Works
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: 16 }}>
              Three steps. Zero friction.
            </p>
          </motion.div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
            {[
              {
                step: '01',
                title: 'Tell us what you know',
                desc: '30-second onboarding. Pick your language background and learning goal.',
              },
              {
                step: '02',
                title: 'Explain → Try → Predict',
                desc: 'Each concept walks you through an explanation, a live code editor, and a quiz. In that order.',
              },
              {
                step: '03',
                title: 'Learn from mistakes',
                desc: 'When you get it wrong, read the AI breakdown. Then try again until it clicks.',
              },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                {...stagger}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                style={{
                  display: 'flex',
                  gap: 24,
                  alignItems: 'flex-start',
                }}
              >
                <span
                  style={{
                    fontSize: 32,
                    fontWeight: 800,
                    fontFamily: 'var(--font-mono)',
                    color: 'var(--primary)',
                    opacity: 0.6,
                    lineHeight: 1,
                    flexShrink: 0,
                    width: 48,
                  }}
                >
                  {item.step}
                </span>
                <div>
                  <h3
                    style={{
                      fontSize: 18,
                      fontWeight: 600,
                      color: 'var(--text-primary)',
                      marginBottom: 8,
                    }}
                  >
                    {item.title}
                  </h3>
                  <p
                    style={{
                      fontSize: 14,
                      color: 'var(--text-secondary)',
                      lineHeight: 1.7,
                    }}
                  >
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Topics Preview */}
      <section style={{ padding: '100px 24px', maxWidth: 1200, margin: '0 auto' }}>
        <motion.div {...fadeUp} style={{ textAlign: 'center', marginBottom: 48 }}>
          <h2
            style={{
              fontSize: 'clamp(24px, 4vw, 36px)',
              fontWeight: 700,
              color: 'var(--text-primary)',
              marginBottom: 16,
            }}
          >
            What You'll Learn
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: 16 }}>
            JavaScript fundamentals, the way they should have been taught.
          </p>
        </motion.div>

        <div
          style={{
            display: 'flex',
            gap: 16,
            overflowX: 'auto',
            paddingBottom: 16,
            scrollSnapType: 'x mandatory',
          }}
        >
          {topicPreviews.map((topic, i) => (
            <motion.div
              key={topic.title}
              {...stagger}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              style={{
                minWidth: 220,
                scrollSnapAlign: 'start',
              }}
            >
              <Card
                variant={topic.available ? 'glow' : 'default'}
                padding="md"
                style={{
                  opacity: topic.available ? 1 : 0.5,
                  position: 'relative',
                }}
              >
                {!topic.available && (
                  <div
                    style={{
                      position: 'absolute',
                      top: 12,
                      right: 12,
                    }}
                  >
                    <Badge variant="coming-soon">
                      <Lock size={10} />
                      Soon
                    </Badge>
                  </div>
                )}
                <topic.icon
                  size={24}
                  style={{
                    color: topic.available
                      ? 'var(--primary)'
                      : 'var(--text-muted)',
                    marginBottom: 12,
                  }}
                />
                <h4
                  style={{
                    fontSize: 15,
                    fontWeight: 600,
                    color: 'var(--text-primary)',
                    marginBottom: 6,
                  }}
                >
                  {topic.title}
                </h4>
                {topic.count > 0 && (
                  <span
                    style={{
                      fontSize: 12,
                      color: 'var(--text-muted)',
                      fontFamily: 'var(--font-mono)',
                    }}
                  >
                    {topic.count} subtopics
                  </span>
                )}
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section
        style={{
          padding: '80px 24px',
          textAlign: 'center',
          background: 'var(--bg-surface)',
          borderTop: '1px solid var(--border)',
        }}
      >
        <motion.div {...fadeUp}>
          <h2
            style={{
              fontSize: 'clamp(24px, 4vw, 36px)',
              fontWeight: 700,
              color: 'var(--text-primary)',
              marginBottom: 16,
            }}
          >
            Stop reading.{' '}
            <span className="text-gradient">Start understanding.</span>
          </h2>
          <p
            style={{
              color: 'var(--text-secondary)',
              fontSize: 16,
              maxWidth: 500,
              margin: '0 auto 32px',
            }}
          >
            Your next JavaScript "aha!" moment is one click away.
          </p>
          <Link to={startLink}>
            <Button size="lg">
              Start Learning Now
              <ArrowRight size={18} />
            </Button>
          </Link>
        </motion.div>
      </section>

      <Footer />
    </div>
  )
}
