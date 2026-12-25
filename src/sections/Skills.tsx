import { motion, useReducedMotion } from 'framer-motion'
import { SplitText } from '../animations/SplitText'
import { Reveal } from '../animations/Reveal'
import { expo } from '../animations/easings'
import { skillGroups, tools } from '../data/profile'

const letters = ['A', 'B', 'C', 'D']
// Swatch colours are decorative (not brand marks): ink, vermilion, navy.
const swatches = ['var(--color-ink)', 'var(--color-vermilion)', 'var(--color-navy)']

/** Skills set as a type-specimen sheet: hover any word to switch it to the italic cut. */
export function Skills() {
  const reduce = useReducedMotion()
  return (
    <section aria-labelledby="skills-title" className="bg-ink px-5 py-24 text-paper md:px-10 md:py-40">
      <div className="flex flex-wrap items-end justify-between gap-6 border-b border-paper/15 pb-8">
        <h2 id="skills-title">
          <SplitText text="Specimen" className="block font-display text-[clamp(3.2rem,8vw,8rem)] font-bold leading-[0.85] tracking-[-0.05em]" />
          <SplitText text="of skills" by="words" delay={0.12} className="block font-serif text-[clamp(2.4rem,5vw,5rem)] italic leading-none text-paper/80" />
        </h2>
        <p className="mono-label max-w-xs opacity-60">No percentages. Just the practice — as listed on the resume.</p>
      </div>

      <div className="divide-y divide-paper/15">
        {skillGroups.map((g, gi) => (
          <div key={g.id} className="grid gap-6 py-10 md:grid-cols-12 md:py-14">
            <div className="flex items-start gap-4 md:col-span-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-paper/30 font-serif italic">{letters[gi]}</span>
              <span className="mono-label pt-2.5 opacity-70">{g.title}</span>
            </div>
            <ul className="flex flex-wrap items-baseline gap-x-3 gap-y-1 md:col-span-9" aria-label={g.title}>
              {g.items.map((s, i) => (
                <motion.li
                  key={s}
                  className="flex items-baseline"
                  initial={reduce ? false : { opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '0px 0px -10% 0px' }}
                  transition={{ duration: 0.9, ease: expo, delay: i * 0.04 }}
                >
                  <span className="group relative cursor-default font-display text-[clamp(1.7rem,3.6vw,3.4rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
                    <span className="transition-opacity duration-300 group-hover:opacity-0">{s}</span>
                    <span aria-hidden className="absolute inset-0 whitespace-nowrap font-serif font-normal italic tracking-normal text-vermilion opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      {s}
                    </span>
                  </span>
                  {i < g.items.length - 1 && <span aria-hidden className="ml-3 font-serif text-[clamp(1.4rem,2.6vw,2.4rem)] italic text-paper/30">/</span>}
                </motion.li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Tools as press swatch chips */}
      <div className="mt-10 grid gap-6 border-t border-paper/15 pt-14 md:grid-cols-12">
        <div className="md:col-span-3">
          <span className="mono-label opacity-70">Design tools</span>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 md:col-span-9">
          {tools.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08}>
              <div className="group overflow-hidden rounded-sm bg-paper text-ink transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-2 hover:rotate-[-1.5deg]">
                <div className="relative h-36 md:h-48" style={{ background: swatches[i] }}>
                  <span className="mono-label absolute left-4 top-4 text-paper/70">Tool {String(i + 1).padStart(2, '0')}</span>
                </div>
                <div className="p-4">
                  <p className="font-display text-2xl font-semibold tracking-[-0.02em]">{t.name}</p>
                  <p className="mono-label mt-1 opacity-60">{t.note}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
