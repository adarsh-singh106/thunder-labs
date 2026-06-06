import { CheckCircle2 } from 'lucide-react'

interface PhaseNavProps {
  currentPhase: number
  onPhaseChange: (phase: number) => void
  completedPhases: boolean[]
}

const phaseLabels = [
  { num: '01', label: 'Explain' },
  { num: '02', label: 'Try' },
  { num: '03', label: 'Predict' },
]

export default function PhaseNav({
  currentPhase,
  onPhaseChange,
  completedPhases,
}: PhaseNavProps) {
  return (
    <div
      style={{
        display: 'flex',
        gap: 0,
        borderBottom: '1px solid var(--border)',
        marginBottom: 32,
      }}
    >
      {phaseLabels.map((phase, i) => {
        const isActive = currentPhase === i
        const isComplete = completedPhases[i]

        return (
          <button
            key={i}
            onClick={() => onPhaseChange(i)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '12px 24px',
              background: 'transparent',
              border: 'none',
              borderBottom: isActive
                ? '2px solid var(--primary)'
                : '2px solid transparent',
              cursor: 'pointer',
              color: isActive
                ? 'var(--text-primary)'
                : 'var(--text-muted)',
              fontSize: 14,
              fontWeight: isActive ? 600 : 400,
              transition: 'all 0.2s ease',
            }}
          >
            {isComplete ? (
              <CheckCircle2 size={16} style={{ color: 'var(--success)' }} />
            ) : (
              <span
                style={{
                  fontSize: 11,
                  fontFamily: 'var(--font-mono)',
                  color: isActive
                    ? 'var(--primary)'
                    : 'var(--text-muted)',
                  fontWeight: 600,
                }}
              >
                {phase.num}
              </span>
            )}
            <span>{phase.label}</span>
          </button>
        )
      })}
    </div>
  )
}
