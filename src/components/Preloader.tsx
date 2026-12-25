import { animate, motion, useMotionValue, useReducedMotion, useTransform } from 'framer-motion'
import { useEffect, useState } from 'react'
import { quart } from '../animations/easings'
import { ColorBar, CropMarks } from './PrintMarks'

const KEY = 'nm-intro-seen'

/**
 * First-visit-per-session intro (~1.4 s): a press counter runs to 100, then the sheet
 * lifts away. Skipped entirely with reduced motion or on repeat visits.
 */
export function Preloader({ onDone }: { onDone: () => void }) {
  const reduce = useReducedMotion()
  const [show] = useState(() => !reduce && typeof window !== 'undefined' && !sessionStorage.getItem(KEY))
  const [leaving, setLeaving] = useState(false)
  const count = useMotionValue(0)
  const rounded = useTransform(count, (v) => String(Math.round(v)).padStart(3, '0'))

  useEffect(() => {
    if (!show) {
      onDone()
      return
    }
    sessionStorage.setItem(KEY, '1')
    const controls = animate(count, 100, {
      duration: 1.1,
      ease: [0.65, 0, 0.35, 1],
      onComplete: () => {
        setLeaving(true)
        window.setTimeout(onDone, 350)
      },
    })
    return () => controls.stop()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (!show) return null

  return (
    <motion.div
      aria-hidden
      className="fixed inset-0 z-[400] flex flex-col justify-between bg-ink p-5 text-paper md:p-10"
      initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      animate={leaving ? { clipPath: 'inset(0% 0% 100% 0%)' } : undefined}
      transition={{ duration: 0.9, ease: quart }}
    >
      <div className="flex items-center justify-between">
        <span className="mono-label">Nivaas M — Portfolio</span>
        <ColorBar />
      </div>
      <div className="relative mx-auto w-full max-w-[min(80vw,900px)]">
        <CropMarks inset={-18} className="text-paper/60" animate={false} />
        <div className="flex items-end justify-between border-y border-paper/15 py-6">
          <span className="font-serif text-[clamp(2rem,6vw,5rem)] italic leading-none">Screen & Paper</span>
          <motion.span className="font-display text-[clamp(3rem,12vw,10rem)] font-bold leading-[0.8] tracking-[-0.05em] tabular-nums">{rounded}</motion.span>
        </div>
      </div>
      <div className="flex items-center justify-between">
        <span className="mono-label opacity-60">Preparing the press</span>
        <span className="mono-label opacity-60">Bangalore, IN</span>
      </div>
    </motion.div>
  )
}
