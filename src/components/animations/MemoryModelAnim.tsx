import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, RotateCcw, SkipForward, Footprints } from 'lucide-react';
import { useSound } from '../../hooks/useSound';

const TOTAL_STEPS = 8;
const STEP_INTERVAL = 2500; // Slower interval so user can read

interface StackSlot {
  label: string;
  value: string;
  color: string;
  id: string;
}

interface HeapObj {
  id: string;
  label: string;
  props: { key: string; value: string }[];
  x: number;
  y: number;
}

interface Arrow {
  fromId: string;
  toId: string;
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
}

interface StepData {
  stack: StackSlot[];
  heap: HeapObj[];
  arrows: Arrow[];
  caption: string;
  codeLine: string;
}

const steps: StepData[] = [
  {
    stack: [],
    heap: [],
    arrows: [],
    caption: 'Memory is divided into Stack (fast, fixed-size) and Heap (dynamic).',
    codeLine: '// Stack & Heap — empty',
  },
  {
    stack: [{ label: 'a', value: '5', color: 'var(--primary)', id: 'a' }],
    heap: [],
    arrows: [],
    caption: 'Primitive value 5 is stored directly on the Stack.',
    codeLine: 'let a = 5;',
  },
  {
    stack: [
      { label: 'a', value: '5', color: 'var(--primary)', id: 'a' },
      { label: 'b', value: '5', color: 'var(--accent)', id: 'b' },
    ],
    heap: [],
    arrows: [],
    caption: 'b gets its own COPY of the value. Two independent slots.',
    codeLine: 'let b = a;',
  },
  {
    stack: [
      { label: 'a', value: '5', color: 'var(--primary)', id: 'a' },
      { label: 'b', value: '20', color: 'var(--warning)', id: 'b' },
    ],
    heap: [],
    arrows: [],
    caption: 'Changing b does NOT affect a — they are independent copies.',
    codeLine: 'b = 20;  // a is still 5!',
  },
  {
    stack: [],
    heap: [],
    arrows: [],
    caption: 'Now let\'s see how Objects (reference types) behave…',
    codeLine: '// --- Reference Types ---',
  },
  {
    stack: [{ label: 'obj1', value: '→ 0x3F', color: 'var(--success)', id: 'obj1' }],
    heap: [{ id: 'heap1', label: '{ x: 10 }', props: [{ key: 'x', value: '10' }], x: 530, y: 100 }],
    arrows: [{ fromId: 'obj1', toId: 'heap1', fromX: 295, fromY: 135, toX: 530, toY: 130 }],
    caption: 'obj1 stores a REFERENCE (pointer) to the object on the Heap.',
    codeLine: 'let obj1 = { x: 10 };',
  },
  {
    stack: [
      { label: 'obj1', value: '→ 0x3F', color: 'var(--success)', id: 'obj1' },
      { label: 'obj2', value: '→ 0x3F', color: 'var(--accent)', id: 'obj2' },
    ],
    heap: [{ id: 'heap1', label: '{ x: 10 }', props: [{ key: 'x', value: '10' }], x: 530, y: 100 }],
    arrows: [
      { fromId: 'obj1', toId: 'heap1', fromX: 295, fromY: 135, toX: 530, toY: 120 },
      { fromId: 'obj2', toId: 'heap1', fromX: 295, fromY: 195, toX: 530, toY: 155 },
    ],
    caption: 'obj2 copies the REFERENCE, not the object. Both point to the same Heap object!',
    codeLine: 'let obj2 = obj1;',
  },
  {
    stack: [
      { label: 'obj1', value: '→ 0x3F', color: 'var(--success)', id: 'obj1' },
      { label: 'obj2', value: '→ 0x3F', color: 'var(--accent)', id: 'obj2' },
    ],
    heap: [{ id: 'heap1', label: '{ x: 99 }', props: [{ key: 'x', value: '99' }], x: 530, y: 100 }],
    arrows: [
      { fromId: 'obj1', toId: 'heap1', fromX: 295, fromY: 135, toX: 530, toY: 120 },
      { fromId: 'obj2', toId: 'heap1', fromX: 295, fromY: 195, toX: 530, toY: 155 },
    ],
    caption: 'Mutating via obj2 changes the shared object — obj1.x is also 99!',
    codeLine: 'obj2.x = 99;  // obj1.x is also 99!',
  },
];

