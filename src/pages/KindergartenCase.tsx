import { motion, useReducedMotion } from 'framer-motion'
import { SplitText } from '../animations/SplitText'
import { Reveal } from '../animations/Reveal'
import { expo } from '../animations/easings'
import { Artwork } from '../components/Artwork'
import { CaseHeading, Loupe, NextProject, Palette, ProjectMeta } from '../components/CaseKit'
import { ScreenCrop } from '../components/ScreenCrop'
import { artworksIn, captionFor } from '../data/assets'
import { getProject } from '../data/projects'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

const project = getProject('kindergarten-process-card')

const crops = [
  { x: 0, y: 0, w: 3189, h: 1500, label: 'Colour & header' },
  { x: 0, y: 1500, w: 3189, h: 1600, label: 'Visual steps' },
  { x: 0, y: 3100, w: 3189, h: 1624, label: 'Closing detail' },
] as const

export default function KindergartenCase() {
  useDocumentTitle('Kindergarten Process Card — Visual design')
  const reduce = useReducedMotion()
  const cards = artworksIn(project.assetFolder)
  const [first, second] = cards
  const detail = first ?? second

  return (
    <article className="bg-butter text-sunshine-ink">
      <section className="relative overflow-hidden px-5 pb-24 pt-28 md:px-10 md:pt-32">
        <div className="flex items-center justify-between border-b border-sunshine-ink/15 pb-4">
          <div className="flex items-center gap-4">
            <span className="font-display text-sm font-semibold text-magenta">{project.number}</span>
            <span className="mono-label opacity-70">{project.category}</span>
          </div>
          <span className="mono-label opacity-50">{cards.length} cards</span>
        </div>
        <h1 className="mt-10 max-w-5xl">
          <SplitText text="Kindergarten" immediate className="block font-display text-[clamp(3.2rem,9vw,9rem)] font-bold leading-[0.86] tracking-[-0.05em]" />
          <SplitText text="Process Card" by="words" immediate delay={0.2} className="mt-2 block font-serif text-[clamp(2.6rem,7vw,7rem)] italic leading-[0.9] text-magenta" />
        </h1>
        <div className="mt-12 grid grid-cols-2 gap-5 sm:gap-8 md:grid-cols-2 md:gap-12">
          {cards.map((card, i) => (
            <motion.div
              key={card.id}
              className={i ? 'mt-6 sm:mt-12' : ''}
              initial={reduce ? false : { opacity: 0, y: 90, rotate: i ? 3 : -3 }}
              animate={{ opacity: 1, y: 0, rotate: i ? 1.5 : -1.5 }}
              transition={{ duration: 1.4, ease: expo, delay: 0.25 + i * 0.15 }}
            >
              <div className="overflow-hidden bg-white shadow-[0_45px_80px_-35px_rgba(36,52,71,0.45)]">
                <img src={card.src} srcSet={card.srcSet} sizes="(min-width:768px) 42vw, 46vw" width={card.width} height={card.height} alt={`Kindergarten process card — ${captionFor(card.id)}`} className="h-auto w-full" />
              </div>
              <p className="mono-label mt-4 opacity-60">Card {String(i + 1).padStart(2, '0')}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="bg-white px-5 py-24 text-ink md:px-10 md:py-32">
        <CaseHeading index="01" kicker="Overview" title="Friendly steps for young learners.">
          {project.summary}
        </CaseHeading>
        <ProjectMeta
          className="mt-16"
          items={[
            { label: 'Discipline', value: project.disciplines.join(', ') },
            { label: 'Tool', value: project.tools.join(', ') },
            { label: 'Pieces', value: `${cards.length} process cards` },
            { label: 'Format', value: 'Portrait · print' },
          ]}
        />
      </section>

      <section className="bg-sunshine-ink px-5 py-24 text-white md:px-10 md:py-36">
        <CaseHeading index="02" kicker="Detail" title="Colour, shape and clarity up close.">
          Bright, approachable colour blocks break the process into distinct, readable moments for a kindergarten audience.
        </CaseHeading>
        <div className="mt-16 grid gap-6 sm:grid-cols-3">
          {crops.map((c, i) => (
            <Reveal key={c.label} delay={i * 0.1}>
              <div className="overflow-hidden bg-white">
                <ScreenCrop screenId={first?.id ?? 'kindergarten-process-card/frame-23'} x={c.x} y={c.y} w={c.w} h={c.h} alt={c.label} />
              </div>
              <p className="mono-label mt-3 opacity-60">{c.label}</p>
            </Reveal>
          ))}
        </div>
        {detail && (
          <Reveal className="mx-auto mt-20 max-w-xl">
            <Loupe art={detail} alt="Kindergarten process card under a magnifier" className="bg-white" />
            <p className="mono-label mt-4 opacity-60">Move across the card to look closer</p>
          </Reveal>
        )}
      </section>

      {second && (
        <section className="px-5 py-24 md:px-10 md:py-32">
          <CaseHeading index="03" kicker="The pair" title="Two cards, one visual language.">
            Both cards share the same proportions and soft pastel palette while varying colour emphasis across the steps.
          </CaseHeading>
          <div className="mx-auto mt-14 max-w-[440px] bg-white p-[3%] shadow-[0_45px_80px_-40px_rgba(36,52,71,0.4)]">
            <Artwork art={second} alt={`Kindergarten process card — ${captionFor(second.id)}`} fit="contain" reveal={false} sizes="(min-width:768px) 440px, 92vw" />
          </div>
        </section>
      )}

      {cards.length > 0 && (
        <section className="bg-white px-5 py-20 md:px-10 md:py-28">
          <span className="mono-label opacity-60">(04) Colour</span>
          <div className="mt-8">
            <Palette colors={[...new Set(cards.flatMap((c) => c.palette))].slice(0, 5).map((hex) => ({ hex }))} sampledFrom="the process cards" />
          </div>
        </section>
      )}

      <NextProject current="kindergarten-process-card" />
    </article>
  )
}
