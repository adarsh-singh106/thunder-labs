import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, Pause, RotateCcw, FastForward, PlayCircle } from 'lucide-react'
import { useSound } from '../../hooks/useSound'

interface Frame {
  id: string
  label: string
  type: 'sync' | 'async' | 'microtask' | 'macrotask'
  code: string
  duration?: number
}

interface LogEntry {
  id: string
  text: string
  color: string
}

const SNIPPETS = [
  {
    id: 'basic',
    title: 'Basic Timeout',
    code: `console.log("Start");

setTimeout(() => {
  console.log("Timeout");
}, 0);

console.log("End");`,
    sequence: [
      { action: 'push_stack', frame: { id: 's1', label: 'console.log("Start")', type: 'sync', code: 'console.log("Start")' } },
      { action: 'log', text: 'Start', color: 'var(--text-primary)' },
      { action: 'pop_stack', id: 's1' },
      
      { action: 'push_stack', frame: { id: 's2', label: 'setTimeout(...)', type: 'async', code: 'setTimeout(...)' } },
      { action: 'push_webapi', frame: { id: 'w1', label: 'Timer (0ms)', type: 'async', code: '() => console.log("Timeout")' } },
      { action: 'pop_stack', id: 's2' },
      
      { action: 'push_stack', frame: { id: 's3', label: 'console.log("End")', type: 'sync', code: 'console.log("End")' } },
      { action: 'log', text: 'End', color: 'var(--text-primary)' },
      { action: 'pop_stack', id: 's3' },
      
      { action: 'move_webapi_to_task', id: 'w1', newId: 't1' },
      { action: 'event_loop_tick' },
      
      { action: 'move_task_to_stack', id: 't1', newId: 's4', label: 'Callback' },
      { action: 'push_stack', frame: { id: 's5', label: 'console.log("Timeout")', type: 'sync', code: 'console.log("Timeout")' } },
      { action: 'log', text: 'Timeout', color: 'var(--warning)' },
      { action: 'pop_stack', id: 's5' },
      { action: 'pop_stack', id: 's4' },
    ]
  },
  {
    id: 'promise',
    title: 'Promises vs Timeouts',
    code: `console.log("Start");

setTimeout(() => console.log("Timeout"), 0);
Promise.resolve().then(() => console.log("Promise"));

console.log("End");`,
    sequence: [
      { action: 'push_stack', frame: { id: 's1', label: 'console.log("Start")', type: 'sync', code: '' } },
      { action: 'log', text: 'Start', color: 'var(--text-primary)' },
      { action: 'pop_stack', id: 's1' },
      
      { action: 'push_stack', frame: { id: 's2', label: 'setTimeout(...)', type: 'async', code: '' } },
      { action: 'push_webapi', frame: { id: 'w1', label: 'Timer (0ms)', type: 'async', code: '' } },
      { action: 'pop_stack', id: 's2' },
      
      { action: 'push_stack', frame: { id: 's3', label: 'Promise.resolve()', type: 'sync', code: '' } },
      { action: 'push_microtask', frame: { id: 'm1', label: 'Promise .then()', type: 'microtask', code: '' } },
      { action: 'pop_stack', id: 's3' },
      
      { action: 'push_stack', frame: { id: 's4', label: 'console.log("End")', type: 'sync', code: '' } },
      { action: 'log', text: 'End', color: 'var(--text-primary)' },
      { action: 'pop_stack', id: 's4' },
      
      { action: 'move_webapi_to_task', id: 'w1', newId: 't1' },
      
      // Microtasks go first
      { action: 'event_loop_tick' },
      { action: 'move_microtask_to_stack', id: 'm1', newId: 's5', label: 'Promise Callback' },
      { action: 'push_stack', frame: { id: 's6', label: 'console.log("Promise")', type: 'sync', code: '' } },
      { action: 'log', text: 'Promise', color: 'var(--success)' },
      { action: 'pop_stack', id: 's6' },
      { action: 'pop_stack', id: 's5' },
      
      // Then tasks
      { action: 'event_loop_tick' },
      { action: 'move_task_to_stack', id: 't1', newId: 's7', label: 'Timeout Callback' },
      { action: 'push_stack', frame: { id: 's8', label: 'console.log("Timeout")', type: 'sync', code: '' } },
      { action: 'log', text: 'Timeout', color: 'var(--warning)' },
      { action: 'pop_stack', id: 's8' },
      { action: 'pop_stack', id: 's7' },
    ]
  }
]