const springTransition = { type: 'spring' as const, stiffness: 300, damping: 20, mass: 0.8 };
const fadeIn = { initial: { opacity: 0, scale: 0.9, y: 10 }, animate: { opacity: 1, scale: 1, y: 0 }, exit: { opacity: 0, scale: 0.9, y: -10 }, transition: springTransition };

export default function MemoryModelAnim() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isStepMode, setIsStepMode] = useState(false);
  
  const { playSound } = useSound();

  const advance = useCallback(() => {
    setCurrentStep((s) => {
      if (s >= TOTAL_STEPS - 1) {
        setIsPlaying(false);
        playSound('success');
        return s;
      }
      playSound('tick');
      return s + 1;
    });
  }, [playSound]);

  useEffect(() => {
    if (!isPlaying || isStepMode) return;
    const id = setInterval(advance, STEP_INTERVAL);
    return () => clearInterval(id);
  }, [isPlaying, isStepMode, advance]);

  const replay = () => {
    playSound('pop');
    setCurrentStep(0);
    setIsPlaying(false);
  };

  const togglePlay = () => {
    playSound('pop');
    if (currentStep >= TOTAL_STEPS - 1) {
      setCurrentStep(0);
    }
    setIsPlaying((p) => !p);
  };

  const nextStep = () => {
    if (currentStep < TOTAL_STEPS - 1) {
      playSound('tick');
      setCurrentStep((s) => s + 1);
      if (currentStep + 1 === TOTAL_STEPS - 1) {
        setTimeout(() => playSound('success'), 300);
      }
    }
  };

  const step = steps[currentStep];

  const btnStyle = (active?: boolean): React.CSSProperties => ({
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '10px 16px',
    background: active ? 'var(--primary)' : 'var(--bg-elevated)',
    color: active ? '#fff' : 'var(--text-primary)',
    border: active ? '1px solid var(--primary)' : '1px solid var(--border)',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: 600,
    boxShadow: active ? '0 0 15px var(--primary-glow)' : 'none',
    transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '100%' }}>
      
      {/* SVG Visualization */}
      <div style={{ position: 'relative', background: 'var(--code-bg)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', overflow: 'hidden', boxShadow: 'inset 0 4px 20px rgba(0,0,0,0.05)' }}>
        
        {/* Floating Code Line Overlay */}
        <div style={{ position: 'absolute', top: 16, left: 16, background: '#1e1e1e', padding: '8px 16px', borderRadius: '8px', border: '1px solid #333', boxShadow: '0 4px 12px rgba(0,0,0,0.2)', zIndex: 10 }}>
          <code style={{ color: '#ce9178', fontFamily: 'var(--font-mono)', fontSize: '15px', fontWeight: 600 }}>
            {step.codeLine}
          </code>
        </div>

        <svg viewBox="0 0 800 450" style={{ width: '100%', height: 'auto', display: 'block' }}>
          {/* Stack region */}
          <motion.rect x={40} y={70} width={260} height={340} rx={16} fill="var(--bg-surface)" stroke="var(--border)" strokeWidth={2} strokeDasharray="8 4" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8, ease: "easeInOut" }} />
          <text x={170} y={55} textAnchor="middle" fill="var(--text-muted)" fontSize={18} fontWeight={800} letterSpacing="2px" fontFamily="var(--font-sans)">STACK</text>

          {/* Heap region */}
          <motion.rect x={490} y={70} width={270} height={340} rx={16} fill="var(--bg-surface)" stroke="var(--border)" strokeWidth={2} strokeDasharray="8 4" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8, ease: "easeInOut" }} />
          <text x={625} y={55} textAnchor="middle" fill="var(--text-muted)" fontSize={18} fontWeight={800} letterSpacing="2px" fontFamily="var(--font-sans)">HEAP</text>

          {/* Stack slots */}
          <AnimatePresence mode="popLayout">
            {step.stack.map((slot, i) => {
              const y = 100 + i * 70;
              return (
                <motion.g key={slot.id + '-' + slot.value} {...fadeIn}>
                  <motion.rect x={60} y={y} width={220} height={56} rx={10} fill="var(--bg-elevated)" stroke={slot.color} strokeWidth={2} />
                  <motion.rect x={60} y={y} width={50} height={56} rx={10} fill={slot.color} style={{ opacity: 0.15 }} />
                  <motion.text x={85} y={y + 34} fill={slot.color} fontSize={16} fontWeight={800} fontFamily="var(--font-mono)">
                    {slot.label}
                  </motion.text>
                  <motion.text x={180} y={y + 34} textAnchor="middle" fill="var(--text-primary)" fontSize={16} fontWeight={600} fontFamily="var(--font-mono)">
                    {slot.value}
                  </motion.text>
                </motion.g>
              );
            })}
          </AnimatePresence>

          {/* Heap objects */}
          <AnimatePresence mode="popLayout">
            {step.heap.map((obj) => (
              <motion.g key={obj.id} {...fadeIn}>
                <motion.rect x={obj.x} y={obj.y} width={200} height={90} rx={12} fill="var(--bg-elevated)" stroke="var(--success)" strokeWidth={2} />
                <motion.rect x={obj.x} y={obj.y} width={200} height={90} rx={12} fill="none" stroke="var(--success)" strokeWidth={1} style={{ filter: 'blur(8px)' }} animate={{ opacity: [0.2, 0.5, 0.2] }} transition={{ repeat: Infinity, duration: 2.5 }} />
                <text x={obj.x + 100} y={obj.y + 35} textAnchor="middle" fill="var(--text-primary)" fontSize={16} fontWeight={800} fontFamily="var(--font-mono)">
                  {obj.label}
                </text>
                {obj.props.map((p, pi) => (
                  <text key={pi} x={obj.x + 100} y={obj.y + 65 + pi * 22} textAnchor="middle" fill="var(--text-secondary)" fontSize={14} fontWeight={600} fontFamily="var(--font-mono)">
                    {p.key}: <tspan fill="var(--success)">{p.value}</tspan>
                  </text>
                ))}
              </motion.g>
            ))}
          </AnimatePresence>

          {/* Arrows */}
          <defs>
            <marker id="arrowhead" markerWidth={12} markerHeight={10} refX={10} refY={5} orient="auto">
              <path d="M0,0 L12,5 L0,10 Z" fill="var(--accent)" />
            </marker>
          </defs>
          <AnimatePresence>
            {step.arrows.map((a, i) => (
              <motion.path key={a.fromId + '-' + i} d={`M ${a.fromX} ${a.fromY} Q ${(a.fromX + a.toX)/2} ${a.fromY - 40} ${a.toX} ${a.toY}`} fill="none" stroke="var(--accent)" strokeWidth={3} strokeDasharray="8 4" markerEnd="url(#arrowhead)" initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }} />
            ))}
          </AnimatePresence>

          {/* Step indicator inside SVG */}
          <text x={780} y={430} textAnchor="end" fill="var(--text-muted)" fontSize={14} fontWeight={700} fontFamily="var(--font-sans)">
            Step {currentStep + 1} of {TOTAL_STEPS}
          </text>
        </svg>

        {/* Floating Caption Overlay - Cinematic Style */}
        <div style={{ position: 'absolute', bottom: 24, left: '50%', transform: 'translateX(-50%)', width: '90%', maxWidth: 600, pointerEvents: 'none' }}>
          <AnimatePresence mode="wait">
            <motion.div key={currentStep} initial={{ opacity: 0, y: 20, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -20, scale: 0.95 }} transition={{ type: 'spring', stiffness: 400, damping: 30 }} style={{ padding: '16px 24px', background: 'rgba(15, 23, 42, 0.85)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 10px 30px rgba(0,0,0,0.3)', textAlign: 'center' }}>
              <p style={{ margin: 0, fontSize: '16px', fontWeight: 600, color: '#f8fafc', lineHeight: 1.5 }}>
                {step.caption}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Controls Area */}
      <div style={{ display: 'flex', gap: '12px', padding: '16px', background: 'var(--bg-surface)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border)', flexWrap: 'wrap', justifyContent: 'center' }}>
        <button onClick={togglePlay} style={btnStyle(isPlaying)}>
          {isPlaying ? <Pause size={18} /> : <Play size={18} />}
          {isPlaying ? 'Pause Animation' : 'Play Animation'}
        </button>
        <button onClick={replay} style={btnStyle()}>
          <RotateCcw size={18} /> Replay
        </button>
        <div style={{ width: 1, background: 'var(--border)', margin: '0 4px' }} />
        <button onClick={() => { playSound('pop'); setIsStepMode((m) => !m); }} style={btnStyle(isStepMode)}>
          <Footprints size={18} /> {isStepMode ? 'Exit Step Mode' : 'Step-by-Step Mode'}
        </button>
        {isStepMode && (
          <motion.button initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} onClick={nextStep} style={btnStyle(true)} disabled={currentStep >= TOTAL_STEPS - 1}>
            Next Step <SkipForward size={18} />
          </motion.button>
        )}
      </div>
    </div>
  );
}
