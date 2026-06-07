import { useState, useEffect } from 'react'
import { motion, Reorder } from 'framer-motion'
import { GripVertical, Sparkles } from 'lucide-react'
import { useSound } from '../../../hooks/useSound'
import Button from '../../ui/Button'

interface DragDropChallengeProps {
  items: string[]
  correctOrder: string[]
  onSuccess: () => void
}

export default function DragDropChallenge({ items, correctOrder, onSuccess }: DragDropChallengeProps) {
  // Initialize with the provided (scrambled) items
  const [order, setOrder] = useState<string[]>(items)
  const [isSuccess, setIsSuccess] = useState(false)
  const { playSound } = useSound()

  // Reset if items prop changes
  useEffect(() => {
    setOrder([...items])
    setIsSuccess(false)
  }, [items])

  // Automatically verify when order changes
  useEffect(() => {
    if (isSuccess) return
    const isCorrect = order.every((val, i) => val === correctOrder[i])
    if (isCorrect) {
      playSound('success')
      setIsSuccess(true)
      setTimeout(onSuccess, 1500)
    }
  }, [order, correctOrder, isSuccess, onSuccess, playSound])

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <Reorder.Group 
        axis="y" 
        values={order} 
        onReorder={setOrder}
        style={{ listStyleType: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8 }}
      >
        {order.map((item) => (
          <Reorder.Item 
            key={item} 
            value={item}
            style={{
              padding: '16px 20px',
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-md)',
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              cursor: isSuccess ? 'default' : 'grab',
              fontFamily: 'var(--font-mono)',
              fontSize: 14,
              color: 'var(--text-primary)',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
            }}
          >
            <GripVertical size={18} style={{ color: 'var(--text-muted)', cursor: isSuccess ? 'default' : 'grab' }} />
            {item}
          </Reorder.Item>
        ))}
      </Reorder.Group>

      {!isSuccess ? (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
            Drag to arrange (auto-verifies).
          </div>
          <Button onClick={() => {
            const isCorrect = order.every((val, i) => val === correctOrder[i])
            if (!isCorrect) playSound('pop')
          }}>Verify Manually</Button>
        </div>
      ) : (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ padding: '16px 20px', background: 'rgba(16, 185, 129, 0.1)', borderRadius: 'var(--radius-md)', border: '1px solid rgba(16, 185, 129, 0.3)', fontSize: 14, color: 'var(--success)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 10 }}>
          <Sparkles size={18} /> Perfect sequence!
        </motion.div>
      )}
    </div>
  )
}
