import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { SplitText } from '../animations/SplitText'
import { DrawLine, Reveal } from '../animations/Reveal'
import { CropMarks } from '../components/PrintMarks'
import { education, initiatives, languages, profile } from '../data/profile'

/** Statement words that light up as you read down the section. */
function ScrollLitText({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] })
  const words = text.split(' ')
  return (
    <p ref={ref} className="font-display text-[clamp(1.8rem,3.6vw,3.6rem)] font-medium leading-[1.08] tracking-[-0.025em]">
      {words.map((w, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} still={!!reduce}>
          {w}
        </Word>
      ))}
    </p>
  )
}

function Word({ children, progress, range, still }: { children: string; progress: ReturnType<typeof useScroll>['scrollYProgress']; range: [number, number]; still: boolean }) {
  const opacity = useTransform(progress, range, [0.16, 1])
  return (
    <motion.span style={still ? undefined : { opacity }} className="mr-[0.25em] inline-block">
      {children}
    </motion.span>
  )
}

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="paper-grain bg-paper px-5 py-24 text-ink md:px-10 md:py-40">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <span className="mono-label opacity-60">(About)</span>
            <h2 id="about-title" className="mt-4">
              <SplitText text="Hello, I'm" by="words" className="block font-serif text-[clamp(2.4rem,4.4vw,4.4rem)] italic leading-none" />
              <SplitText text={profile.firstName} delay={0.15} className="block font-display text-[clamp(3.6rem,7.5vw,7.5rem)] font-bold leading-[0.9] tracking-[-0.05em]" />
            </h2>
            <Reveal delay={0.2} className="mt-6 flex flex-wrap gap-2">
              {profile.roles.map((r) => (
                <span key={r} className="mono-label rounded-full bg-ink px-3 py-1.5 text-paper">
                  {r}
                </span>
              ))}
            </Reveal>
          </div>
        </div>

        <div className="lg:col-span-7 lg:col-start-6">
          <ScrollLitText text="I design for screens and for print — interfaces that feel intuitive, and pages that read clearly. My focus is design consistency, usability and experiences shaped around the people who use them." />
          <Reveal className="mt-10 max-w-xl text-[17px] leading-relaxed text-ink-2">{profile.objective}</Reveal>

          {/* Education, set like a printed label */}
          <Reveal className="relative mt-20 bg-[#fbf8f2] p-6 shadow-[0_30px_60px_-40px_rgba(21,19,15,0.5)] md:p-10">
            <CropMarks className="text-ink/40" />
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <span className="mono-label text-vermilion">Education</span>
              <span className="mono-label opacity-60">
                {education.years} · {education.status}
              </span>
            </div>
            <p className="mt-6 font-display text-[clamp(1.6rem,3vw,2.6rem)] font-semibold leading-tight tracking-[-0.02em]">
              {education.degree}, <span className="font-serif font-normal italic">{education.field}</span>
            </p>
            <p className="mt-2 text-ink-2">
              {education.school}, {education.place}
            </p>
            <DrawLine className="my-6" />
            <dl className="grid gap-6 sm:grid-cols-3">
              <div>
                <dt className="mono-label opacity-60">CGPA</dt>
                <dd className="mt-1 font-display text-2xl font-semibold">{education.cgpa}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="mono-label opacity-60">Relevant study</dt>
                <dd className="mt-1 text-[15px] leading-relaxed">{education.relevantStudy.join(' · ')}</dd>
              </div>
            </dl>
          </Reveal>

          {/* Initiatives */}
          <div className="mt-20">
            <span className="mono-label opacity-60">Initiatives & learning</span>
            <ul className="mt-6 border-t border-line">
              {initiatives.map((it, i) => (
                <Reveal as="li" key={it.title} delay={i * 0.06} className="grid gap-3 border-b border-line py-6 md:grid-cols-[2.5rem_1fr_1.4fr]">
                  <span className="mono-label opacity-40">0{i + 1}</span>
                  <span className="font-display text-xl font-semibold tracking-[-0.01em]">
                    {it.title}
                    {'status' in it && <span className="mono-label ml-3 rounded-full border border-vermilion px-2 py-0.5 align-middle text-vermilion">{it.status}</span>}
                  </span>
                  <span className="text-[15px] leading-relaxed text-ink-2">{it.body}</span>
                </Reveal>
              ))}
            </ul>
          </div>

          {/* Languages */}
          <div className="mt-20">
            <span className="mono-label opacity-60">Languages</span>
            <Reveal className="mt-5 flex flex-wrap items-baseline gap-x-6 gap-y-3">
              {languages.map((l) => (
                <span key={l.name} className="font-serif text-[clamp(1.8rem,3vw,2.6rem)] italic leading-none">
                  {l.name}
                  {'level' in l && <sup className="mono-label ml-1.5 not-italic text-vermilion">{l.level}</sup>}
                </span>
              ))}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
