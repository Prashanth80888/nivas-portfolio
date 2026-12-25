import { motion, useReducedMotion } from 'framer-motion'
import { SplitText } from '../animations/SplitText'
import { Reveal } from '../animations/Reveal'
import { expo } from '../animations/easings'
import { CaseHeading, Loupe, NextProject, Palette, ProjectMeta } from '../components/CaseKit'
import { PageTurn } from '../components/PageTurn'
import { ScreenCrop } from '../components/ScreenCrop'
import { CropMarks, ColorBar } from '../components/PrintMarks'
import { artworksIn, captionFor } from '../data/assets'
import { getProject } from '../data/projects'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

const project = getProject('brochure')

function mergedPalette(hexes: string[][]): { hex: string }[] {
  const seen: string[] = []
  const dist = (a: string, b: string) => {
    const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
    const [x, y] = [p(a), p(b)]
    return Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2])
  }
  for (const list of hexes) for (const h of list) if (seen.every((s) => dist(s, h) > 40)) seen.push(h)
  return seen.slice(0, 5).map((hex) => ({ hex }))
}

export default function BrochureCase() {
  useDocumentTitle('Brochure — Editorial print design')
  const reduce = useReducedMotion()
  const pages = artworksIn(project.assetFolder)
  const cover = pages[0]
  const detailSource = pages[2] ?? cover

  return (
    <article className="bg-paper text-ink">
      <section className="paper-grain relative overflow-hidden px-5 pb-20 pt-28 md:px-10 md:pt-32">
        <div className="flex items-center justify-between border-b border-line pb-4">
          <div className="flex items-center gap-4">
            <span className="font-display text-sm font-semibold text-vermilion">{project.number}</span>
            <span className="mono-label opacity-70">{project.category}</span>
          </div>
          <ColorBar />
        </div>
        <div className="grid gap-12 pt-10 lg:grid-cols-12 lg:items-end">
          <h1 className="lg:col-span-7">
            <SplitText text={project.title} immediate stagger={0.04} className="block font-serif text-[clamp(5rem,17vw,17rem)] italic leading-[0.8] tracking-[-0.02em]" />
            <SplitText text={project.subtitle} by="words" immediate delay={0.3} className="mt-4 block font-display text-[clamp(1.4rem,2.6vw,2.4rem)] font-medium tracking-[-0.02em] opacity-70" />
          </h1>
          {cover && (
            <div className="relative mx-auto w-full max-w-[440px] [perspective:1800px] lg:col-span-5">
              <motion.div
                className="relative origin-left bg-white shadow-[0_50px_90px_-40px_rgba(21,19,15,0.6)]"
                initial={reduce ? false : { rotateY: -60, opacity: 0, x: 60 }}
                animate={{ rotateY: 0, opacity: 1, x: 0 }}
                transition={{ duration: 1.8, ease: expo, delay: 0.35 }}
              >
                <CropMarks className="text-ink/35" />
                <img src={cover.src} srcSet={cover.srcSet} sizes="440px" width={cover.width} height={cover.height} alt={`Brochure — ${captionFor(cover.id)}`} className="h-auto w-full" />
              </motion.div>
            </div>
          )}
        </div>
      </section>

      <section className="px-5 py-24 md:px-10 md:py-32">
        <CaseHeading index="01" kicker="Overview" title="Composed for print, page by page.">
          {project.summary}
        </CaseHeading>
        <ProjectMeta
          className="mt-16"
          items={[
            { label: 'Discipline', value: project.disciplines.join(', ') },
            { label: 'Tool', value: project.tools.join(', ') },
            { label: 'Pages', value: `${pages.length} exported` },
            { label: 'Format', value: 'A4 portrait · print' },
          ]}
        />
      </section>

      <section className="bg-paper-2" aria-label="Flip through the brochure">
        <div className="px-5 pt-24 md:px-10 md:pt-32">
          <span className="mono-label opacity-60">(02) Flip through</span>
          <SplitText as="h2" by="words" text="Turn the pages." className="mt-3 block font-serif text-[clamp(2.6rem,6vw,6rem)] italic leading-none" />
        </div>
        <div className="py-10">
          <PageTurn pages={pages} label="Brochure" />
        </div>
      </section>

      <section className="bg-ink px-5 py-24 text-paper md:px-10 md:py-36">
        <CaseHeading index="03" kicker="Detail" title="Look closer at the type.">
          Move across the page to inspect typography, spacing and hierarchy at full resolution.
        </CaseHeading>
        {detailSource && (
          <Reveal className="mx-auto mt-16 max-w-3xl">
            <Loupe art={detailSource} alt="Brochure page under a magnifier" className="bg-white shadow-2xl" />
          </Reveal>
        )}
        <div className="mt-16 grid gap-6 sm:grid-cols-3">
          {[
            { id: pages[0]?.id ?? '', x: 0, y: 0, w: 7440, h: 2600, label: 'Header & title' },
            { id: pages[2]?.id ?? '', x: 0, y: 3200, w: 7440, h: 2600, label: 'Editorial band' },
            { id: pages[5]?.id ?? '', x: 0, y: 6200, w: 7440, h: 2600, label: 'Page composition' },
          ].map((c, i) => (
            <Reveal key={c.label} delay={i * 0.1}>
              <div className="overflow-hidden bg-white">
                <ScreenCrop screenId={c.id} x={c.x} y={c.y} w={c.w} h={c.h} alt={c.label} />
              </div>
              <p className="mono-label mt-3 opacity-60">{c.label}</p>
            </Reveal>
          ))}
        </div>
        <div className="mt-24">
          <span className="mono-label opacity-60">(04) Colour</span>
          <div className="mt-8">
            <Palette colors={mergedPalette(pages.map((p) => p.palette))} sampledFrom="the brochure pages" dark />
          </div>
        </div>
      </section>

      <NextProject current="brochure" />
    </article>
  )
}
