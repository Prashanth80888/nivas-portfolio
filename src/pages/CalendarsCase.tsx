import { motion, useReducedMotion } from 'framer-motion'
import { SplitText } from '../animations/SplitText'
import { Reveal } from '../animations/Reveal'
import { expo } from '../animations/easings'
import { Artwork } from '../components/Artwork'
import { CaseHeading, Loupe, NextProject, Palette, ProjectMeta } from '../components/CaseKit'
import { ScreenCrop } from '../components/ScreenCrop'
import { artworksIn } from '../data/assets'
import { getProject } from '../data/projects'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

const project = getProject('calendars-2027')

const crops = [
  { x: 0, y: 0, w: 3508, h: 1100, label: 'Header band' },
  { x: 0, y: 1100, w: 3508, h: 2200, label: 'Date grid' },
  { x: 0, y: 3500, w: 3508, h: 1461, label: 'Photographic strip' },
] as const

export default function CalendarsCase() {
  useDocumentTitle('Calendar 2027 — Wall calendar design')
  const reduce = useReducedMotion()
  const page = artworksIn(project.assetFolder)[0]
  const id = page?.id ?? 'calendar/frame-8'

  return (
    <article className="bg-lavender text-plum">
      <section className="relative overflow-hidden px-5 pb-24 pt-28 md:px-10 md:pt-32">
        <div className="flex items-center gap-4">
          <span className="font-display text-sm font-semibold text-plum-accent">{project.number}</span>
          <span className="h-px w-10 bg-plum/25" />
          <span className="mono-label opacity-70">{project.category}</span>
        </div>
        <div className="relative grid gap-12 pt-8 lg:grid-cols-12 lg:items-end">
          <h1 className="lg:col-span-7">
            <span className="sr-only">{project.title}</span>
            <span aria-hidden className="block whitespace-nowrap font-display text-[clamp(7rem,22vw,22rem)] font-bold leading-[0.78] tracking-[-0.07em]">
              <SplitText text="202" immediate />
              <SplitText text="7" immediate delay={0.15} className="text-plum-accent" />
            </span>
            <SplitText text={project.subtitle} by="words" immediate delay={0.35} className="mt-6 block font-serif text-[clamp(2rem,4.4vw,4rem)] italic" />
          </h1>
          {page && (
            <motion.div
              className="mx-auto w-full max-w-[340px] bg-white p-[3%] shadow-[0_45px_90px_-40px_rgba(43,33,56,0.55)] lg:col-span-5"
              initial={reduce ? false : { opacity: 0, y: 100, rotate: 3 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ duration: 1.4, ease: expo, delay: 0.3 }}
            >
              <img src={page.src} srcSet={page.srcSet} sizes="340px" width={page.width} height={page.height} alt="Calendar 2027 page" className="h-auto w-full" />
            </motion.div>
          )}
        </div>
      </section>

      <section className="bg-white px-5 py-24 text-ink md:px-10 md:py-32">
        <CaseHeading index="01" kicker="Overview" title="A full month, made easy to read.">
          {project.summary}
        </CaseHeading>
        <ProjectMeta
          className="mt-16"
          items={[
            { label: 'Discipline', value: project.disciplines.join(', ') },
            { label: 'Tool', value: project.tools.join(', ') },
            { label: 'Format', value: 'Wall calendar · portrait' },
            { label: 'Source', value: '3508 × 4961' },
          ]}
        />
      </section>

      <section className="px-5 py-24 md:px-10 md:py-32" aria-label="Full calendar page">
        <span className="mono-label opacity-60">(02) The page</span>
        <SplitText as="h2" by="words" text="One clear composition." className="mt-3 block font-serif text-[clamp(2.6rem,6vw,6rem)] italic leading-none" />
        <Reveal className="mx-auto mt-12 max-w-[560px] bg-white p-[3%] shadow-[0_45px_90px_-45px_rgba(43,33,56,0.5)]">
          {page && <Artwork art={page} alt="Calendar 2027 full page" fit="contain" reveal={false} sizes="(min-width:768px) 560px, 92vw" />}
        </Reveal>
      </section>

      <section className="bg-plum px-5 py-24 text-white md:px-10 md:py-36">
        <CaseHeading index="03" kicker="Anatomy" title="Three bands of information.">
          A coloured header, a generous date area and a photographic closer give the page a clear top-to-bottom rhythm.
        </CaseHeading>
        <div className="mt-16 grid gap-8 md:mt-20 md:grid-cols-3">
          {crops.map((c, i) => (
            <Reveal key={c.label} delay={i * 0.1}>
              <div className="overflow-hidden bg-white">
                <ScreenCrop screenId={id} x={c.x} y={c.y} w={c.w} h={c.h} alt={c.label} />
              </div>
              <div className="mt-3 flex items-baseline justify-between">
                <span className="font-serif text-xl italic">{c.label}</span>
                <span className="mono-label opacity-60">{String(i + 1).padStart(2, '0')}</span>
              </div>
            </Reveal>
          ))}
        </div>
        {page && (
          <Reveal className="mx-auto mt-20 max-w-2xl">
            <Loupe art={page} alt="Calendar detail under a magnifier" zoom={2.2} className="bg-white" />
            <p className="mono-label mt-4 opacity-60">Move across the page to inspect the details</p>
          </Reveal>
        )}
      </section>

      {page && (
        <section className="px-5 py-24 md:px-10 md:py-32">
          <span className="mono-label opacity-60">(04) Colour</span>
          <div className="mt-8">
            <Palette colors={page.palette.slice(0, 5).map((hex) => ({ hex }))} sampledFrom="the calendar page" />
          </div>
        </section>
      )}

      <NextProject current="calendars-2027" />
    </article>
  )
}
