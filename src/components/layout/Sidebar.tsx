import { Link, useParams } from 'react-router-dom'
import { ChevronRight, CheckCircle2, Lock, ChevronDown, Zap } from 'lucide-react'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useProgressStore } from '../../store/useProgressStore'
import type { Topic } from '../../data/types'

interface SidebarProps {
  topics: Topic[]
  isOpen: boolean
  onClose: () => void
}

export default function Sidebar({ topics, isOpen, onClose }: SidebarProps) {
  const { topicId, subtopicId } = useParams()
  const { completedSubtopics } = useProgressStore()
  const [expandedTopics, setExpandedTopics] = useState<Record<string, boolean>>(
    () => {
      const initial: Record<string, boolean> = {}
      topics.forEach((t) => {
        initial[t.id] = t.id === topicId
      })
      return initial
    }
  )

  const toggleTopic = (id: string) => {
    setExpandedTopics((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const activeTopics = topics.filter((t) => !t.comingSoon)
  const comingSoonTopics = topics.filter((t) => t.comingSoon)

  return (
    <>
      {/* Mobile overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="md:hidden"
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(0,0,0,0.5)',
              zIndex: 40,
            }}
          />
        )}
      </AnimatePresence>

      <nav
        aria-label="Course navigation"
        className={isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        style={{
          width: 280,
          minWidth: 280,
          height: 'calc(100vh - 64px)',
          position: 'fixed',
          left: 0,
          top: 64,
          background: 'var(--bg-surface)',
          borderRight: '1px solid var(--border)',
          overflowY: 'auto',
          zIndex: 45,
          transition: 'transform 0.3s ease',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Mini logo */}
        <div
          style={{
            padding: '20px 20px 16px',
            borderBottom: '1px solid var(--border)',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <Zap size={16} style={{ color: 'var(--primary)' }} />
          <span
            style={{
              fontSize: 13,
              fontWeight: 600,
              color: 'var(--text-secondary)',
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
            }}
          >
            JavaScript
          </span>
        </div>

        {/* Active topics */}
        <div style={{ flex: 1, padding: '8px 0' }}>
          {activeTopics.map((topic) => (
            <div key={topic.id}>
              {/* Topic header */}
              <button
                onClick={() => toggleTopic(topic.id)}
                style={{
                  width: '100%',
                  padding: '10px 20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  color: 'var(--text-primary)',
                  fontSize: 14,
                  fontWeight: 600,
                  textAlign: 'left',
                  transition: 'background 0.15s',
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = 'var(--bg-elevated)')
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = 'transparent')
                }
              >
                <span>{topic.title}</span>
                <motion.span
                  animate={{ rotate: expandedTopics[topic.id] ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronDown size={14} style={{ color: 'var(--text-muted)' }} />
                </motion.span>
              </button>

              {/* Subtopics */}
              <AnimatePresence>
                {expandedTopics[topic.id] && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    style={{ overflow: 'hidden' }}
                  >
                    {topic.subtopics.map((sub) => {
                      const isActive =
                        topicId === topic.id && subtopicId === sub.id
                      const isComplete = completedSubtopics[sub.id]

                      return (
                        <Link
                          key={sub.id}
                          to={`/learn/js/${topic.id}/${sub.id}`}
                          onClick={onClose}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 10,
                            padding: '8px 20px 8px 28px',
                            fontSize: 13,
                            textDecoration: 'none',
                            color: isActive
                              ? 'var(--text-primary)'
                              : 'var(--text-secondary)',
                            background: isActive
                              ? 'var(--primary-glow)'
                              : 'transparent',
                            borderLeft: isActive
                              ? '3px solid var(--primary)'
                              : '3px solid transparent',
                            transition: 'all 0.15s',
                          }}
                        >
                          {isComplete ? (
                            <CheckCircle2
                              size={14}
                              style={{ color: 'var(--success)', flexShrink: 0 }}
                            />
                          ) : (
                            <div
                              style={{
                                width: 14,
                                height: 14,
                                borderRadius: '50%',
                                border: '2px solid var(--border-bright)',
                                flexShrink: 0,
                              }}
                            />
                          )}
                          <span style={{ lineHeight: 1.3 }}>{sub.title}</span>
                        </Link>
                      )
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {/* Coming Soon section */}
        {comingSoonTopics.length > 0 && (
          <div
            style={{
              borderTop: '1px solid var(--border)',
              padding: '16px 20px',
            }}
          >
            <span
              style={{
                fontSize: 11,
                fontWeight: 600,
                color: 'var(--text-muted)',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
              }}
            >
              Coming Soon
            </span>
            {comingSoonTopics.map((topic) => (
              <div
                key={topic.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '8px 0',
                  color: 'var(--text-muted)',
                  fontSize: 13,
                  opacity: 0.5,
                }}
              >
                <Lock size={12} />
                <span>{topic.title}</span>
              </div>
            ))}
          </div>
        )}
      </nav>
    </>
  )
}
