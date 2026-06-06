import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, RotateCcw, SkipForward, Footprints } from 'lucide-react';

const TOTAL_STEPS = 8;
const STEP_INTERVAL = 1800;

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

const springTransition = { type: 'spring' as const, stiffness: 260, damping: 24 };
const fadeIn = { initial: { opacity: 0, scale: 0.85 }, animate: { opacity: 1, scale: 1 }, exit: { opacity: 0, scale: 0.8 }, transition: springTransition };

export default function MemoryModelAnim() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isStepMode, setIsStepMode] = useState(false);

  const advance = useCallback(() => {
    setCurrentStep((s) => {
      if (s >= TOTAL_STEPS - 1) {
        setIsPlaying(false);
        return s;
      }
      return s + 1;
    });
  }, []);

  useEffect(() => {
    if (!isPlaying || isStepMode) return;
    const id = setInterval(advance, STEP_INTERVAL);
    return () => clearInterval(id);
  }, [isPlaying, isStepMode, advance]);

  const replay = () => {
    setCurrentStep(0);
    setIsPlaying(false);
  };

  const togglePlay = () => {
    if (currentStep >= TOTAL_STEPS - 1) {
      setCurrentStep(0);
    }
    setIsPlaying((p) => !p);
  };

  const nextStep = () => {
    if (currentStep < TOTAL_STEPS - 1) setCurrentStep((s) => s + 1);
  };

  const step = steps[currentStep];

  const btnStyle = (active?: boolean): React.CSSProperties => ({
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    padding: '8px 14px',
    background: active ? 'var(--primary)' : 'var(--bg-surface)',
    color: 'var(--text-primary)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-sm)',
    cursor: 'pointer',
    fontSize: '13px',
    fontFamily: 'var(--font-mono, monospace)',
    transition: 'background 0.2s',
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '100%' }}>
      {/* Caption & Code */}
      <div style={{ padding: '10px 16px', background: 'var(--code-bg)', border: '1px solid var(--code-border, var(--border))', borderRadius: 'var(--radius-md)', fontFamily: 'var(--font-mono, monospace)', fontSize: '14px', color: 'var(--accent)' }}>
        <code>{step.codeLine}</code>
      </div>

      {/* SVG Visualization */}
      <div style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
        <svg viewBox="0 0 800 400" style={{ width: '100%', height: 'auto', display: 'block' }}>
          {/* Stack region */}
          <motion.rect x={40} y={30} width={260} height={340} rx={12} fill="none" stroke="var(--border)" strokeWidth={2} strokeDasharray="8 4" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6 }} />
          <text x={170} y={60} textAnchor="middle" fill="var(--text-secondary)" fontSize={16} fontWeight={700} fontFamily="var(--font-mono, monospace)">STACK</text>

          {/* Heap region */}
          <motion.rect x={490} y={30} width={270} height={340} rx={12} fill="none" stroke="var(--border)" strokeWidth={2} strokeDasharray="8 4" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6 }} />
          <text x={625} y={60} textAnchor="middle" fill="var(--text-secondary)" fontSize={16} fontWeight={700} fontFamily="var(--font-mono, monospace)">HEAP</text>

          {/* Stack slots */}
          <AnimatePresence mode="popLayout">
            {step.stack.map((slot, i) => {
              const y = 85 + i * 65;
              return (
                <motion.g key={slot.id + '-' + slot.value} {...fadeIn}>
                  <motion.rect x={60} y={y} width={220} height={50} rx={8} fill="var(--bg-elevated)" stroke={slot.color} strokeWidth={2.5} initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={springTransition} />
                  <motion.text x={90} y={y + 30} fill={slot.color} fontSize={15} fontWeight={700} fontFamily="var(--font-mono, monospace)" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}>
                    {slot.label}
                  </motion.text>
                  <motion.text x={200} y={y + 30} textAnchor="middle" fill="var(--text-primary)" fontSize={15} fontFamily="var(--font-mono, monospace)" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }}>
                    {slot.value}
                  </motion.text>
                </motion.g>
              );
            })}
          </AnimatePresence>

          {/* Heap objects */}
          <AnimatePresence mode="popLayout">
            {step.heap.map((obj) => (
              <motion.g key={obj.id} initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.7 }} transition={springTransition}>
                <motion.rect x={obj.x} y={obj.y} width={200} height={80} rx={10} fill="var(--bg-elevated)" stroke="var(--success)" strokeWidth={2.5} />
                {/* Subtle glow */}
                <motion.rect x={obj.x} y={obj.y} width={200} height={80} rx={10} fill="none" stroke="var(--success)" strokeWidth={1} style={{ filter: 'blur(6px)' }} animate={{ opacity: [0.3, 0.7, 0.3] }} transition={{ repeat: Infinity, duration: 2 }} />
                <text x={obj.x + 100} y={obj.y + 30} textAnchor="middle" fill="var(--text-primary)" fontSize={14} fontWeight={700} fontFamily="var(--font-mono, monospace)">
                  {obj.label}
                </text>
                {obj.props.map((p, pi) => (
                  <text key={pi} x={obj.x + 100} y={obj.y + 55 + pi * 20} textAnchor="middle" fill="var(--text-secondary)" fontSize={13} fontFamily="var(--font-mono, monospace)">
                    {p.key}: {p.value}
                  </text>
                ))}
              </motion.g>
            ))}
          </AnimatePresence>

          {/* Arrows */}
          <defs>
            <marker id="arrowhead" markerWidth={10} markerHeight={8} refX={9} refY={4} orient="auto">
              <path d="M0,0 L10,4 L0,8 Z" fill="var(--accent)" />
            </marker>
          </defs>
          <AnimatePresence>
            {step.arrows.map((a, i) => (
              <motion.line key={a.fromId + '-' + i} x1={a.fromX} y1={a.fromY} x2={a.toX} y2={a.toY} stroke="var(--accent)" strokeWidth={2.5} strokeDasharray="6 3" markerEnd="url(#arrowhead)" initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5, delay: 0.2 }} />
            ))}
          </AnimatePresence>

          {/* Step indicator */}
          <text x={400} y={390} textAnchor="middle" fill="var(--text-muted, var(--text-secondary))" fontSize={12} fontFamily="var(--font-mono, monospace)">
            Step {currentStep + 1} / {TOTAL_STEPS}
          </text>
        </svg>
      </div>

      {/* Caption */}
      <AnimatePresence mode="wait">
        <motion.div key={currentStep} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }} style={{ padding: '10px 16px', background: 'var(--bg-elevated)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
          {step.caption}
        </motion.div>
      </AnimatePresence>

      {/* Controls */}
      <div style={{ display: 'flex', gap: '8px', padding: '12px', background: 'var(--bg-elevated)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', flexWrap: 'wrap' }}>
        <button onClick={togglePlay} style={btnStyle(isPlaying)}>
          {isPlaying ? <Pause size={16} /> : <Play size={16} />}
          {isPlaying ? 'Pause' : 'Play'}
        </button>
        <button onClick={replay} style={btnStyle()}>
          <RotateCcw size={16} /> Replay
        </button>
        <button onClick={() => setIsStepMode((m) => !m)} style={btnStyle(isStepMode)}>
          <Footprints size={16} /> Step Mode
        </button>
        {isStepMode && (
          <button onClick={nextStep} style={btnStyle()} disabled={currentStep >= TOTAL_STEPS - 1}>
            <SkipForward size={16} /> Next
          </button>
        )}
      </div>
    </div>
  );
}
