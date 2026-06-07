import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, RotateCcw, SkipForward, Footprints } from 'lucide-react';
import { useSound } from '../../hooks/useSound';

const TOTAL_STEPS = 7;
const STEP_INTERVAL = 2000;

interface ScopeBox {
  id: string;
  label: string;
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
  borderStyle?: string;
}

interface VarBubble {
  id: string;
  name: string;
  value: string;
  x: number;
  y: number;
  color: string;
  glow?: boolean;
  ghost?: boolean;
}

interface WallSegment {
  x: number;
  y1: number;
  y2: number;
  color: string;
}

interface ErrorMsg {
  text: string;
  x: number;
  y: number;
}

interface StepData {
  scopes: ScopeBox[];
  vars: VarBubble[];
  walls: WallSegment[];
  error?: ErrorMsg;
  caption: string;
  title: string;
  codeLine: string;
}

const steps: StepData[] = [
  {
    title: 'Function & Block Scopes',
    codeLine: 'function demo() { if (true) { … } }',
    scopes: [
      { id: 'global', label: 'Global Scope', x: 20, y: 20, w: 760, h: 360, color: 'var(--text-muted, var(--text-secondary))' },
      { id: 'func', label: 'function demo()', x: 50, y: 60, w: 700, h: 300, color: 'var(--primary)' },
      { id: 'block', label: 'if (true) { }', x: 100, y: 130, w: 320, h: 210, color: 'var(--accent)', borderStyle: '6 4' },
    ],
    vars: [],
    walls: [],
    caption: 'JavaScript has function scope (var) and block scope (let/const). Let\'s see the difference.',
  },
  {
    title: 'var inside block',
    codeLine: 'if (true) { var x = 10; }',
    scopes: [
      { id: 'global', label: 'Global Scope', x: 20, y: 20, w: 760, h: 360, color: 'var(--text-muted, var(--text-secondary))' },
      { id: 'func', label: 'function demo()', x: 50, y: 60, w: 700, h: 300, color: 'var(--primary)' },
      { id: 'block', label: 'if (true) { }', x: 100, y: 130, w: 320, h: 210, color: 'var(--accent)', borderStyle: '6 4' },
    ],
    vars: [
      { id: 'var-x', name: 'var x', value: '10', x: 220, y: 230, color: 'var(--warning)' },
    ],
    walls: [],
    caption: 'We declare var x = 10 inside the if block. Where does it actually live?',
  },
  {
    title: 'var ESCAPES the block!',
    codeLine: 'var x = 10;  // lives in function scope',
    scopes: [
      { id: 'global', label: 'Global Scope', x: 20, y: 20, w: 760, h: 360, color: 'var(--text-muted, var(--text-secondary))' },
      { id: 'func', label: 'function demo()', x: 50, y: 60, w: 700, h: 300, color: 'var(--primary)' },
      { id: 'block', label: 'if (true) { }', x: 100, y: 130, w: 320, h: 210, color: 'var(--accent)', borderStyle: '6 4' },
    ],
    vars: [
      { id: 'var-x', name: 'var x', value: '10', x: 520, y: 100, color: 'var(--warning)', glow: true },
      { id: 'var-x-ghost', name: 'var x', value: '10', x: 220, y: 230, color: 'var(--warning)', ghost: true },
    ],
    walls: [],
    caption: 'var ignores block boundaries! It floats up to the nearest function scope. This is why var can be dangerous.',
  },
  {
    title: 'let inside block',
    codeLine: 'if (true) { let y = 20; }',
    scopes: [
      { id: 'global', label: 'Global Scope', x: 20, y: 20, w: 760, h: 360, color: 'var(--text-muted, var(--text-secondary))' },
      { id: 'func', label: 'function demo()', x: 50, y: 60, w: 700, h: 300, color: 'var(--primary)' },
      { id: 'block', label: 'if (true) { }', x: 100, y: 130, w: 320, h: 210, color: 'var(--success)' },
    ],
    vars: [
      { id: 'let-y', name: 'let y', value: '20', x: 220, y: 230, color: 'var(--success)' },
    ],
    walls: [],
    caption: 'Now we declare let y = 20 inside the same block. Watch what happens…',
  },
  {
    title: 'let STAYS inside — Wall!',
    codeLine: 'let y = 20;  // block-scoped ✓',
    scopes: [
      { id: 'global', label: 'Global Scope', x: 20, y: 20, w: 760, h: 360, color: 'var(--text-muted, var(--text-secondary))' },
      { id: 'func', label: 'function demo()', x: 50, y: 60, w: 700, h: 300, color: 'var(--primary)' },
      { id: 'block', label: 'if (true) { }', x: 100, y: 130, w: 320, h: 210, color: 'var(--success)' },
    ],
    vars: [
      { id: 'let-y', name: 'let y', value: '20', x: 220, y: 230, color: 'var(--success)', glow: true },
    ],
    walls: [
      { x: 420, y1: 130, y2: 340, color: 'var(--success)' },
      { x: 100, y1: 130, y2: 340, color: 'var(--success)' },
    ],
    caption: 'let respects block scope! The block walls act as barriers — y cannot escape.',
  },
  {
    title: 'Accessing let outside block',
    codeLine: 'console.log(y);  // outside block',
    scopes: [
      { id: 'global', label: 'Global Scope', x: 20, y: 20, w: 760, h: 360, color: 'var(--text-muted, var(--text-secondary))' },
      { id: 'func', label: 'function demo()', x: 50, y: 60, w: 700, h: 300, color: 'var(--primary)' },
      { id: 'block', label: 'if (true) { }', x: 100, y: 130, w: 320, h: 210, color: 'var(--success)' },
    ],
    vars: [
      { id: 'let-y', name: 'let y', value: '20', x: 220, y: 230, color: 'var(--success)' },
      { id: 'access-y', name: 'console.log(y)', value: '?', x: 520, y: 220, color: 'var(--error)' },
    ],
    walls: [
      { x: 420, y1: 130, y2: 340, color: 'var(--error)' },
    ],
    error: { text: 'ReferenceError: y is not defined', x: 520, y: 280 },
    caption: 'Trying to access let y outside its block → ReferenceError! The wall blocks access.',
  },
  {
    title: 'Summary: var vs let/const',
    codeLine: '// var = function scope | let/const = block scope',
    scopes: [
      { id: 'func', label: 'function scope', x: 30, y: 40, w: 740, h: 330, color: 'var(--primary)' },
      { id: 'block', label: 'block { }', x: 80, y: 110, w: 300, h: 240, color: 'var(--accent)', borderStyle: '6 4' },
    ],
    vars: [
      { id: 'var-sum', name: 'var', value: 'function', x: 520, y: 100, color: 'var(--warning)', glow: true },
      { id: 'let-sum', name: 'let', value: 'block', x: 180, y: 220, color: 'var(--success)', glow: true },
      { id: 'const-sum', name: 'const', value: 'block', x: 180, y: 290, color: 'var(--success)', glow: true },
    ],
    walls: [
      { x: 380, y1: 110, y2: 350, color: 'var(--success)' },
    ],
    caption: 'var → function scope (leaks out of blocks). let/const → block scope (respects curly braces). Always prefer let/const!',
  },
];

