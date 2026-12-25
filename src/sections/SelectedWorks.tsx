import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDownRight } from 'lucide-react'
import { SplitText } from '../animations/SplitText'
import { Reveal } from '../animations/Reveal'
import { expo } from '../animations/easings'
import { visibleProjects, type ProjectSlug, type Project } from '../data/projects'
import { useScrollTo } from '../hooks/useSmoothScroll'
import { FoodgoFeature } from './works/FoodgoFeature'
import { BrochureFeature } from './works/BrochureFeature'
import { CalendarsFeature } from './works/CalendarsFeature'
import { KindergartenFeature } from './works/KindergartenFeature'
import { ReclinerFeature } from './works/ReclinerFeature'

const features: Record<ProjectSlug, (p: { project: Project }) => React.JSX.Element> = {
  foodgo: FoodgoFeature,
  brochure: BrochureFeature,
  'calendars-2027': CalendarsFeature,
  'kindergarten-process-card': KindergartenFeature,
  recliner: ReclinerFeature,
}

export function SelectedWorks() {
  const reduce = useReducedMotion()
  const scrollTo = useScrollTo()
  const count = String(visibleProjects.length).padStart(2, '0')

  return (
    <section id="work" aria-labelledby="works-title" className="scroll-mt-0">
      <div className="paper-grain bg-paper px-5 pb-16 pt-28 md:px-10 md:pb-24 md:pt-40">
        <div className="grid gap-10 md:grid-cols-12">
          <h2 id="works-title" className="md:col-span-7">
            <span className="relative inline-block font-display text-[clamp(3.6rem,10vw,10rem)] font-bold leading-[0.85] tracking-[-0.055em]">
              <SplitText text="Selected" />
              <sup className="absolute left-full top-[0.5em] ml-[0.12em] font-sans text-[0.16em] font-medium tracking-normal text-vermilion">({count})</sup>
            </span>
            <SplitText text="works" delay={0.15} className="block font-serif text-[clamp(3.6rem,10vw,10rem)] italic leading-[0.85]" />
          </h2>
          <Reveal className="self-end md:col-span-4 md:col-start-9">
            <p className="text-[17px] leading-relaxed text-ink-2">Mobile interfaces, editorial print and product visuals, side by side. Every image here is taken from the original design files.</p>
          </Reveal>
        </div>

        <ol className="mt-16 border-t border-line md:mt-24">
          {visibleProjects.map((p, i) => (
            <motion.li
              key={p.slug}
              initial={reduce ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: expo, delay: i * 0.06 }}
              className="border-b border-line"
            >
              <button
                onClick={() => scrollTo(`#feature-${p.slug}`)}
                className="group grid w-full grid-cols-[3rem_1fr_auto] items-center gap-4 py-5 text-left md:grid-cols-[5rem_1fr_1fr_auto] md:py-7"
              >
                <span className="mono-label opacity-50">{p.number}</span>
                <span className="font-display text-[clamp(1.6rem,3.4vw,3.2rem)] font-semibold leading-none tracking-[-0.03em] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-3">
                  {p.title}
                </span>
                <span className="hidden md:block">
                  <span className="mono-label block opacity-60">{p.category}</span>
                  <span className="mt-1 block font-serif text-lg italic opacity-0 transition-opacity duration-500 group-hover:opacity-70">{p.subtitle}</span>
                </span>
                <span className="relative flex h-10 w-10 items-center justify-center rounded-full border border-line transition-all duration-500 group-hover:rotate-[-45deg] group-hover:border-transparent">
                  <span className="absolute inset-0 scale-0 rounded-full transition-transform duration-500 group-hover:scale-100" style={{ background: p.theme.accent }} aria-hidden />
                  <ArrowDownRight size={16} className="relative transition-colors duration-500 group-hover:text-white" />
                </span>
              </button>
            </motion.li>
          ))}
        </ol>
      </div>

      {visibleProjects.map((p) => {
        const Feature = features[p.slug]
        return (
          <div key={p.slug} id={`feature-${p.slug}`}>
            <Feature project={p} />
          </div>
        )
      })}
    </section>
  )
}
