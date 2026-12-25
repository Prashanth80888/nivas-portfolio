import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { SplitText } from '../../animations/SplitText'
import { Reveal } from '../../animations/Reveal'
import { Artwork } from '../../components/Artwork'
import { RollText } from '../../components/Nav'
import { artworksIn, captionFor } from '../../data/assets'
import type { Project } from '../../data/projects'

export function ReclinerFeature({ project }: { project: Project }) {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const cards = artworksIn(project.assetFolder)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const titleX = useTransform(scrollYProgress, [0, 1], ['-3%', '3%'])

  return (
    <section ref={ref} className="relative overflow-hidden bg-slate-deep text-slate-mist" aria-labelledby="work-recliner">
      <div aria-hidden className="pointer-events-none absolute right-[-10%] top-[20%] h-[70vmax] w-[70vmax] rounded-full bg-[radial-gradient(closest-side,rgba(200,163,123,0.22),transparent_70%)]" />
      <div className="relative px-5 py-24 md:px-10 md:py-32">
        <div className="flex items-center justify-between border-b border-slate-mist/15 pb-4">
          <div className="flex items-center gap-4">
            <span className="font-display text-sm font-semibold text-slate-accent">{project.number}</span>
            <span className="h-px w-10 bg-slate-mist/25" />
            <span className="mono-label opacity-70">{project.category}</span>
          </div>
          <span className="mono-label opacity-50">{cards.length} visuals</span>
        </div>

        <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <motion.h3 id="work-recliner" style={reduce ? undefined : { x: titleX }} className="font-display text-[clamp(4rem,11vw,10rem)] font-bold leading-[0.84] tracking-[-0.06em]">
              <SplitText text={project.title} />
            </motion.h3>
            <SplitText as="p" by="words" text={project.subtitle} delay={0.15} className="mt-4 block font-serif text-[clamp(1.8rem,3vw,2.8rem)] italic text-slate-accent" />
            <Reveal delay={0.2} className="mt-7 max-w-md text-[17px] leading-relaxed opacity-75">
              {project.summary}
            </Reveal>
            <Reveal delay={0.3} className="mt-8 flex flex-wrap gap-2">
              {[...project.tools, ...project.disciplines].map((t) => (
                <span key={t} className="mono-label rounded-full border border-slate-mist/20 px-3 py-1.5">
                  {t}
                </span>
              ))}
            </Reveal>
            <Reveal delay={0.4} className="mt-10">
              <Link to={project.path} className="group inline-flex items-center gap-3 border-b border-slate-mist pb-1 text-lg font-medium">
                <RollText>Open the presentation</RollText>
                <ArrowUpRight size={18} className="transition-transform duration-500 group-hover:rotate-45" />
              </Link>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
              {cards.map((card, i) => (
                <motion.figure
                  key={card.id}
                  initial={reduce ? false : { opacity: 0, y: 70 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: i * 0.14 }}
                  whileHover={reduce ? undefined : { y: -12 }}
                >
                  <Link to={project.path} data-cursor="View" aria-label={`Open ${captionFor(card.id)}`} className="group block">
                    <div className="overflow-hidden shadow-[0_45px_80px_-40px_rgba(0,0,0,0.8)] ring-1 ring-white/10">
                      <Artwork art={card} alt={`Recliner product visual — ${captionFor(card.id)}`} fit="contain" reveal={false} sizes="(min-width:640px) 32vw, 90vw" imgClassName="transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]" />
                    </div>
                  </Link>
                  <figcaption className="mono-label mt-3 opacity-60">Visual {String(i + 1).padStart(2, '0')}</figcaption>
                </motion.figure>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
