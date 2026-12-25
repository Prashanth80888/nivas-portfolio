import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { useRef } from 'react'
import type { Artwork } from '../data/assets'
import { captionFor } from '../data/assets'

/**
 * A sticky stage where scrolling turns through real pages, one after another,
 * hinged on the left like a bound document. Reduced motion: a simple grid.
 */
export function PageTurn({ pages, label, tone = 'light' }: { pages: Artwork[]; label: string; tone?: 'light' | 'dark' }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  if (reduce || pages.length < 2) {
    return (
      <div className="grid gap-8 px-5 md:grid-cols-2 md:px-10">
        {pages.map((p) => (
          <figure key={p.id}>
            <img src={p.src} srcSet={p.srcSet} sizes="(min-width:768px) 45vw, 100vw" width={p.width} height={p.height} alt={`${label} — ${captionFor(p.id)}`} loading="lazy" className="h-auto w-full shadow-xl" />
            <figcaption className="mono-label mt-3 opacity-60">{captionFor(p.id)}</figcaption>
          </figure>
        ))}
      </div>
    )
  }

  const maxRatio = Math.max(...pages.map((p) => p.width / p.height))
  return (
    <div ref={ref} style={{ height: `${pages.length * 90 + 40}vh` }} className="relative">
      <div className="sticky top-0 flex h-svh items-center justify-center overflow-hidden px-5 [perspective:2200px]">
        <div className="relative h-[72svh]" style={{ aspectRatio: maxRatio }}>
          {pages.map((p, i) => (
            <TurningPage key={p.id} page={p} index={i} total={pages.length} progress={scrollYProgress} label={label} />
          ))}
        </div>
        <Counter progress={scrollYProgress} total={pages.length} tone={tone} />
      </div>
    </div>
  )
}

function TurningPage({ page, index, total, progress, label }: { page: Artwork; index: number; total: number; progress: MotionValue<number>; label: string }) {
  // Page i arrives during segment [i-1, i] (the first page is already in place).
  const seg = 1 / Math.max(1, total - 1)
  const start = index === 0 ? 0 : (index - 1) * seg
  const end = index === 0 ? 1 : index * seg
  const rotateY = useTransform(progress, [start, end], index === 0 ? [0, 0] : [-100, 0])
  const x = useTransform(progress, [start, end], index === 0 ? ['0%', '0%'] : ['30%', '0%'])
  const shade = useTransform(progress, [start, end], index === 0 ? [0, 0] : [0.5, 0])
  const opacity = useTransform(progress, [start, start + seg * 0.15], index === 0 ? [1, 1] : [0, 1])
  return (
    <motion.figure className="absolute inset-0 origin-left [transform-style:preserve-3d]" style={{ rotateY, x, opacity, zIndex: index + 1 }}>
      <img
        src={page.src}
        srcSet={page.srcSet}
        sizes="(min-width:1024px) 50vw, 90vw"
        width={page.width}
        height={page.height}
        alt={`${label} — ${captionFor(page.id)}`}
        loading={index < 2 ? 'eager' : 'lazy'}
        decoding="async"
        className="h-full w-full object-contain drop-shadow-[0_40px_50px_rgba(21,19,15,0.35)]"
      />
      <motion.span aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black to-transparent" style={{ opacity: shade }} />
    </motion.figure>
  )
}

function Counter({ progress, total, tone }: { progress: MotionValue<number>; total: number; tone: 'light' | 'dark' }) {
  const n = useTransform(progress, (p) => String(Math.min(total, Math.round(p * (total - 1)) + 1)).padStart(2, '0'))
  return (
    <div className={`mono-label absolute bottom-8 left-1/2 flex -translate-x-1/2 items-center gap-3 ${tone === 'dark' ? 'text-white/70' : 'opacity-60'}`}>
      <motion.span>{n}</motion.span>
      <span className="h-px w-10 bg-current" />
      <span>{String(total).padStart(2, '0')}</span>
    </div>
  )
}
