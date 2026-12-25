import { motion, useReducedMotion } from 'framer-motion'
import { expo } from '../animations/easings'

/** Printer's crop marks at the four corners of the parent (which must be `relative`). */
export function CropMarks({ className = '', inset = -14, size = 22, animate = true }: { className?: string; inset?: number; size?: number; animate?: boolean }) {
  const reduce = useReducedMotion()
  const corners = [
    { top: inset, left: inset, r: 0 },
    { top: inset, right: inset, r: 90 },
    { bottom: inset, right: inset, r: 180 },
    { bottom: inset, left: inset, r: 270 },
  ]
  return (
    <span aria-hidden className={`pointer-events-none absolute inset-0 ${className}`}>
      {corners.map(({ r, ...pos }, i) => (
        <motion.svg
          key={i}
          width={size}
          height={size}
          viewBox="0 0 22 22"
          className="absolute"
          style={{ ...pos, rotate: r }}
          initial={animate && !reduce ? { opacity: 0, scale: 0.4 } : false}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: expo, delay: 0.1 + i * 0.06 }}
        >
          <path d="M0 8H6M8 0V6" stroke="currentColor" strokeWidth="1" fill="none" />
        </motion.svg>
      ))}
    </span>
  )
}

export function RegistrationMark({ className = '', size = 28 }: { className?: string; size?: number }) {
  return (
    <svg aria-hidden width={size} height={size} viewBox="0 0 28 28" className={className}>
      <circle cx="14" cy="14" r="8" fill="none" stroke="currentColor" strokeWidth="1" />
      <circle cx="14" cy="14" r="3.5" fill="currentColor" />
      <path d="M14 0V28M0 14H28" stroke="currentColor" strokeWidth="1" />
    </svg>
  )
}

/** CMYK + spot colour bar, as printed along a sheet's trim. */
export function ColorBar({ className = '', spot = 'var(--color-vermilion)' }: { className?: string; spot?: string }) {
  const chips = ['var(--color-cyan)', 'var(--color-magenta)', 'var(--color-yellow)', 'var(--color-ink)', spot]
  return (
    <span aria-hidden className={`inline-flex gap-[3px] ${className}`}>
      {chips.map((c, i) => (
        <span key={i} className="block h-2.5 w-2.5" style={{ background: c }} />
      ))}
    </span>
  )
}
