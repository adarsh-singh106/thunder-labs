import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, RotateCcw, SkipForward, Footprints } from 'lucide-react';
import { useSound } from '../../hooks/useSound';

const TOTAL_STEPS = 5;
const STEP_INTERVAL = 2200;

interface CodeLine {
  id: string;
  text: string;
  y: number;
  color: string;
  opacity: number;
  highlight?: boolean;
  strikethrough?: boolean;
  fontSize?: number;
}

interface StepData {
  lines: CodeLine[];
  output: string;
  caption: string;
  title: string;
}

const steps: StepData[] = [
  {
    title: 'Your Code — What You Wrote',
    lines: [
      { id: 'log', text: 'console.log(x);', y: 120, color: 'var(--text-primary)', opacity: 1 },
      { id: 'decl', text: 'var x = 5;', y: 180, color: 'var(--text-primary)', opacity: 1 },
    ],
    output: '',
    caption: 'You wrote console.log(x) BEFORE declaring x. What happens?',
  },
  {
    title: 'Engine Phase 1 — Hoisting',
    lines: [
      { id: 'hoisted', text: 'var x;', y: 80, color: 'var(--warning)', opacity: 1, highlight: true, fontSize: 18 },
      { id: 'log', text: 'console.log(x);', y: 160, color: 'var(--text-primary)', opacity: 1 },
      { id: 'assign', text: 'x = 5;', y: 220, color: 'var(--text-primary)', opacity: 1 },
      { id: 'decl-ghost', text: 'var x = 5;', y: 180, color: 'var(--text-muted, #555)', opacity: 0.25, strikethrough: true },
    ],
    output: '',
    caption: 'The engine "hoists" var x to the top. The declaration is split: var x (hoisted) and x = 5 (stays).',
  },
  {
    title: 'Engine Phase 2 — Initialization',
    lines: [
      { id: 'hoisted', text: 'var x = undefined;', y: 80, color: 'var(--warning)', opacity: 1, highlight: true, fontSize: 18 },
      { id: 'log', text: 'console.log(x);', y: 160, color: 'var(--text-primary)', opacity: 0.5 },
      { id: 'assign', text: 'x = 5;', y: 220, color: 'var(--text-primary)', opacity: 0.5 },
    ],
    output: '',
    caption: 'var is initialized with undefined before any code runs.',
  },
  {
    title: 'Execution — console.log(x)',
    lines: [
      { id: 'hoisted', text: 'var x = undefined;', y: 80, color: 'var(--text-muted, #555)', opacity: 0.5 },
      { id: 'log', text: 'console.log(x);', y: 160, color: 'var(--primary)', opacity: 1, highlight: true },
      { id: 'assign', text: 'x = 5;', y: 220, color: 'var(--text-primary)', opacity: 0.5 },
    ],
    output: '> undefined',
    caption: 'console.log(x) runs — x is undefined at this point. No error, just undefined!',
  },
  {
    title: 'Execution — Assignment',
    lines: [
      { id: 'hoisted', text: 'var x = undefined;', y: 80, color: 'var(--text-muted, #555)', opacity: 0.35 },
      { id: 'log', text: 'console.log(x);', y: 160, color: 'var(--text-muted, #555)', opacity: 0.35 },
      { id: 'assign', text: 'x = 5;', y: 220, color: 'var(--success)', opacity: 1, highlight: true, fontSize: 18 },
    ],
    output: '> undefined\n// x is now 5',
    caption: 'Finally, x = 5 runs. The value is assigned AFTER the log. This is why hoisting can surprise you!',
  },
];

const springTransition = { type: 'spring' as const, stiffness: 200, damping: 22 };