const spring = { type: 'spring' as const, stiffness: 200, damping: 22 };

export default function ScopeAnim() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isStepMode, setIsStepMode] = useState(false);
  const { playSound } = useSound();

  const advance = useCallback(() => {
    setCurrentStep((s) => { if (s >= TOTAL_STEPS - 1) { setIsPlaying(false); playSound('success'); return s; } playSound('tick'); return s + 1; });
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
      {/* Code line */}
      <div style={{ padding: '10px 16px', background: 'var(--code-bg)', border: '1px solid var(--code-border, var(--border))', borderRadius: 'var(--radius-md)', fontFamily: 'var(--font-mono, monospace)', fontSize: '14px', color: 'var(--accent)' }}>
        <code>{step.codeLine}</code>
      </div>

      {/* SVG */}
      <div style={{ position: 'relative', background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
        <svg viewBox="0 0 800 400" style={{ width: '100%', height: 'auto', display: 'block' }}>
          {/* Scopes */}
          <AnimatePresence>
            {step.scopes.map((s, i) => (
              <motion.g key={s.id} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ ...spring, delay: i * 0.1 }}>
                <motion.rect x={s.x} y={s.y} width={s.w} height={s.h} rx={12} fill="none" stroke={s.color} strokeWidth={2.5} strokeDasharray={s.borderStyle || 'none'} />
                <rect x={s.x + 8} y={s.y - 10} width={s.label.length * 9 + 16} height={20} rx={4} fill="var(--bg-surface)" />
                <text x={s.x + 16} y={s.y + 5} fill={s.color} fontSize={12} fontWeight={700} fontFamily="var(--font-mono, monospace)">
                  {s.label}
                </text>
              </motion.g>
            ))}
          </AnimatePresence>

          {/* Walls */}
          <AnimatePresence>
            {step.walls.map((wall, i) => (
              <motion.g key={`wall-${i}-${wall.x}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                <motion.line x1={wall.x} y1={wall.y1} x2={wall.x} y2={wall.y2} stroke={wall.color} strokeWidth={4} strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6 }} />
                {/* Brick pattern */}
                {Array.from({ length: Math.floor((wall.y2 - wall.y1) / 16) }, (_, j) => (
                  <motion.line key={j} x1={wall.x - 6} y1={wall.y1 + j * 16 + 8} x2={wall.x + 6} y2={wall.y1 + j * 16 + 8} stroke={wall.color} strokeWidth={1.5} opacity={0.5} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.3 + j * 0.03 }} />
                ))}
                {/* Glow */}
                <motion.line x1={wall.x} y1={wall.y1} x2={wall.x} y2={wall.y2} stroke={wall.color} strokeWidth={8} strokeLinecap="round" opacity={0.15} style={{ filter: 'blur(4px)' }} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6 }} />
              </motion.g>
            ))}
          </AnimatePresence>

          {/* Variables */}
          <AnimatePresence>
            {step.vars.map((v, i) => (
              <motion.g key={v.id} initial={{ opacity: 0, scale: 0.5, y: v.y + 30 }} animate={{ opacity: v.ghost ? 0.2 : 1, scale: 1, y: v.y }} exit={{ opacity: 0, scale: 0.5 }} transition={{ ...spring, delay: i * 0.12 }}>
                <motion.rect x={v.x - 55} y={v.y - 18} width={110} height={36} rx={18} fill="var(--bg-elevated)" stroke={v.color} strokeWidth={2} />
                {v.glow && (
                  <motion.rect x={v.x - 55} y={v.y - 18} width={110} height={36} rx={18} fill="none" stroke={v.color} strokeWidth={1.5} style={{ filter: 'blur(6px)' }} animate={{ opacity: [0.3, 0.8, 0.3] }} transition={{ repeat: Infinity, duration: 1.5 }} />
                )}
                <text x={v.x} y={v.y - 2} textAnchor="middle" fill={v.color} fontSize={11} fontWeight={700} fontFamily="var(--font-mono, monospace)">
                  {v.name}
                </text>
                <text x={v.x} y={v.y + 12} textAnchor="middle" fill="var(--text-secondary)" fontSize={10} fontFamily="var(--font-mono, monospace)">
                  {v.value}
                </text>
                {v.ghost && (
                  <motion.line x1={v.x - 45} y1={v.y} x2={v.x + 45} y2={v.y} stroke="var(--error)" strokeWidth={2} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.4, delay: 0.3 }} />
                )}
              </motion.g>
            ))}
          </AnimatePresence>

          {/* Floating arrow for var escaping */}
          {currentStep === 2 && (
            <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
              <defs>
                <marker id="escape-arrow" markerWidth={8} markerHeight={6} refX={7} refY={3} orient="auto">
                  <path d="M0,0 L8,3 L0,6 Z" fill="var(--warning)" />
                </marker>
              </defs>
              <motion.path d="M 280 230 C 380 230, 450 180, 480 110" fill="none" stroke="var(--warning)" strokeWidth={2.5} strokeDasharray="6 3" markerEnd="url(#escape-arrow)" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8 }} />
              <motion.text x={420} y={165} fill="var(--warning)" fontSize={12} fontWeight={700} fontFamily="var(--font-mono, monospace)" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
                ESCAPES!
              </motion.text>
            </motion.g>
          )}

          {/* Error message */}
          {step.error && (
            <motion.g initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ ...spring, delay: 0.3 }}>
              <motion.rect x={step.error.x - 130} y={step.error.y - 14} width={260} height={28} rx={6} fill="var(--error)" opacity={0.15} />
              <motion.rect x={step.error.x - 130} y={step.error.y - 14} width={260} height={28} rx={6} fill="none" stroke="var(--error)" strokeWidth={1.5} animate={{ opacity: [0.5, 1, 0.5] }} transition={{ repeat: Infinity, duration: 1.2 }} />
              <text x={step.error.x} y={step.error.y + 4} textAnchor="middle" fill="var(--error)" fontSize={11} fontWeight={700} fontFamily="var(--font-mono, monospace)">
                {step.error.text}
              </text>
            </motion.g>
          )}

          {/* Denied X */}
          {currentStep === 5 && (
            <motion.g initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ ...spring, delay: 0.4 }}>
              <motion.line x1={455} y1={190} x2={475} y2={210} stroke="var(--error)" strokeWidth={3} strokeLinecap="round" />
              <motion.line x1={475} y1={190} x2={455} y2={210} stroke="var(--error)" strokeWidth={3} strokeLinecap="round" />
            </motion.g>
          )}

          <text x={400} y={390} textAnchor="middle" fill="var(--text-muted, var(--text-secondary))" fontSize={11} fontFamily="var(--font-mono, monospace)">
            Step {currentStep + 1} / {TOTAL_STEPS}
          </text>
        </svg>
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
        <button onClick={togglePlay} style={btnStyle(isPlaying)}>{isPlaying ? <Pause size={16} /> : <Play size={16} />}{isPlaying ? 'Pause' : 'Play'}</button>
        <button onClick={replay} style={btnStyle()}><RotateCcw size={16} /> Replay</button>
        <button onClick={() => setIsStepMode((m) => !m)} style={btnStyle(isStepMode)}><Footprints size={16} /> Step Mode</button>
        {isStepMode && <button onClick={nextStep} style={btnStyle()} disabled={currentStep >= TOTAL_STEPS - 1}><SkipForward size={16} /> Next</button>}
      </div>
    </div>
  );
}
