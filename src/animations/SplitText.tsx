import { motion, useInView, useReducedMotion } from 'framer-motion'
import { useRef, type ElementType } from 'react'
import { expo } from './easings'

// Split by grapheme cluster, not code point, so scripts with combining marks
// (e.g. Kannada vowel signs) stay intact.
const segmenter = typeof Intl !== 'undefined' && 'Segmenter' in Intl ? new Intl.Segmenter(undefined, { granularity: 'grapheme' }) : null
const graphemes = (s: string) => (segmenter ? Array.from(segmenter.segment(s), (x) => x.segment) : [...s])

interface SplitTextProps {
  text: string
  as?: ElementType
  className?: string
  /** 'chars' for display type, 'words' for longer lines. */
  by?: 'chars' | 'words'
  delay?: number
  stagger?: number
  /** Animate on mount instead of when scrolled into view. */
  immediate?: boolean
  wordClassName?: string
}

/**
 * Masked, staggered text reveal. Screen readers get the plain string from a visually
 * hidden copy; the split spans are hidden from the accessibility tree.
 */
export function SplitText({
  text,
  as: Tag = 'span',
  className,
  by = 'chars',
  delay = 0,
  stagger,
  immediate = false,
  wordClassName,
}: SplitTextProps) {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -12% 0px' })
  const reduce = useReducedMotion()
  const show = immediate || inView
  const step = stagger ?? (by === 'chars' ? 0.028 : 0.06)
  const words = text.split(' ')
  let i = 0

  return (
    <Tag ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      {words.map((word, w) => (
        <span key={w} aria-hidden className={`inline-block whitespace-nowrap ${wordClassName ?? ''}`}>
          {(by === 'chars' ? graphemes(word) : [word]).map((part, c) => {
            const index = i++
            return (
              <span key={c} className="inline-block overflow-hidden pb-[0.08em] -mb-[0.08em] align-bottom">
                <motion.span
                  className="inline-block will-change-transform"
                  initial={reduce ? false : { y: '110%', rotate: 4 }}
                  animate={show ? { y: '0%', rotate: 0 } : undefined}
                  transition={{ duration: 1.05, ease: expo, delay: delay + index * step }}
                >
                  {part}
                </motion.span>
              </span>
            )
          })}
          {w < words.length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
    </Tag>
  )
}
