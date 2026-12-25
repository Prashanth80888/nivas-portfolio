import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { SplitText } from '../../animations/SplitText'
import { Reveal } from '../../animations/Reveal'
import { Artwork } from '../../components/Artwork'
import { RollText } from '../../components/Nav'
import { artworksIn, captionFor } from '../../data/assets'
import type { Project } from '../../data/projects'

export function KindergartenFeature({ project }: { project: Project }) {
  const reduce = useReducedMotion()
  const cards = artworksIn(project.assetFolder)

  return (
    <section className="relative overflow-hidden bg-butter text-sunshine-ink" aria-labelledby="work-kindergarten">
      <div className="relative px-5 py-24 md:px-10 md:py-32">
        <div className="flex items-center justify-between border-b border-sunshine-ink/15 pb-4">
          <div className="flex items-center gap-4">
            <span className="font-display text-sm font-semibold text-magenta">{project.number}</span>
            <span className="h-px w-10 bg-sunshine-ink/25" />
            <span className="mono-label opacity-70">{project.category}</span>
          </div>
          <span className="mono-label opacity-50">{cards.length} cards</span>
        </div>

        <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <h3 id="work-kindergarten" className="font-display text-[clamp(3.2rem,8vw,7rem)] font-bold leading-[0.88] tracking-[-0.05em]">
              <SplitText text="Kindergarten" />
              <SplitText text="Process Card" delay={0.12} className="block font-serif text-[clamp(2.6rem,6vw,5.2rem)] font-normal italic tracking-[-0.02em] text-magenta" />
            </h3>
            <Reveal delay={0.2} className="mt-7 max-w-md text-[17px] leading-relaxed opacity-80">
              {project.summary}
            </Reveal>
            <Reveal delay={0.3} className="mt-8 flex flex-wrap gap-2">
              {[...project.tools, ...project.disciplines].map((t) => (
                <span key={t} className="mono-label rounded-full border border-sunshine-ink/20 px-3 py-1.5">
                  {t}
                </span>
              ))}
            </Reveal>
            <Reveal delay={0.4} className="mt-10">
              <Link to={project.path} className="group inline-flex items-center gap-3 border-b border-sunshine-ink pb-1 text-lg font-medium">
                <RollText>View the cards</RollText>
                <ArrowUpRight size={18} className="transition-transform duration-500 group-hover:rotate-45" />
              </Link>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 gap-4 sm:gap-6">
              {cards.map((card, i) => (
                <motion.figure
                  key={card.id}
                  initial={reduce ? false : { opacity: 0, y: 80, rotate: i ? 4 : -4 }}
                  whileInView={{ opacity: 1, y: 0, rotate: i ? 2 : -2 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: i * 0.12 }}
                  whileHover={reduce ? undefined : { y: -14, rotate: 0 }}
                  className={i ? 'mt-8 sm:mt-14' : ''}
                >
                  <Link to={project.path} data-cursor="View" aria-label={`Open ${captionFor(card.id)}`} className="block">
                    <div className="overflow-hidden bg-white shadow-[0_40px_70px_-35px_rgba(36,52,71,0.45)]">
                      <Artwork art={card} alt={`Kindergarten process card — ${captionFor(card.id)}`} fit="contain" reveal={false} sizes="(min-width:768px) 32vw, 46vw" />
                    </div>
                  </Link>
                  <figcaption className="mono-label mt-3 opacity-60">Card {String(i + 1).padStart(2, '0')}</figcaption>
                </motion.figure>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
