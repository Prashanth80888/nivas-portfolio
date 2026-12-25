import { motion, useReducedMotion } from 'framer-motion'
import { SplitText } from '../animations/SplitText'
import { Reveal } from '../animations/Reveal'
import { expo } from '../animations/easings'
import { CaseHeading, Loupe, NextProject, Palette, ProjectMeta } from '../components/CaseKit'
import { ScreenCrop } from '../components/ScreenCrop'
import { artworksIn, captionFor } from '../data/assets'
import { getProject } from '../data/projects'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

const project = getProject('recliner')

const crops = [
  { x: 0, y: 0, w: 2000, h: 680, label: 'Upper composition' },
  { x: 0, y: 660, w: 2000, h: 700, label: 'Product focus' },
  { x: 0, y: 1320, w: 2000, h: 680, label: 'Material & detail' },
] as const

export default function ReclinerCase() {
  useDocumentTitle('Recliner — Product presentation')
  const reduce = useReducedMotion()
  const cards = artworksIn(project.assetFolder)
  const [first, second] = cards

  return (
    <article className="bg-slate-deep text-slate-mist">
      <section className="relative overflow-hidden px-5 pb-24 pt-28 md:px-10 md:pt-32">
        <div aria-hidden className="pointer-events-none absolute right-[-15%] top-[10%] h-[90vmax] w-[90vmax] rounded-full bg-[radial-gradient(closest-side,rgba(200,163,123,0.2),transparent_70%)]" />
        <div className="relative flex items-center justify-between border-b border-slate-mist/15 pb-4">
          <div className="flex items-center gap-4">
            <span className="font-display text-sm font-semibold text-slate-accent">{project.number}</span>
            <span className="mono-label opacity-70">{project.category}</span>
          </div>
          <span className="mono-label opacity-50">{cards.length} visuals</span>
        </div>
        <h1 className="relative mt-10">
          <SplitText text={project.title} immediate className="block font-display text-[clamp(4.5rem,14vw,14rem)] font-bold leading-[0.82] tracking-[-0.06em]" />
          <SplitText text={project.subtitle} by="words" immediate delay={0.2} className="mt-3 block font-serif text-[clamp(2rem,4vw,3.6rem)] italic text-slate-accent" />
        </h1>
        <div className="relative mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-10">
          {cards.map((card, i) => (
            <motion.div
              key={card.id}
              initial={reduce ? false : { opacity: 0, y: 90 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.4, ease: expo, delay: 0.25 + i * 0.15 }}
            >
              <div className="overflow-hidden shadow-[0_45px_90px_-40px_rgba(0,0,0,0.85)] ring-1 ring-white/10">
                <img src={card.src} srcSet={card.srcSet} sizes="(min-width:640px) 44vw, 92vw" width={card.width} height={card.height} alt={`Recliner product presentation — ${captionFor(card.id)}`} className="h-auto w-full" />
              </div>
              <p className="mono-label mt-4 opacity-60">Visual {String(i + 1).padStart(2, '0')}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="bg-slate-mist px-5 py-24 text-sunshine-ink md:px-10 md:py-32">
        <CaseHeading index="01" kicker="Overview" title="Form, comfort and material in focus.">
          {project.summary}
        </CaseHeading>
        <ProjectMeta
          className="mt-16"
          items={[
            { label: 'Discipline', value: project.disciplines.join(', ') },
            { label: 'Tool', value: project.tools.join(', ') },
            { label: 'Pieces', value: `${cards.length} square visuals` },
            { label: 'Format', value: '1:1 · product presentation' },
          ]}
        />
      </section>

      <section className="bg-[#172029] px-5 py-24 text-white md:px-10 md:py-36">
        <CaseHeading index="02" kicker="Detail" title="Light, tone and texture.">
          Deep blue-grey grounds set off warm upholstery and wood accents, keeping attention on the chair's silhouette.
        </CaseHeading>
        <div className="mt-16 grid gap-6 sm:grid-cols-3">
          {crops.map((c, i) => (
            <Reveal key={c.label} delay={i * 0.1}>
              <div className="overflow-hidden bg-white">
                <ScreenCrop screenId={first?.id ?? 'recliner/frame-125'} x={c.x} y={c.y} w={c.w} h={c.h} alt={c.label} />
              </div>
              <p className="mono-label mt-3 opacity-60">{c.label}</p>
            </Reveal>
          ))}
        </div>
        {second && (
          <Reveal className="mx-auto mt-20 max-w-xl">
            <Loupe art={second} alt="Recliner visual under a magnifier" className="bg-white" />
            <p className="mono-label mt-4 opacity-60">Move across the visual to inspect the details</p>
          </Reveal>
        )}
      </section>

      {cards.length > 0 && (
        <section className="bg-slate-mist px-5 py-20 text-sunshine-ink md:px-10 md:py-28">
          <span className="mono-label opacity-60">(03) Colour</span>
          <div className="mt-8">
            <Palette colors={[...new Set(cards.flatMap((c) => c.palette))].slice(0, 5).map((hex) => ({ hex }))} sampledFrom="the recliner visuals" />
          </div>
        </section>
      )}

      <NextProject current="recliner" />
    </article>
  )
}
