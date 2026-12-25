import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { SplitText } from '../../animations/SplitText'
import { Reveal } from '../../animations/Reveal'
import { Artwork } from '../../components/Artwork'
import { RollText } from '../../components/Nav'
import { CropMarks } from '../../components/PrintMarks'
import { artworksIn, captionFor } from '../../data/assets'
import type { Project } from '../../data/projects'

export function BrochureFeature({ project }: { project: Project }) {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const pages = artworksIn(project.assetFolder)
  const [active, setActive] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const titleX = useTransform(scrollYProgress, [0, 1], ['-4%', '4%'])
  const current = pages[active] ?? pages[0]

  return (
    <section ref={ref} className="paper-grain relative overflow-hidden bg-paper text-ink" aria-labelledby="work-brochure">
      <div className="relative px-5 py-24 md:px-10 md:py-32">
        <div className="flex items-center justify-between border-b border-line pb-4">
          <div className="flex items-center gap-4">
            <span className="font-display text-sm font-semibold text-vermilion">{project.number}</span>
            <span className="h-px w-10 bg-ink/20" />
            <span className="mono-label opacity-70">{project.category}</span>
          </div>
          <span className="mono-label opacity-50">{pages.length} pages</span>
        </div>

        <motion.h3 id="work-brochure" style={reduce ? undefined : { x: titleX }} className="relative mt-8 whitespace-nowrap font-serif text-[clamp(4.5rem,16vw,16rem)] italic leading-[0.82] tracking-[-0.02em]">
          <SplitText text={project.title} stagger={0.04} />
        </motion.h3>

        <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <SplitText as="p" by="words" text={project.subtitle} delay={0.15} className="block font-display text-[clamp(1.6rem,2.8vw,2.6rem)] font-medium tracking-[-0.02em] text-vermilion" />
            <Reveal delay={0.2} className="mt-6 max-w-md text-[17px] leading-relaxed text-ink-2">
              {project.summary}
            </Reveal>
            <Reveal delay={0.3} className="mt-8 flex flex-wrap gap-2">
              {[...project.tools, ...project.disciplines].map((t) => (
                <span key={t} className="mono-label rounded-full border border-line px-3 py-1.5">
                  {t}
                </span>
              ))}
            </Reveal>
            <Reveal delay={0.4} className="mt-10">
              <Link to={project.path} className="group inline-flex items-center gap-3 border-b border-ink pb-1 text-lg font-medium">
                <RollText>Read the case study</RollText>
                <ArrowUpRight size={18} className="transition-transform duration-500 group-hover:rotate-45" />
              </Link>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Link to={project.path} data-cursor="Read" aria-label="Open the brochure case study" className="group block">
              <div className="relative mx-auto w-full max-w-[420px] shadow-[0_45px_90px_-45px_rgba(21,19,15,0.6)] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-2">
                <CropMarks className="text-ink/35" />
                {current && (
                  <Artwork key={current.id} art={current} alt={`Brochure — ${captionFor(current.id)}`} fit="contain" reveal={false} sizes="(min-width:1024px) 420px, 90vw" className="bg-white" />
                )}
              </div>
            </Link>
            {current && <p className="mono-label mt-4 text-center opacity-60">{captionFor(current.id)} · Page {String(active + 1).padStart(2, '0')} of {String(pages.length).padStart(2, '0')}</p>}

            <div className="-mx-5 mt-8 flex gap-3 overflow-x-auto px-5 pb-2 md:mx-0 md:px-0" role="group" aria-label="Brochure pages">
              {pages.map((p, i) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-pressed={active === i}
                  aria-label={`Preview page ${i + 1}`}
                  className={`relative w-[72px] shrink-0 overflow-hidden bg-white transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 sm:w-[84px] ${active === i ? 'ring-2 ring-vermilion ring-offset-2 ring-offset-paper' : 'opacity-65 hover:opacity-100'}`}
                >
                  <img src={p.src} srcSet={p.srcSet} sizes="84px" width={p.width} height={p.height} alt="" loading="lazy" decoding="async" className="block h-auto w-full" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
