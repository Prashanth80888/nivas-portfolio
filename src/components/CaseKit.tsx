import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { SplitText } from '../animations/SplitText'
import { DrawLine, Reveal } from '../animations/Reveal'
import { expo } from '../animations/easings'
import type { Artwork } from '../data/assets'
import { nextProject, type ProjectSlug } from '../data/projects'

/** Label / value pairs under a case-study title. Only verified facts go in here. */
export function ProjectMeta({ items, className = '' }: { items: { label: string; value: ReactNode }[]; className?: string }) {
  return (
    <dl className={`grid grid-cols-2 gap-x-6 gap-y-6 md:grid-cols-4 ${className}`}>
      {items.map((it, i) => (
        <Reveal key={it.label} delay={0.08 * i}>
          <dt className="mono-label opacity-60">{it.label}</dt>
          <DrawLine className="my-3" delay={0.1 * i} />
          <dd className="text-[15px] leading-snug">{it.value}</dd>
        </Reveal>
      ))}
    </dl>
  )
}

/** Numbered section heading used inside case studies. */
export function CaseHeading({ index, kicker, title, children, className = '' }: { index: string; kicker: string; title: string; children?: ReactNode; className?: string }) {
  return (
    <header className={`grid gap-6 md:grid-cols-12 ${className}`}>
      <div className="md:col-span-3">
        <span className="mono-label opacity-60">
          ({index}) {kicker}
        </span>
      </div>
      <div className="md:col-span-9">
        <SplitText as="h2" by="words" text={title} className="block font-display text-[clamp(2.2rem,5.4vw,5.4rem)] font-semibold leading-[0.95] tracking-[-0.035em]" />
        {children && (
          <Reveal delay={0.2} className="mt-6 max-w-2xl text-lg leading-relaxed opacity-80">
            {children}
          </Reveal>
        )}
      </div>
    </header>
  )
}

/** Colour chips. `sampled` makes clear the values come from the artwork pixels. */
export function Palette({ colors, sampledFrom, dark = false }: { colors: { hex: string; name?: string }[]; sampledFrom: string; dark?: boolean }) {
  return (
    <div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {colors.map((c, i) => (
          <motion.div
            key={c.hex + i}
            className={`group overflow-hidden rounded-sm ring-1 ${dark ? 'ring-white/10' : 'ring-black/10'}`}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: expo, delay: i * 0.07 }}
          >
            <div className="h-32 origin-bottom transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-[1.08] md:h-44" style={{ background: c.hex }} />
            <div className={`flex items-baseline justify-between px-3 py-3 ${dark ? 'bg-white/5' : 'bg-white/60'}`}>
              <span className="text-sm font-medium">{c.name ?? `Swatch ${String(i + 1).padStart(2, '0')}`}</span>
              <span className="mono-label opacity-60">{c.hex}</span>
            </div>
          </motion.div>
        ))}
      </div>
      <p className="mono-label mt-4 opacity-50">Sampled from {sampledFrom}</p>
    </div>
  )
}

/** Hover magnifier for inspecting typography and details in large artwork. */
export function Loupe({ art, alt, zoom = 2.6, className = '' }: { art: Artwork; alt: string; zoom?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const [active, setActive] = useState(false)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const x = useSpring(mx, { stiffness: 500, damping: 40 })
  const y = useSpring(my, { stiffness: 500, damping: 40 })
  const bgx = useMotionValue(0)
  const bgy = useMotionValue(0)
  const bgSize = useMotionValue('0px 0px')
  const lens = 220

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    const px = e.clientX - r.left
    const py = e.clientY - r.top
    mx.set(px - lens / 2)
    my.set(py - lens / 2)
    bgSize.set(`${r.width * zoom}px ${r.height * zoom}px`)
    bgx.set(lens / 2 - px * zoom)
    bgy.set(lens / 2 - py * zoom)
  }

  return (
    <div
      ref={ref}
      className={`relative overflow-hidden ${className}`}
      onPointerEnter={(e) => e.pointerType === 'mouse' && !reduce && setActive(true)}
      onPointerLeave={() => setActive(false)}
      onPointerMove={onMove}
      data-cursor={active ? undefined : 'Inspect'}
    >
      <img src={art.src} srcSet={art.srcSet} sizes="(min-width: 1024px) 70vw, 100vw" width={art.width} height={art.height} alt={alt} loading="lazy" decoding="async" className="block h-auto w-full" />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 rounded-full shadow-[0_20px_60px_-10px_rgba(0,0,0,0.5)] ring-2 ring-white"
        style={{
          x,
          y,
          width: lens,
          height: lens,
          backgroundImage: `url(${art.src})`,
          backgroundSize: bgSize,
          backgroundPositionX: bgx,
          backgroundPositionY: bgy,
          backgroundRepeat: 'no-repeat',
        }}
        animate={{ opacity: active ? 1 : 0, scale: active ? 1 : 0.4 }}
        transition={{ duration: 0.35, ease: expo }}
      />
    </div>
  )
}

/** Large "next project" link that closes every case study. */
export function NextProject({ current, className = '' }: { current: ProjectSlug; className?: string }) {
  const next = nextProject(current)
  if (next.slug === current) return null
  return (
    <section className={`relative overflow-hidden ${className}`} style={{ background: next.theme.bg, color: next.theme.fg }}>
      <Link to={next.path} className="group block px-5 py-24 md:px-10 md:py-36" data-cursor="Next">
        <span className="mono-label opacity-60">Next project — {next.number}</span>
        <div className="mt-6 flex items-end justify-between gap-6">
          <span className="block font-display text-[clamp(3.5rem,13vw,13rem)] font-bold leading-[0.85] tracking-[-0.05em] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-4">
            {next.title}
          </span>
          <ArrowUpRight
            className="mb-[2vw] h-[8vw] w-[8vw] shrink-0 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-2 group-hover:translate-x-2 group-hover:rotate-45"
            strokeWidth={1}
            style={{ color: next.theme.accent }}
          />
        </div>
        <span className="mt-4 block font-serif text-2xl italic opacity-80">{next.subtitle}</span>
      </Link>
    </section>
  )
}
