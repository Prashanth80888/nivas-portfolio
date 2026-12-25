import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { SplitText } from '../../animations/SplitText'
import { Reveal } from '../../animations/Reveal'
import { Artwork } from '../../components/Artwork'
import { RollText } from '../../components/Nav'
import { artworksIn } from '../../data/assets'
import type { Project } from '../../data/projects'

export function CalendarsFeature({ project }: { project: Project }) {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const page = artworksIn(project.assetFolder)[0]
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const yearX = useTransform(scrollYProgress, [0, 1], ['-4%', '4%'])
  const tilt = useTransform(scrollYProgress, [0, 0.5, 1], [-2.5, 0, 2])

  return (
    <section ref={ref} className="relative overflow-hidden bg-lavender text-plum" aria-labelledby="work-calendars">
      <div className="relative grid gap-12 px-5 py-24 md:px-10 md:py-32 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <div className="flex items-center gap-4">
            <span className="font-display text-sm font-semibold text-plum-accent">{project.number}</span>
            <span className="h-px w-12 bg-plum/25" />
            <span className="mono-label opacity-70">{project.category}</span>
          </div>
          <motion.h3 id="work-calendars" style={reduce ? undefined : { x: yearX }} className="mt-6 font-display text-[clamp(5.5rem,15vw,14rem)] font-bold leading-[0.8] tracking-[-0.06em]">
            <span className="sr-only">{project.title}</span>
            <span aria-hidden className="whitespace-nowrap">
              <SplitText text="202" />
              <SplitText text="7" delay={0.12} className="text-plum-accent" />
            </span>
          </motion.h3>
          <SplitText as="p" by="words" text={project.subtitle} delay={0.2} className="mt-4 block font-serif text-[clamp(1.8rem,3vw,2.8rem)] italic" />
          <Reveal delay={0.25} className="mt-7 max-w-md text-[17px] leading-relaxed opacity-80">
            {project.summary}
          </Reveal>
          <Reveal delay={0.35} className="mt-8 flex flex-wrap gap-2">
            {[...project.tools, ...project.disciplines].map((t) => (
              <span key={t} className="mono-label rounded-full border border-plum/20 px-3 py-1.5">
                {t}
              </span>
            ))}
          </Reveal>
          <Reveal delay={0.45} className="mt-10">
            <Link to={project.path} className="group inline-flex items-center gap-3 border-b border-plum pb-1 text-lg font-medium">
              <RollText>Explore the calendar</RollText>
              <ArrowUpRight size={18} className="transition-transform duration-500 group-hover:rotate-45" />
            </Link>
          </Reveal>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <motion.div style={reduce ? undefined : { rotate: tilt }} className="mx-auto w-full max-w-[460px] origin-center">
            <Link to={project.path} data-cursor="Inspect" aria-label="Open the Calendar 2027 case study" className="group block">
              <div className="bg-white p-[3%] shadow-[0_45px_90px_-40px_rgba(43,33,56,0.55)] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-2">
                {page && (
                  <Artwork art={page} alt="Calendar 2027 page" fit="contain" reveal={false} sizes="(min-width:1024px) 460px, 92vw" className="bg-white" />
                )}
              </div>
            </Link>
            <p className="mono-label mt-5 text-center opacity-60">Original layout · 3508 × 4961</p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
