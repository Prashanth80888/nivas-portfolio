import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { SplitText } from '../../animations/SplitText'
import { Reveal } from '../../animations/Reveal'
import { PhoneMockup } from '../../components/PhoneMockup'
import { Magnetic } from '../../components/Magnetic'
import type { Project } from '../../data/projects'

const screens = [
  { id: 'food-app/04-detail-cheeseburger', alt: 'Foodgo product detail screen for a cheeseburger' },
  { id: 'food-app/02-home', alt: 'Foodgo home screen with search, category chips and burger cards' },
  { id: 'food-app/09-order-summary-payment', alt: 'Foodgo order summary and payment method screen' },
]

/** Dark cocoa stage; three real screens fan out from a stack as the section scrolls in. */
export function FoodgoFeature({ project }: { project: Project }) {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] })
  const spread = useTransform(scrollYProgress, [0.15, 1], [0, 1])
  const leftX = useTransform(spread, [0, 1], ['55%', '0%'])
  const rightX = useTransform(spread, [0, 1], ['-55%', '0%'])
  const leftR = useTransform(spread, [0, 1], [0, -9])
  const rightR = useTransform(spread, [0, 1], [0, 9])
  const sideY = useTransform(spread, [0, 1], ['0%', '9%'])
  const glow = useTransform(spread, [0, 1], [0.2, 0.75])
  const titleX = useTransform(scrollYProgress, [0, 1], ['8%', '0%'])

  const s = reduce
    ? {}
    : {
        left: { x: leftX, rotate: leftR, y: sideY },
        right: { x: rightX, rotate: rightR, y: sideY },
      }

  return (
    <section ref={ref} className="relative overflow-hidden bg-cocoa-deep text-mist" aria-labelledby="work-foodgo">
      <motion.div aria-hidden className="pointer-events-none absolute left-1/2 top-[55%] h-[90vmax] w-[90vmax] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ opacity: glow, background: 'radial-gradient(closest-side, rgba(239,42,57,0.55), rgba(239,42,57,0) 70%)' }} />

      <div className="relative grid gap-12 px-5 py-24 md:px-10 md:py-36 lg:grid-cols-12">
        <div className="lg:col-span-5 lg:pt-10">
          <div className="flex items-center gap-4">
            <span className="font-display text-sm font-semibold text-foodgo">{project.number}</span>
            <span className="h-px w-12 bg-mist/30" />
            <span className="mono-label opacity-70">{project.category}</span>
          </div>
          <motion.h3 id="work-foodgo" style={reduce ? undefined : { x: titleX }} className="mt-6 font-display text-[clamp(4.5rem,13vw,12rem)] font-bold leading-[0.82] tracking-[-0.06em]">
            <SplitText text={project.title} />
          </motion.h3>
          <SplitText as="p" by="words" text={project.subtitle} delay={0.2} className="mt-3 block font-serif text-[clamp(1.8rem,3vw,2.8rem)] italic text-foodgo-blush" />
          <Reveal delay={0.25} className="mt-8 max-w-md text-[17px] leading-relaxed text-mist/75">
            {project.summary}
          </Reveal>
          <Reveal delay={0.35} className="mt-8 flex flex-wrap gap-2">
            {[...project.tools, ...project.disciplines].map((t) => (
              <span key={t} className="mono-label rounded-full border border-mist/20 px-3 py-1.5">
                {t}
              </span>
            ))}
          </Reveal>
          <Reveal delay={0.45} className="mt-12">
            <Magnetic>
              <Link to={project.path} className="group inline-flex items-center gap-4 rounded-full bg-foodgo py-3 pl-7 pr-3 text-white transition-colors duration-500 hover:bg-white hover:text-cocoa">
                <span className="font-medium">View case study</span>
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-foodgo transition-transform duration-500 group-hover:rotate-45 group-hover:bg-foodgo group-hover:text-white">
                  <ArrowUpRight size={18} />
                </span>
              </Link>
            </Magnetic>
          </Reveal>
        </div>

        <Link to={project.path} data-cursor="View" aria-label="Open the Foodgo case study" className="relative flex items-center justify-center py-6 lg:col-span-7">
          <div className="relative flex w-full max-w-[680px] items-start justify-center">
            <motion.div style={s.left} className="relative z-0 w-[31%] -mr-[4%] mt-[8%] transition-[filter] duration-500 hover:brightness-110">
              <PhoneMockup screenId={screens[0].id} alt={screens[0].alt} tone="light" sizes="(min-width:1024px) 210px, 30vw" />
            </motion.div>
            <motion.div className="relative z-10 w-[36%]" whileHover={reduce ? undefined : { y: -14 }} transition={{ type: 'spring', stiffness: 200, damping: 20 }}>
              <PhoneMockup screenId={screens[1].id} alt={screens[1].alt} tone="light" sizes="(min-width:1024px) 250px, 36vw" />
            </motion.div>
            <motion.div style={s.right} className="relative z-0 w-[31%] -ml-[4%] mt-[8%] transition-[filter] duration-500 hover:brightness-110">
              <PhoneMockup screenId={screens[2].id} alt={screens[2].alt} tone="light" sizes="(min-width:1024px) 210px, 30vw" />
            </motion.div>
          </div>
        </Link>
      </div>
    </section>
  )
}
