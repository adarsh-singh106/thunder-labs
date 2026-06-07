import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { BookOpen, Code2, Sparkles, Brain, ListTree, Box, Clock, RefreshCw, Lock } from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import ProgressRing from '../components/ui/ProgressRing'
import { curriculum } from '../data/curriculum'
import { useProgressStore } from '../store/useProgressStore'
import { useScrollReveal } from '../hooks/useScrollReveal'

// Map string icon names to Lucide components
const iconMap: Record<string, any> = {
  BookOpen,
  Code2,
  Sparkles,
  Brain,
  ListTree,
  Box,
  Clock,
  RefreshCw,
}

export default function Learn() {
  const { getTopicProgress, getTotalCompleted } = useProgressStore()
  useScrollReveal()

  // Calculate overall progress
  const totalSubtopics = curriculum
    .filter((t) => !t.comingSoon)
    .reduce((sum, t) => sum + t.subtopics.length, 0)
  const completedCount = getTotalCompleted()

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-base)' }}>
      <Navbar />

      <main
        style={{
          maxWidth: 1000,
          margin: '0 auto',
          padding: '60px 24px 100px',
        }}
      >
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ marginBottom: 48 }}
        >
          <h1
            style={{
              fontSize: 'clamp(32px, 5vw, 48px)',
              fontWeight: 800,
              color: 'var(--text-primary)',
              marginBottom: 12,
              letterSpacing: '-0.02em',
            }}
          >
            JavaScript Fundamentals
          </h1>
          <p
            style={{
              fontSize: 18,
              color: 'var(--text-secondary)',
              maxWidth: 600,
              marginBottom: 24,
            }}
          >
            Master the concepts that trip up every developer coming from another
            language.
          </p>

          {/* Overall Progress */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              background: 'var(--bg-elevated)',
              padding: '16px 20px',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border)',
              display: 'inline-flex',
            }}
          >
            <div style={{ flex: 1 }}>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: 'var(--text-muted)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  marginBottom: 8,
                }}
              >
                Overall Progress
              </div>
              <div
                style={{
                  height: 6,
                  width: 200,
                  background: 'var(--bg-surface)',
                  borderRadius: 3,
                  overflow: 'hidden',
                  border: '1px solid var(--border)',
                }}
              >
                <motion.div
                  initial={{ width: 0 }}
                  animate={{
                    width: `${totalSubtopics > 0 ? (completedCount / totalSubtopics) * 100 : 0}%`,
                  }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                  style={{
                    height: '100%',
                    background: 'var(--primary)',
                    borderRadius: 3,
                  }}
                />
              </div>
            </div>
            <div
              style={{
                fontSize: 14,
                fontFamily: 'var(--font-mono)',
                color: 'var(--text-primary)',
                fontWeight: 600,
              }}
            >
              {completedCount} / {totalSubtopics}
            </div>
          </div>
        </motion.div>

        {/* Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 340px), 1fr))',
            gap: 24,
          }}
        >
          {curriculum.map((topic, i) => {
            const Icon = iconMap[topic.icon as string] || Code2
            const isAvailable = !topic.comingSoon
            const progress = isAvailable
              ? getTopicProgress(topic.subtopics.map((s) => s.id))
              : 0

            const content = (
              <Card
                variant={isAvailable ? 'glow' : 'default'}
                className={isAvailable ? 'glow-accent' : ''}
                style={{
                  height: '100%',
                  opacity: isAvailable ? 1 : 0.6,
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column',
                  overflow: 'hidden',
                  transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.3s',
                }}
              >
                {!isAvailable && (
                  <div style={{ position: 'absolute', top: 20, right: 20 }}>
                    <Badge variant="coming-soon">
                      <Lock size={12} /> Coming Soon
                    </Badge>
                  </div>
                )}

                {/* Card Header */}
                <div style={{ display: 'flex', gap: 16, marginBottom: 20 }}>
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 'var(--radius-md)',
                      background: isAvailable ? 'var(--primary-glow)' : 'var(--bg-elevated)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Icon
                      size={24}
                      style={{
                        color: isAvailable ? 'var(--primary)' : 'var(--text-muted)',
                      }}
                    />
                  </div>
                  <div style={{ flex: 1, paddingTop: 2 }}>
                    <h2
                      style={{
                        fontSize: 20,
                        fontWeight: 600,
                        color: 'var(--text-primary)',
                        marginBottom: 4,
                      }}
                    >
                      {topic.title}
                    </h2>
                    <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                      {topic.description}
                    </p>
                  </div>
                </div>

                {/* Card Footer */}
                <div
                  style={{
                    marginTop: 'auto',
                    paddingTop: 20,
                    borderTop: '1px solid var(--border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {topic.subtopics.slice(0, 3).map((sub) => (
                      <div
                        key={sub.id}
                        style={{
                          fontSize: 13,
                          color: 'var(--text-muted)',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 6,
                        }}
                      >
                        <span
                          style={{
                            width: 4,
                            height: 4,
                            borderRadius: '50%',
                            background: 'var(--border-bright)',
                          }}
                        />
                        {sub.title}
                      </div>
                    ))}
                    {topic.subtopics.length > 3 && (
                      <div
                        style={{
                          fontSize: 12,
                          color: 'var(--text-muted)',
                          fontStyle: 'italic',
                          paddingLeft: 10,
                        }}
                      >
                        + {topic.subtopics.length - 3} more
                      </div>
                    )}
                  </div>

                  {isAvailable && (
                    <ProgressRing percent={progress} size={44} strokeWidth={3} />
                  )}
                </div>
              </Card>
            )

            return (
              <motion.div
                key={topic.id}
                className="scroll-reveal"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                style={{ transitionDelay: `${i * 0.08}s` }}
                whileHover={isAvailable ? { y: -4, scale: 1.02 } : {}}
              >
                {isAvailable ? (
                  <Link
                    to={`/learn/js/${topic.id}`}
                    style={{ textDecoration: 'none', display: 'block', height: '100%' }}
                  >
                    {content}
                  </Link>
                ) : (
                  <div style={{ height: '100%' }}>{content}</div>
                )}
              </motion.div>
            )
          })}
        </div>
      </main>

      <Footer />
    </div>
  )
}
