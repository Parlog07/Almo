import { Check, Radio, Wifi } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'

export function TerminalVisual({ compact = false, accent = '#66f0c2', name = 'Almo One' }: { compact?: boolean; accent?: string; name?: string }) {
  const reduced = useReducedMotion()
  return <div className={`terminal-stage ${compact ? 'terminal-stage--compact' : ''}`} style={{ '--accent': accent } as React.CSSProperties}>
    <motion.div className="terminal" whileHover={reduced ? {} : { rotateY: -6, rotateX: 3, y: -6 }} transition={{ type: 'spring', stiffness: 150 }}>
      <div className="terminal-printer" />
      <div className="terminal-screen"><span className="terminal-label">{name}</span><motion.div className="approval" initial={reduced ? false : { scale: .7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: .8 }}><Check /></motion.div><strong>{compact ? 'Ready' : 'Paiement approuvé'}</strong><small>•••• 4821</small><div className="total"><span>TOTAL</span><b>84,20 $</b></div></div>
      <div className="terminal-base"><Radio /><div className="keys">{Array.from({ length: 9 }).map((_, i) => <i key={i} />)}</div></div>
    </motion.div>
    {!compact && <><motion.div className="signal signal--one" animate={reduced ? {} : { pathLength: [0, 1, 1], opacity: [0, 1, 0] }} transition={{ duration: 2.5, repeat: Infinity }} /><div className="float-card"><Radio /><span>ALMO</span><b>•••• 4821</b></div><div className="status-chip"><span><Wifi /></span><div><small>TRANSACTION</small><b>Autorisation reçue</b></div><Check /></div></>}
  </div>
}