export default function EventLoopSandbox() {
  const [activeSnippet, setActiveSnippet] = useState(SNIPPETS[0])
  const [isPlaying, setIsPlaying] = useState(false)
  const [speed, setSpeed] = useState(1000)
  const [stepIndex, setStepIndex] = useState(-1)
  
  const [callStack, setCallStack] = useState<Frame[]>([])
  const [webApis, setWebApis] = useState<Frame[]>([])
  const [taskQueue, setTaskQueue] = useState<Frame[]>([])
  const [microtaskQueue, setMicrotaskQueue] = useState<Frame[]>([])
  const [consoleLogs, setConsoleLogs] = useState<LogEntry[]>([])
  const [loopRotation, setLoopRotation] = useState(0)

  const { playSound } = useSound()

  const reset = useCallback(() => {
    playSound('pop')
    setCallStack([])
    setWebApis([])
    setTaskQueue([])
    setMicrotaskQueue([])
    setConsoleLogs([])
    setStepIndex(-1)
    setIsPlaying(false)
  }, [playSound])

  const processStep = useCallback((step: any) => {
    switch (step.action) {
      case 'push_stack':
        playSound('tick')
        setCallStack(prev => [...prev, step.frame])
        break
      case 'pop_stack':
        playSound('tick')
        setCallStack(prev => prev.filter(f => f.id !== step.id))
        break
      case 'push_webapi':
        playSound('pop')
        setWebApis(prev => [...prev, step.frame])
        break
      case 'push_microtask':
        playSound('pop')
        setMicrotaskQueue(prev => [...prev, step.frame])
        break
      case 'move_webapi_to_task':
        playSound('pop')
        setWebApis(prev => {
          const item = prev.find(f => f.id === step.id)
          if (item) setTaskQueue(q => [...q, { ...item, id: step.newId }])
          return prev.filter(f => f.id !== step.id)
        })
        break
      case 'move_task_to_stack':
        playSound('tick')
        setTaskQueue(prev => {
          const item = prev.find(f => f.id === step.id)
          if (item) setCallStack(s => [...s, { ...item, id: step.newId, label: step.label }])
          return prev.filter(f => f.id !== step.id)
        })
        break
      case 'move_microtask_to_stack':
        playSound('tick')
        setMicrotaskQueue(prev => {
          const item = prev.find(f => f.id === step.id)
          if (item) setCallStack(s => [...s, { ...item, id: step.newId, label: step.label }])
          return prev.filter(f => f.id !== step.id)
        })
        break
      case 'log':
        setConsoleLogs(prev => [...prev, { id: Math.random().toString(), text: step.text, color: step.color }])
        break
      case 'event_loop_tick':
        setLoopRotation(r => r + 360)
        break
    }
  }, [playSound])

  useEffect(() => {
    if (!isPlaying) return
    
    const seq = activeSnippet.sequence
    if (stepIndex >= seq.length - 1) {
      setIsPlaying(false)
      playSound('success')
      return
    }

    const timer = setTimeout(() => {
      const nextStep = stepIndex + 1
      processStep(seq[nextStep])
      setStepIndex(nextStep)
    }, speed)

    return () => clearTimeout(timer)
  }, [isPlaying, stepIndex, activeSnippet, speed, processStep, playSound])

  const togglePlay = () => {
    if (stepIndex >= activeSnippet.sequence.length - 1) {
      reset()
    }
    playSound('pop')
    setIsPlaying(p => !p)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, width: '100%' }}>
      {/* Header controls */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--bg-elevated)', padding: '12px 16px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', gap: 8 }}>
          {SNIPPETS.map(snippet => (
            <button
              key={snippet.id}
              onClick={() => {
                setActiveSnippet(snippet)
                reset()
              }}
              style={{
                padding: '6px 12px',
                background: activeSnippet.id === snippet.id ? 'var(--primary)' : 'transparent',
                color: activeSnippet.id === snippet.id ? '#fff' : 'var(--text-secondary)',
                border: `1px solid ${activeSnippet.id === snippet.id ? 'var(--primary)' : 'var(--border)'}`,
                borderRadius: '6px',
                fontSize: 13,
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              {snippet.title}
            </button>
          ))}
        </div>
        
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <button onClick={togglePlay} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 12px', background: isPlaying ? 'var(--warning)' : 'var(--success)', color: '#fff', border: 'none', borderRadius: '6px', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>
            {isPlaying ? <Pause size={14} /> : <Play size={14} />} {isPlaying ? 'Pause' : 'Play'}
          </button>
          <button onClick={reset} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 12px', background: 'transparent', color: 'var(--text-primary)', border: '1px solid var(--border)', borderRadius: '6px', fontSize: 13, cursor: 'pointer' }}>
            <RotateCcw size={14} /> Reset
          </button>
          <button onClick={() => setSpeed(s => s === 1000 ? 500 : s === 500 ? 200 : 1000)} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 12px', background: 'transparent', color: 'var(--accent)', border: '1px solid var(--border)', borderRadius: '6px', fontSize: 13, cursor: 'pointer', width: 90, justifyContent: 'center' }}>
            <FastForward size={14} /> {speed === 1000 ? '1x' : speed === 500 ? '2x' : '4x'}
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 16, height: 400 }}>
        {/* Left Col: Code & Console */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Code */}
          <div style={{ flex: 1, background: 'var(--code-bg)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', padding: 16, position: 'relative', overflow: 'hidden' }}>
            <div style={{ color: 'var(--text-muted)', fontSize: 11, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12 }}>Code</div>
            <pre style={{ margin: 0, color: 'var(--text-primary)', fontSize: 13, fontFamily: 'var(--font-mono)', lineHeight: 1.6 }}>
              {activeSnippet.code}
            </pre>
          </div>
          {/* Console */}
          <div style={{ height: 120, background: '#0a0a0a', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', padding: 16, display: 'flex', flexDirection: 'column' }}>
             <div style={{ color: 'var(--text-muted)', fontSize: 11, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>Console Output</div>
             <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 4 }}>
               <AnimatePresence>
                 {consoleLogs.map(log => (
                   <motion.div key={log.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} style={{ color: log.color, fontSize: 13, fontFamily: 'var(--font-mono)' }}>
                     › {log.text}
                   </motion.div>
                 ))}
               </AnimatePresence>
             </div>
          </div>
        </div>

        {/* Right Col: The Engine */}
        <div style={{ flex: 2, background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', position: 'relative', padding: 20, display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: '1fr 1fr', gap: 20 }}>
          
          {/* Call Stack */}
          <div style={{ border: '2px dashed var(--primary)', borderRadius: 'var(--radius-md)', padding: 12, display: 'flex', flexDirection: 'column', background: 'rgba(99, 102, 241, 0.05)' }}>
            <div style={{ color: 'var(--primary)', fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>Call Stack</div>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column-reverse', gap: 8 }}>
              <AnimatePresence>
                {callStack.map(frame => (
                  <motion.div key={frame.id} initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: 20 }} style={{ background: 'var(--primary)', color: '#fff', padding: '8px 12px', borderRadius: 6, fontSize: 13, fontFamily: 'var(--font-mono)', fontWeight: 600, boxShadow: '0 4px 12px var(--primary-glow)' }}>
                    {frame.label}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          {/* Web APIs */}
          <div style={{ border: '2px dashed var(--warning)', borderRadius: 'var(--radius-md)', padding: 12, display: 'flex', flexDirection: 'column', background: 'rgba(245, 158, 11, 0.05)' }}>
            <div style={{ color: 'var(--warning)', fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>Web APIs (Browser)</div>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
              <AnimatePresence>
                {webApis.map(frame => (
                  <motion.div key={frame.id} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} style={{ background: 'var(--warning)', color: '#000', padding: '8px 12px', borderRadius: 6, fontSize: 13, fontFamily: 'var(--font-mono)', fontWeight: 600 }}>
                    {frame.label}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          {/* Microtask Queue */}
          <div style={{ border: '2px dashed var(--success)', borderRadius: 'var(--radius-md)', padding: 12, display: 'flex', flexDirection: 'column', background: 'rgba(16, 185, 129, 0.05)' }}>
            <div style={{ color: 'var(--success)', fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>Microtask Queue</div>
            <div style={{ flex: 1, display: 'flex', gap: 8, alignItems: 'center' }}>
              <AnimatePresence>
                {microtaskQueue.map(frame => (
                  <motion.div key={frame.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, y: -20 }} style={{ background: 'var(--success)', color: '#fff', padding: '8px 12px', borderRadius: 6, fontSize: 13, fontFamily: 'var(--font-mono)', fontWeight: 600 }}>
                    {frame.label}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          {/* Task (Macro) Queue */}
          <div style={{ border: '2px dashed var(--accent)', borderRadius: 'var(--radius-md)', padding: 12, display: 'flex', flexDirection: 'column', background: 'rgba(167, 139, 250, 0.05)' }}>
            <div style={{ color: 'var(--accent)', fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>Task Queue (Macrotasks)</div>
            <div style={{ flex: 1, display: 'flex', gap: 8, alignItems: 'center' }}>
              <AnimatePresence>
                {taskQueue.map(frame => (
                  <motion.div key={frame.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, y: -20 }} style={{ background: 'var(--accent)', color: '#fff', padding: '8px 12px', borderRadius: 6, fontSize: 13, fontFamily: 'var(--font-mono)', fontWeight: 600 }}>
                    {frame.label}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          {/* Center Event Loop Gear */}
          <motion.div 
            animate={{ rotate: loopRotation }}
            transition={{ type: 'spring', stiffness: 50, damping: 15 }}
            style={{ position: 'absolute', top: '50%', left: '50%', x: '-50%', y: '-50%', width: 64, height: 64, background: 'var(--bg-elevated)', borderRadius: '50%', border: '4px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 20px rgba(0,0,0,0.2)', zIndex: 10 }}
          >
            <RotateCcw size={32} style={{ color: 'var(--text-muted)' }} />
          </motion.div>

        </div>
      </div>
    </div>
  )
}
