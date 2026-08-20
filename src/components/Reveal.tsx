import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'

export function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduced = useReducedMotion()
  return <motion.div className={className} initial={false} whileInView={reduced ? undefined : { opacity: [0.92, 1], y: [12, 0] }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: .55, delay }}>{children}</motion.div>
}