export default function HoistingAnim() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isStepMode, setIsStepMode] = useState(false);
  const { playSound } = useSound();

  const advance = useCallback(() => {
    setCurrentStep((s) => {
      if (s >= TOTAL_STEPS - 1) { setIsPlaying(false); playSound('success'); return s; }
      playSound('tick');
      return s + 1;
    });
  }, [playSound]);

  useEffect(() => {
    if (!isPlaying || isStepMode) return;
    const id = setInterval(advance, STEP_INTERVAL);
    return () => clearInterval(id);
  }, [isPlaying, isStepMode, advance]);

  const replay = () => { playSound('pop'); setCurrentStep(0); setIsPlaying(false); };
  const togglePlay = () => { playSound('pop'); if (currentStep >= TOTAL_STEPS - 1) setCurrentStep(0); setIsPlaying((p) => !p); };
  const nextStep = () => { if (currentStep < TOTAL_STEPS - 1) { playSound('tick'); setCurrentStep((s) => s + 1); } };

  const step = steps[currentStep];

  const btnStyle = (active?: boolean): React.CSSProperties => ({
    display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 14px',
    background: active ? 'var(--primary)' : 'var(--bg-surface)', color: 'var(--text-primary)',
    border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', cursor: 'pointer',
    fontSize: '13px', fontFamily: 'var(--font-mono, monospace)', transition: 'background 0.2s',
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '100%' }}>
      {/* Title */}
      <AnimatePresence mode="wait">
        <motion.div key={step.title} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} transition={{ duration: 0.3 }} style={{ padding: '8px 16px', background: 'var(--code-bg)', border: '1px solid var(--code-border, var(--border))', borderRadius: 'var(--radius-md)', fontFamily: 'var(--font-mono, monospace)', fontSize: '14px', color: 'var(--accent)', fontWeight: 700 }}>
          {step.title}
        </motion.div>
      </AnimatePresence>

      {/* SVG area */}
      <div style={{ display: 'flex', gap: '12px', position: 'relative' }}>
        <div style={{ flex: 2, background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
          <svg viewBox="0 0 500 300" style={{ width: '100%', height: 'auto', display: 'block' }}>
            {/* Code editor background */}
            <rect x={20} y={20} width={460} height={260} rx={10} fill="var(--code-bg, var(--bg-elevated))" stroke="var(--border)" strokeWidth={1.5} />
            {/* Line numbers gutter */}
            <rect x={20} y={20} width={40} height={260} rx={10} fill="var(--bg-elevated)" opacity={0.5} />

            <AnimatePresence>
              {step.lines.map((line, i) => (
                <motion.g key={line.id + '-' + currentStep} initial={{ opacity: 0, y: line.y + 30 }} animate={{ opacity: line.opacity, y: line.y }} exit={{ opacity: 0, y: line.y - 30 }} transition={springTransition}>
                  {/* Highlight bar */}
                  {line.highlight && (
                    <motion.rect x={62} y={line.y - 16} width={410} height={28} rx={4} fill="var(--primary)" opacity={0.12} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.3 }} />
                  )}
                  {/* Line number */}
                  <text x={45} y={line.y} textAnchor="middle" fill="var(--text-muted, var(--text-secondary))" fontSize={12} fontFamily="var(--font-mono, monospace)">{i + 1}</text>
                  {/* Code text */}
                  <text x={72} y={line.y} fill={line.color} fontSize={line.fontSize || 15} fontFamily="var(--font-mono, monospace)" fontWeight={line.highlight ? 700 : 400}>
                    {line.text}
                  </text>
                  {/* Strikethrough */}
                  {line.strikethrough && (
                    <motion.line x1={72} y1={line.y - 4} x2={72 + line.text.length * 9} y2={line.y - 4} stroke="var(--error)" strokeWidth={2} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.4 }} />
                  )}
                </motion.g>
              ))}
            </AnimatePresence>

            {/* Hoisting arrow */}
            {currentStep === 1 && (
              <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
                <defs>
                  <marker id="hoist-arrow" markerWidth={8} markerHeight={6} refX={7} refY={3} orient="auto">
                    <path d="M0,0 L8,3 L0,6 Z" fill="var(--warning)" />
                  </marker>
                </defs>
                <motion.path d="M 430 170 C 450 170, 460 100, 430 90" fill="none" stroke="var(--warning)" strokeWidth={2.5} strokeDasharray="6 3" markerEnd="url(#hoist-arrow)" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8, delay: 0.2 }} />
                <motion.text x={465} y={135} fill="var(--warning)" fontSize={11} fontFamily="var(--font-mono, monospace)" fontWeight={700} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
                  HOIST!
                </motion.text>
              </motion.g>
            )}

            <text x={250} y={295} textAnchor="middle" fill="var(--text-muted, var(--text-secondary))" fontSize={11} fontFamily="var(--font-mono, monospace)">
              Step {currentStep + 1} / {TOTAL_STEPS}
            </text>
          </svg>
        </div>

        {/* Console output */}
        <div style={{ flex: 1, background: 'var(--code-bg, #1a1a2e)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: '16px', fontFamily: 'var(--font-mono, monospace)', fontSize: '14px', minHeight: '120px', display: 'flex', flexDirection: 'column' }}>
          <div style={{ color: 'var(--text-muted, var(--text-secondary))', fontSize: '11px', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '1px' }}>Console</div>
          <AnimatePresence mode="wait">
            <motion.pre key={step.output} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} style={{ color: step.output.includes('undefined') ? 'var(--warning)' : 'var(--success)', margin: 0, whiteSpace: 'pre-wrap', flex: 1 }}>
              {step.output || <span style={{ color: 'var(--text-muted, var(--text-secondary))', fontStyle: 'italic' }}>— waiting —</span>}
            </motion.pre>
          </AnimatePresence>
        </div>
        {/* Cinematic caption overlay */}
        <div style={{ position: 'absolute', bottom: 24, left: '50%', transform: 'translateX(-50%)', width: '90%', maxWidth: 600, pointerEvents: 'none', zIndex: 10 }}>
          <AnimatePresence mode="wait">
            <motion.div key={currentStep} initial={{ opacity: 0, y: 20, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -20, scale: 0.95 }} transition={{ type: 'spring', stiffness: 400, damping: 30 }} style={{ padding: '16px 24px', background: 'rgba(15, 23, 42, 0.85)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 10px 30px rgba(0,0,0,0.3)', textAlign: 'center' }}>
              <p style={{ margin: 0, fontSize: '16px', fontWeight: 600, color: '#f8fafc', lineHeight: 1.5 }}>
                {step.caption}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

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
