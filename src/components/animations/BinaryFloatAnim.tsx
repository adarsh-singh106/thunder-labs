import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, RotateCcw, SkipForward, Footprints } from 'lucide-react';
import { useSound } from '../../hooks/useSound';

const TOTAL_STEPS = 6;
const STEP_INTERVAL = 2200;

/*
  Multiply-by-2 method for 0.1:
  0.1 × 2 = 0.2 → 0   |   0.2 × 2 = 0.4 → 0   |   0.4 × 2 = 0.8 → 0
  0.8 × 2 = 1.6 → 1   |   0.6 × 2 = 1.2 → 1   |   0.2 × 2 = 0.4 → 0  … repeating
*/

interface BinaryRow {
  decimal: string;
  product: string;
  bit: string;
}

const binaryRows01: BinaryRow[] = [
  { decimal: '0.1 × 2', product: '0.2', bit: '0' },
  { decimal: '0.2 × 2', product: '0.4', bit: '0' },
  { decimal: '0.4 × 2', product: '0.8', bit: '0' },
  { decimal: '0.8 × 2', product: '1.6', bit: '1' },
  { decimal: '0.6 × 2', product: '1.2', bit: '1' },
  { decimal: '0.2 × 2', product: '0.4', bit: '0' },
];

const binaryRows02: BinaryRow[] = [
  { decimal: '0.2 × 2', product: '0.4', bit: '0' },
  { decimal: '0.4 × 2', product: '0.8', bit: '0' },
  { decimal: '0.8 × 2', product: '1.6', bit: '1' },
  { decimal: '0.6 × 2', product: '1.2', bit: '1' },
  { decimal: '0.2 × 2', product: '0.4', bit: '0' },
  { decimal: '0.4 × 2', product: '0.8', bit: '0' },
];

interface StepData {
  caption: string;
  title: string;
  showDecimal: boolean;
  showBinary01: boolean;
  showBinary02: boolean;
  showAddition: boolean;
  showResult: boolean;
  highlightError: boolean;
}

const steps: StepData[] = [
  { caption: 'Computers store numbers in binary (base 2). Some decimals cannot be represented exactly.', title: '0.1 + 0.2 — The Floating Point Problem', showDecimal: true, showBinary01: false, showBinary02: false, showAddition: false, showResult: false, highlightError: false },
  { caption: 'Convert 0.1 to binary using multiply-by-2. The pattern 0011 repeats INFINITELY — it must be truncated.', title: '0.1 in Binary', showDecimal: true, showBinary01: true, showBinary02: false, showAddition: false, showResult: false, highlightError: false },
  { caption: 'Similarly, 0.2 in binary also repeats. Another infinite pattern, another truncation.', title: '0.2 in Binary', showDecimal: true, showBinary01: true, showBinary02: true, showAddition: false, showResult: false, highlightError: false },
  { caption: 'IEEE 754 stores only 52 bits of mantissa. Both values are slightly off from their true decimal values.', title: 'Truncation (52-bit limit)', showDecimal: true, showBinary01: true, showBinary02: true, showAddition: true, showResult: false, highlightError: false },
  { caption: 'Adding two slightly-off binary values produces a sum that is slightly more than 0.3.', title: 'Binary Addition', showDecimal: true, showBinary01: true, showBinary02: true, showAddition: true, showResult: true, highlightError: false },
  { caption: '0.1 + 0.2 !== 0.3 in JavaScript! Use Number.EPSILON or toFixed() for safe comparisons.', title: 'The Rounding Error', showDecimal: true, showBinary01: true, showBinary02: true, showAddition: true, showResult: true, highlightError: true },
];

const spring = { type: 'spring' as const, stiffness: 200, damping: 22 };

function BinaryTable({ rows, label, color, yOffset }: { rows: BinaryRow[]; label: string; color: string; yOffset: number }) {
  return (
    <motion.g initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={spring}>
      <text x={420} y={yOffset} fill={color} fontSize={13} fontWeight={700} fontFamily="var(--font-mono, monospace)">{label}</text>
      <text x={420} y={yOffset + 16} fill="var(--text-muted, var(--text-secondary))" fontSize={10} fontFamily="var(--font-mono, monospace)">Multiply-by-2 method:</text>
      {rows.map((r, i) => (
        <motion.g key={i} initial={{ opacity: 0, x: 15 }} animate={{ opacity: 1, x: 0 }} transition={{ ...spring, delay: i * 0.08 }}>
          <text x={425} y={yOffset + 36 + i * 18} fill="var(--text-secondary)" fontSize={11} fontFamily="var(--font-mono, monospace)">
            {r.decimal} = {r.product}
          </text>
          <text x={620} y={yOffset + 36 + i * 18} fill={color} fontSize={12} fontWeight={700} fontFamily="var(--font-mono, monospace)">→ {r.bit}</text>
        </motion.g>
      ))}
      <motion.text x={420} y={yOffset + 36 + rows.length * 18} fill="var(--warning)" fontSize={10} fontFamily="var(--font-mono, monospace)" initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 0, 1] }} transition={{ duration: 1.5, delay: 0.5 }}>
        ∞ repeating…
      </motion.text>
    </motion.g>
  );
}

