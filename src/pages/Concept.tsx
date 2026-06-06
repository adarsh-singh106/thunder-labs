import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu } from 'lucide-react'

import { curriculum } from '../data/curriculum'
import type { Topic, Subtopic } from '../data/types'
import { useProgressStore } from '../store/useProgressStore'

import Navbar from '../components/layout/Navbar'
import Sidebar from '../components/layout/Sidebar'
import Breadcrumb from '../components/layout/Breadcrumb'
import PhaseNav from '../components/learn/PhaseNav'
import PhaseExplain from '../components/learn/PhaseExplain'
import PhaseTry from '../components/learn/PhaseTry'
import PhasePredict from '../components/learn/PhasePredict'

export default function Concept() {
  const { topicId, subtopicId } = useParams()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  
  // Phase state: 0=Explain, 1=Try, 2=Predict
  const [currentPhase, setCurrentPhase] = useState(0)
  const [completedPhases, setCompletedPhases] = useState([false, false, false])

  const { completedSubtopics } = useProgressStore()

  // Find current topic and subtopic
  const topic = curriculum.find((t) => t.id === topicId)
  
  // Handle missing subtopicId (redirect to first incomplete or first)
  useEffect(() => {
    if (topic && !subtopicId) {
      const firstIncomplete = topic.subtopics.find(s => !completedSubtopics[s.id])
      const targetId = firstIncomplete ? firstIncomplete.id : topic.subtopics[0]?.id
      if (targetId) {
        navigate(`/learn/js/${topic.id}/${targetId}`, { replace: true })
      }
    }
  }, [topic, subtopicId, completedSubtopics, navigate])

  const subtopic = topic?.subtopics.find((s) => s.id === subtopicId)

  // Reset phase when subtopic changes
  useEffect(() => {
    setCurrentPhase(0)
    // If subtopic is already complete, mark all phases complete
    if (subtopic && completedSubtopics[subtopic.id]) {
      setCompletedPhases([true, true, true])
    } else {
      setCompletedPhases([false, false, false])
    }
  }, [subtopicId, subtopic, completedSubtopics])

  if (!topic || !subtopic) {
    return null // Could add a nice 404 here
  }

  const handlePhaseChange = (newPhase: number) => {
    // Soft enforce: warn but allow skipping
    if (newPhase > currentPhase && !completedPhases[currentPhase]) {
      // Optional: Add a toast notification here
      console.log('You should complete the current phase first!')
    }
    setCurrentPhase(newPhase)
  }

  const handlePhaseComplete = (phaseIndex: number) => {
    setCompletedPhases((prev) => {
      const next = [...prev]
      next[phaseIndex] = true
      return next
    })
    if (phaseIndex < 2) {
      setCurrentPhase(phaseIndex + 1)
    }
  }

  const handleNextSubtopic = () => {
    const currentIndex = topic.subtopics.findIndex((s) => s.id === subtopic.id)
    if (currentIndex < topic.subtopics.length - 1) {
      // Next subtopic in same topic
      navigate(`/learn/js/${topic.id}/${topic.subtopics[currentIndex + 1].id}`)
    } else {
      // Find next available topic
      const currentTopicIndex = curriculum.findIndex((t) => t.id === topic.id)
      const nextTopic = curriculum.slice(currentTopicIndex + 1).find(t => !t.comingSoon)
      if (nextTopic && nextTopic.subtopics.length > 0) {
        navigate(`/learn/js/${nextTopic.id}/${nextTopic.subtopics[0].id}`)
      } else {
        // End of curriculum
        navigate('/learn')
      }
    }
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-base)', display: 'flex', flexDirection: 'column' }}>
      <Navbar />

      <div style={{ display: 'flex', flex: 1, position: 'relative' }}>
        <Sidebar 
          topics={curriculum} 
          isOpen={sidebarOpen} 
          onClose={() => setSidebarOpen(false)} 
        />

        {/* Main Content Area */}
        <main
          style={{
            flex: 1,
            marginLeft: 0,
            padding: '0 24px 100px',
            maxWidth: 800,
            width: '100%',
          }}
          className="md:ml-[280px]" // Push past sidebar on desktop
        >
          {/* Mobile sidebar toggle */}
          <button
            onClick={() => setSidebarOpen(true)}
            className="md:hidden"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '12px 0',
              color: 'var(--text-secondary)',
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              fontSize: 14,
            }}
          >
            <Menu size={16} /> Menu
          </button>

          <Breadcrumb
            items={[
              { label: 'Home', to: '/' },
              { label: 'JavaScript', to: '/learn' },
              { label: topic.title },
              { label: subtopic.title },
            ]}
          />

          <motion.div
            key={subtopic.id} // Re-animate when subtopic changes
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <h1
              style={{
                fontSize: 'clamp(28px, 4vw, 36px)',
                fontWeight: 700,
                color: 'var(--text-primary)',
                marginTop: 16,
                marginBottom: 32,
                lineHeight: 1.2,
              }}
            >
              {subtopic.title}
            </h1>

            <PhaseNav
              currentPhase={currentPhase}
              onPhaseChange={handlePhaseChange}
              completedPhases={completedPhases}
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={currentPhase}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                {currentPhase === 0 && subtopic.phases[0] && (
                  <PhaseExplain 
                    phase={subtopic.phases[0]} 
                    onNext={() => handlePhaseComplete(0)} 
                  />
                )}
                {currentPhase === 1 && subtopic.phases[1] && (
                  <PhaseTry 
                    phase={subtopic.phases[1]} 
                    onNext={() => handlePhaseComplete(1)} 
                  />
                )}
                {currentPhase === 2 && subtopic.phases[2] && (
                  <PhasePredict 
                    phase={subtopic.phases[2]} 
                    subtopicId={subtopic.id}
                    onNext={handleNextSubtopic} 
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </main>
      </div>
    </div>
  )
}
