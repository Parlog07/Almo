import { Check, Radio, Wifi, CreditCard } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { useState } from 'react'

export function TerminalVisual({ 
  compact = false, 
  accent = '#38bdf8', 
  name = 'PAX A920' 
}: { 
  compact?: boolean
  accent?: string
  name?: string 
}) {
  const reduced = useReducedMotion()
  const [tapped, setTapped] = useState(false)

  const handleTap = () => {
    setTapped(true)
    setTimeout(() => setTapped(false), 2000)
  }

  return (
    <div 
      className={`terminal-stage ${compact ? 'terminal-stage--compact' : ''}`} 
      style={{ '--accent': accent } as React.CSSProperties}
      onClick={handleTap}
    >
      <motion.div 
        className="terminal" 
        whileHover={reduced ? {} : { rotateY: -8, rotateX: 4, y: -8 }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: 'spring', stiffness: 180, damping: 15 }}
      >
        <div className="terminal-printer" />
        <div className="terminal-screen">
          <span className="terminal-label">{name}</span>
          <motion.div 
            className="approval" 
            initial={reduced ? false : { scale: 0.6, opacity: 0 }}
            animate={tapped ? { scale: [1, 1.25, 1], rotate: [0, 10, 0] } : { scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Check />
          </motion.div>
          <strong>{tapped ? 'Paiement en cours...' : compact ? 'Prêt à encaisser' : 'Paiement approuvé'}</strong>
          <small>•••• 4821</small>
          <div className="total">
            <span>TOTAL</span>
            <b>{tapped ? '84,20 $' : '84,20 $'}</b>
          </div>
        </div>
        <div className="terminal-base">
          <Radio />
          <div className="keys">
            {Array.from({ length: 9 }).map((_, i) => (
              <i key={i} />
            ))}
          </div>
        </div>
      </motion.div>

      {!compact && (
        <>
          <motion.div 
            className="float-card"
            animate={reduced ? {} : { y: [0, -10, 0], rotate: [-14, -12, -14] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <CreditCard size={20} />
            <span>ALMO TRUST</span>
            <b>•••• 4821</b>
          </motion.div>

          <motion.div 
            className="status-chip"
            animate={reduced ? {} : { y: [0, 8, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          >
            <span><Wifi /></span>
            <div>
              <small>TRANSACTION</small>
              <b>{tapped ? 'Traitement instantané' : 'Autorisation reçue'}</b>
            </div>
            <Check />
          </motion.div>
        </>
      )}
    </div>
  )
}
