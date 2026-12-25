import { motion, useReducedMotion } from 'framer-motion'
import { MoveHorizontal } from 'lucide-react'
import { useRef, useState } from 'react'
import { SplitText } from '../animations/SplitText'
import { Reveal } from '../animations/Reveal'
import { expo } from '../animations/easings'
import { Lightbox } from '../components/Lightbox'
import { artworksIn, captionFor } from '../data/assets'

export function Archive() {
  const reduce = useReducedMotion()
  const viewport = useRef<HTMLDivElement>(null)
  const dragged = useRef(false)
  const [open, setOpen] = useState<number | null>(null)

  const items = artworksIn('archive').map((art) => ({
    art,
    title: captionFor(art.id),
  }))
  if (!items.length) return null

  return (
    <section id="archive" aria-labelledby="archive-title" className="paper-grain overflow-hidden bg-paper-2 py-24 text-ink md:py-36">
      <div className="grid gap-8 px-5 md:grid-cols-12 md:px-10">
        <h2 id="archive-title" className="md:col-span-7">
          <SplitText text="Visual" className="block font-display text-[clamp(3.2rem,8vw,8rem)] font-bold leading-[0.85] tracking-[-0.05em]" />
          <SplitText text="archive" delay={0.12} className="block font-serif text-[clamp(3.2rem,8vw,8rem)] italic leading-[0.85]" />
        </h2>
        <Reveal className="self-end md:col-span-4 md:col-start-9">
          <p className="text-[17px] leading-relaxed text-ink-2">Certificates, a social poster and a series of geometric pattern explorations — smaller pieces that show range in colour and composition.</p>
          <p className="mono-label mt-5 flex items-center gap-2 opacity-60">
            <MoveHorizontal size={14} /> Drag to explore · click to enlarge
          </p>
        </Reveal>
      </div>

      <div ref={viewport} className="mt-14 cursor-grab active:cursor-grabbing md:mt-20">
        <motion.ul
          drag={reduce ? false : 'x'}
          dragConstraints={viewport}
          dragElastic={0.08}
          onDragStart={() => (dragged.current = true)}
          onDragEnd={() => window.setTimeout(() => (dragged.current = false), 60)}
          className={`flex w-max items-end gap-5 px-5 md:gap-8 md:px-10 ${reduce ? 'max-w-none overflow-x-auto' : ''}`}
        >
          {items.map((it, i) => (
            <motion.li
              key={it.art.id}
              initial={reduce ? false : { opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: expo, delay: i * 0.06 }}
              className="shrink-0"
            >
              <button
                onClick={() => !dragged.current && setOpen(i)}
                data-cursor="Open"
                className="group block text-left"
                aria-label={`Enlarge ${it.title}`}
              >
                <div className="overflow-hidden bg-paper shadow-[0_30px_60px_-35px_rgba(21,19,15,0.6)]" style={{ height: i % 3 === 1 ? 'min(52vh,460px)' : 'min(62vh,560px)', aspectRatio: `${it.art.width} / ${it.art.height}`, background: it.art.color }}>
                  <img
                    src={it.art.src}
                    srcSet={it.art.srcSet}
                    sizes="40vw"
                    width={it.art.width}
                    height={it.art.height}
                    alt={it.title}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className="h-full w-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                  />
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-6">
                  <span className="font-serif text-xl italic">{it.title}</span>
                </div>
              </button>
            </motion.li>
          ))}
        </motion.ul>
      </div>

      <Lightbox items={items} index={open} onChange={setOpen} />
    </section>
  )
}