export default function BinaryFloatAnim() {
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
      <AnimatePresence mode="wait">
        <motion.div key={step.title} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} transition={{ duration: 0.25 }} style={{ padding: '8px 16px', background: 'var(--code-bg)', border: '1px solid var(--code-border, var(--border))', borderRadius: 'var(--radius-md)', fontFamily: 'var(--font-mono, monospace)', fontSize: '14px', color: 'var(--accent)', fontWeight: 700 }}>
          {step.title}
        </motion.div>
      </AnimatePresence>

      <div style={{ position: 'relative', background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
        <svg viewBox="0 0 700 460" style={{ width: '100%', height: 'auto', display: 'block' }}>
          {/* Divider */}
          <line x1={395} y1={10} x2={395} y2={450} stroke="var(--border)" strokeWidth={1} strokeDasharray="6 4" />
          <text x={195} y={22} textAnchor="middle" fill="var(--text-secondary)" fontSize={13} fontWeight={700} fontFamily="var(--font-mono, monospace)">Decimal</text>
          <text x={540} y={22} textAnchor="middle" fill="var(--text-secondary)" fontSize={13} fontWeight={700} fontFamily="var(--font-mono, monospace)">Binary (base 2)</text>

          {/* Decimal side */}
          {step.showDecimal && (
            <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={spring}>
              {/* 0.1 */}
              <motion.rect x={40} y={40} width={150} height={50} rx={8} fill="var(--bg-elevated)" stroke="var(--primary)" strokeWidth={2} initial={{ scale: 0.8 }} animate={{ scale: 1 }} transition={spring} />
              <text x={115} y={72} textAnchor="middle" fill="var(--primary)" fontSize={22} fontWeight={700} fontFamily="var(--font-mono, monospace)">0.1</text>

              {/* 0.2 */}
              <motion.rect x={210} y={40} width={150} height={50} rx={8} fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth={2} initial={{ scale: 0.8 }} animate={{ scale: 1 }} transition={{ ...spring, delay: 0.1 }} />
              <text x={285} y={72} textAnchor="middle" fill="var(--accent)" fontSize={22} fontWeight={700} fontFamily="var(--font-mono, monospace)">0.2</text>

              {/* Plus sign */}
              <text x={192} y={72} textAnchor="middle" fill="var(--text-primary)" fontSize={20} fontWeight={700}>+</text>

              {/* Expected */}
              <text x={195} y={120} textAnchor="middle" fill="var(--text-muted, var(--text-secondary))" fontSize={12} fontFamily="var(--font-mono, monospace)">Expected: 0.3</text>

              {/* Actual result */}
              {step.showResult && (
                <motion.g initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ ...spring, delay: 0.3 }}>
                  <motion.rect x={30} y={140} width={340} height={55} rx={8} fill="var(--bg-elevated)" stroke={step.highlightError ? 'var(--error)' : 'var(--warning)'} strokeWidth={step.highlightError ? 3 : 2} animate={step.highlightError ? { stroke: ['var(--error)', 'var(--warning)', 'var(--error)'] } : {}} transition={{ repeat: Infinity, duration: 1.5 }} />
                  <text x={200} y={170} textAnchor="middle" fill={step.highlightError ? 'var(--error)' : 'var(--warning)'} fontSize={16} fontWeight={700} fontFamily="var(--font-mono, monospace)">
                    0.30000000000000004
                  </text>
                  <text x={200} y={187} textAnchor="middle" fill="var(--error)" fontSize={11} fontFamily="var(--font-mono, monospace)">
                    ≠ 0.3 !
                  </text>
                </motion.g>
              )}

              {/* IEEE 754 info */}
              {step.showAddition && (
                <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
                  <rect x={40} y={210} width={320} height={70} rx={8} fill="var(--code-bg, var(--bg-elevated))" stroke="var(--border)" strokeWidth={1} />
                  <text x={200} y={232} textAnchor="middle" fill="var(--text-secondary)" fontSize={11} fontFamily="var(--font-mono, monospace)">IEEE 754 Double Precision:</text>
                  <text x={200} y={252} textAnchor="middle" fill="var(--text-primary)" fontSize={11} fontFamily="var(--font-mono, monospace)">1 sign + 11 exponent + 52 mantissa</text>
                  <text x={200} y={272} textAnchor="middle" fill="var(--warning)" fontSize={11} fontFamily="var(--font-mono, monospace)">= 64 bits total (only 52 for precision!)</text>
                </motion.g>
              )}

              {step.highlightError && (
                <motion.g initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
                  <rect x={40} y={295} width={320} height={90} rx={8} fill="var(--bg-elevated)" stroke="var(--success)" strokeWidth={2} />
                  <text x={200} y={318} textAnchor="middle" fill="var(--success)" fontSize={12} fontWeight={700} fontFamily="var(--font-mono, monospace)">💡 Safe comparison:</text>
                  <text x={200} y={340} textAnchor="middle" fill="var(--text-primary)" fontSize={11} fontFamily="var(--font-mono, monospace)">Math.abs(0.1+0.2-0.3)</text>
                  <text x={200} y={358} textAnchor="middle" fill="var(--text-primary)" fontSize={11} fontFamily="var(--font-mono, monospace)">  {'<'} Number.EPSILON</text>
                  <text x={200} y={378} textAnchor="middle" fill="var(--accent)" fontSize={11} fontFamily="var(--font-mono, monospace)">// → true ✓</text>
                </motion.g>
              )}
            </motion.g>
          )}

          {/* Binary side */}
          {step.showBinary01 && <BinaryTable rows={binaryRows01} label="0.1₁₀ = 0.0001100110..." color="var(--primary)" yOffset={40} />}
          {step.showBinary02 && <BinaryTable rows={binaryRows02} label="0.2₁₀ = 0.001100110..." color="var(--accent)" yOffset={230} />}

          <text x={350} y={452} textAnchor="middle" fill="var(--text-muted, var(--text-secondary))" fontSize={11} fontFamily="var(--font-mono, monospace)">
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
