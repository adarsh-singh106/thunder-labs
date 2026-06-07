import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, RotateCcw, SkipForward, Footprints } from 'lucide-react';
import { useSound } from '../../hooks/useSound';

const TOTAL_STEPS = 7;
const STEP_INTERVAL = 1800;

interface FlowNode {
  id: string;
  text: string;
  x: number;
  y: number;
  w: number;
  h: number;
  shape: 'rect' | 'diamond' | 'pill';
  color: string;
  borderColor: string;
}

interface FlowEdge {
  id: string;
  from: string;
  to: string;
  label?: string;
  labelColor?: string;
  path: string;
}

interface StepData {
  nodes: FlowNode[];
  edges: FlowEdge[];
  caption: string;
  title: string;
  side: 'loose' | 'strict' | 'both';
}

/* ── == side (left half) ── */
const looseNodes: FlowNode[] = [
  { id: 'l-expr', text: '7 == "7"', x: 60, y: 30, w: 160, h: 40, shape: 'pill', color: 'var(--primary)', borderColor: 'var(--primary)' },
  { id: 'l-type', text: 'Same type?', x: 70, y: 110, w: 140, h: 50, shape: 'diamond', color: 'var(--text-primary)', borderColor: 'var(--accent)' },
  { id: 'l-no', text: 'No → Coerce', x: 50, y: 200, w: 180, h: 36, shape: 'rect', color: 'var(--warning)', borderColor: 'var(--warning)' },
  { id: 'l-conv', text: '"7" → Number(7)', x: 40, y: 260, w: 200, h: 36, shape: 'rect', color: 'var(--accent)', borderColor: 'var(--accent)' },
  { id: 'l-cmp', text: '7 === 7', x: 75, y: 320, w: 130, h: 36, shape: 'rect', color: 'var(--text-primary)', borderColor: 'var(--primary)' },
  { id: 'l-res', text: '✓ true', x: 90, y: 370, w: 100, h: 36, shape: 'pill', color: 'var(--success)', borderColor: 'var(--success)' },
];

const looseEdges: FlowEdge[] = [
  { id: 'le1', from: 'l-expr', to: 'l-type', path: 'M140,70 L140,110' },
  { id: 'le2', from: 'l-type', to: 'l-no', path: 'M140,160 L140,200', label: 'No', labelColor: 'var(--error)' },
  { id: 'le3', from: 'l-no', to: 'l-conv', path: 'M140,236 L140,260' },
  { id: 'le4', from: 'l-conv', to: 'l-cmp', path: 'M140,296 L140,320' },
  { id: 'le5', from: 'l-cmp', to: 'l-res', path: 'M140,356 L140,370' },
];

/* ── === side (right half) ── */
const strictNodes: FlowNode[] = [
  { id: 's-expr', text: '7 === "7"', x: 460, y: 30, w: 170, h: 40, shape: 'pill', color: 'var(--primary)', borderColor: 'var(--primary)' },
  { id: 's-type', text: 'Same type?', x: 475, y: 110, w: 140, h: 50, shape: 'diamond', color: 'var(--text-primary)', borderColor: 'var(--accent)' },
  { id: 's-no', text: 'No → STOP', x: 475, y: 200, w: 140, h: 36, shape: 'rect', color: 'var(--error)', borderColor: 'var(--error)' },
  { id: 's-res', text: '✗ false', x: 490, y: 270, w: 110, h: 36, shape: 'pill', color: 'var(--error)', borderColor: 'var(--error)' },
];

const strictEdges: FlowEdge[] = [
  { id: 'se1', from: 's-expr', to: 's-type', path: 'M545,70 L545,110' },
  { id: 'se2', from: 's-type', to: 's-no', path: 'M545,160 L545,200', label: 'No', labelColor: 'var(--error)' },
  { id: 'se3', from: 's-no', to: 's-res', path: 'M545,236 L545,270' },
];

const buildSteps: StepData[] = [
  {
    nodes: [looseNodes[0], strictNodes[0]],
    edges: [],
    caption: 'Comparing 7 == "7" (loose) vs 7 === "7" (strict).',
    title: 'Expressions',
    side: 'both',
  },
  {
    nodes: [looseNodes[0], looseNodes[1], strictNodes[0], strictNodes[1]],
    edges: [looseEdges[0], strictEdges[0]],
    caption: 'Both operators first ask: are the types the same? (number vs string → No)',
    title: 'Type Check',
    side: 'both',
  },
  {
    nodes: [...looseNodes.slice(0, 3), ...strictNodes.slice(0, 3)],
    edges: [...looseEdges.slice(0, 2), ...strictEdges.slice(0, 2)],
    caption: '== tries to coerce types. === stops immediately and returns false.',
    title: 'Decision Split',
    side: 'both',
  },
  {
    nodes: [...looseNodes.slice(0, 3), ...strictNodes],
    edges: [...looseEdges.slice(0, 2), ...strictEdges],
    caption: '=== is done: types differ → false. No coercion, no surprises.',
    title: '=== Result',
    side: 'strict',
  },
  {
    nodes: [...looseNodes.slice(0, 4), ...strictNodes],
    edges: [...looseEdges.slice(0, 3), ...strictEdges],
    caption: '== coerces "7" to Number("7") → 7.',
    title: '== Coercion',
    side: 'loose',
  },
  {
    nodes: [...looseNodes.slice(0, 5), ...strictNodes],
    edges: [...looseEdges.slice(0, 4), ...strictEdges],
    caption: 'Now it compares 7 === 7 (same type, same value).',
    title: '== Comparison',
    side: 'loose',
  },
  {
    nodes: [...looseNodes, ...strictNodes],
    edges: [...looseEdges, ...strictEdges],
    caption: '== returns true after coercion. Prefer === to avoid unexpected coercion bugs!',
    title: 'Final Result',
    side: 'both',
  },
];

