import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'
import { expo } from './easings'

interface RevealProps {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
  as?: 'div' | 'li' | 'p' | 'section' | 'span' | 'figure'
}

/** Fade-and-rise when the element enters the viewport. */
export function Reveal({ children, className, delay = 0, y = 36, as = 'div' }: RevealProps) {
  const reduce = useReducedMotion()
  const Comp = motion[as]
  return (
    <Comp
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 1, ease: expo, delay }}
    >
      {children}
    </Comp>
  )
}

/** A hairline that draws itself across its container. */
export function DrawLine({ className = '', delay = 0 }: { className?: string; delay?: number }) {
  const reduce = useReducedMotion()
  return (
    <motion.span
      aria-hidden
      className={`block h-px origin-left bg-current opacity-25 ${className}`}
      initial={reduce ? false : { scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.4, ease: expo, delay }}
    />
  )
}