const spring = { type: 'spring' as const, stiffness: 220, damping: 22 };

function DiamondShape({ x, y, w, h, borderColor }: { x: number; y: number; w: number; h: number; borderColor: string }) {
  const cx = x + w / 2, cy = y + h / 2;
  const points = `${cx},${y} ${x + w},${cy} ${cx},${y + h} ${x},${cy}`;
  return <motion.polygon points={points} fill="var(--bg-elevated)" stroke={borderColor} strokeWidth={2} initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={spring} />;
}

export default function CoercionAnim() {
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

  const step = buildSteps[currentStep];

  const btnStyle = (active?: boolean): React.CSSProperties => ({
    display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 14px',
    background: active ? 'var(--primary)' : 'var(--bg-surface)', color: 'var(--text-primary)',
    border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', cursor: 'pointer',
    fontSize: '13px', fontFamily: 'var(--font-mono, monospace)', transition: 'background 0.2s',
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '100%' }}>
      <AnimatePresence mode="wait">
        <motion.div key={step.title} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} transition={{ duration: 0.25 }} style={{ padding: '8px 16px', background: 'var(--code-bg)', border: '1px solid var(--code-border, var(--border))', borderRadius: 'var(--radius-md)', fontFamily: 'var(--font-mono, monospace)', fontSize: '14px', color: 'var(--accent)', fontWeight: 700 }}>
          {step.title}
        </motion.div>
      </AnimatePresence>

      <div style={{ position: 'relative', background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
        <svg viewBox="0 0 700 420" style={{ width: '100%', height: 'auto', display: 'block' }}>
          {/* Column headers */}
          <text x={140} y={22} textAnchor="middle" fill="var(--warning)" fontSize={14} fontWeight={700} fontFamily="var(--font-mono, monospace)">== (Loose)</text>
          <text x={545} y={22} textAnchor="middle" fill="var(--success)" fontSize={14} fontWeight={700} fontFamily="var(--font-mono, monospace)">=== (Strict)</text>
          {/* Divider */}
          <line x1={350} y1={10} x2={350} y2={410} stroke="var(--border)" strokeWidth={1} strokeDasharray="6 4" />

          {/* Edges */}
          <AnimatePresence>
            {step.edges.map((edge) => (
              <motion.g key={edge.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                <defs>
                  <marker id={`ah-${edge.id}`} markerWidth={8} markerHeight={6} refX={7} refY={3} orient="auto">
                    <path d="M0,0 L8,3 L0,6 Z" fill="var(--accent)" />
                  </marker>
                </defs>
                <motion.path d={edge.path} fill="none" stroke="var(--accent)" strokeWidth={2} markerEnd={`url(#ah-${edge.id})`} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5 }} />
                {edge.label && (
                  <text x={parseInt(edge.path.split(' ')[0].replace('M', '')) + 12} y={(parseInt(edge.path.split(',')[1]) + parseInt(edge.path.split('L')[1]?.split(',')[1] || '0')) / 2} fill={edge.labelColor || 'var(--text-secondary)'} fontSize={12} fontWeight={700} fontFamily="var(--font-mono, monospace)">
                    {edge.label}
                  </text>
                )}
              </motion.g>
            ))}
          </AnimatePresence>

          {/* Nodes */}
          <AnimatePresence>
            {step.nodes.map((node, i) => (
              <motion.g key={node.id} initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.7 }} transition={{ ...spring, delay: i * 0.06 }}>
                {node.shape === 'diamond' ? (
                  <DiamondShape x={node.x} y={node.y} w={node.w} h={node.h} borderColor={node.borderColor} />
                ) : (
                  <motion.rect x={node.x} y={node.y} width={node.w} height={node.h} rx={node.shape === 'pill' ? node.h / 2 : 6} fill="var(--bg-elevated)" stroke={node.borderColor} strokeWidth={2} />
                )}
                <text x={node.x + node.w / 2} y={node.y + node.h / 2 + 5} textAnchor="middle" fill={node.color} fontSize={13} fontWeight={600} fontFamily="var(--font-mono, monospace)">
                  {node.text}
                </text>
              </motion.g>
            ))}
          </AnimatePresence>

          <text x={350} y={415} textAnchor="middle" fill="var(--text-muted, var(--text-secondary))" fontSize={11} fontFamily="var(--font-mono, monospace)">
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

      <div style={{ display: 'flex', gap: '8px', padding: '12px', background: 'var(--bg-elevated)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', flexWrap: 'wrap' }}>
        <button onClick={togglePlay} style={btnStyle(isPlaying)}>{isPlaying ? <Pause size={16} /> : <Play size={16} />}{isPlaying ? 'Pause' : 'Play'}</button>
        <button onClick={replay} style={btnStyle()}><RotateCcw size={16} /> Replay</button>
        <button onClick={() => setIsStepMode((m) => !m)} style={btnStyle(isStepMode)}><Footprints size={16} /> Step Mode</button>
        {isStepMode && <button onClick={nextStep} style={btnStyle()} disabled={currentStep >= TOTAL_STEPS - 1}><SkipForward size={16} /> Next</button>}
      </div>
    </div>
  );
}
