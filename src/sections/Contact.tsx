import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Check, Copy } from 'lucide-react'
import { useState } from 'react'
import { SplitText } from '../animations/SplitText'
import { Reveal } from '../animations/Reveal'
import { Magnetic } from '../components/Magnetic'
import { RollText } from '../components/Nav'
import { CropMarks, RegistrationMark } from '../components/PrintMarks'
import { LocalTime } from '../components/LocalTime'
import { profile, socials } from '../data/profile'

export function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden bg-ink px-5 pb-16 pt-28 text-paper md:px-10 md:pt-40">
      <div aria-hidden className="pointer-events-none absolute -right-[20vw] -top-[20vw] h-[60vw] w-[60vw] rounded-full bg-[radial-gradient(closest-side,rgba(232,67,45,0.28),transparent)]" />
      <RegistrationMark size={34} className="absolute right-6 top-8 text-paper/30 md:right-10" />

      <span className="mono-label opacity-60">(Contact)</span>
      <h2 id="contact-title" className="mt-6">
        <SplitText text="Let's design" by="words" className="block font-display text-[clamp(3.4rem,11vw,12rem)] font-bold leading-[0.85] tracking-[-0.055em]" />
        <span className="flex flex-wrap items-baseline gap-x-[0.32em]">
          <SplitText text="something" delay={0.15} className="font-serif text-[clamp(3.4rem,11vw,12rem)] italic leading-[0.9]" />
          <SplitText text="together." delay={0.3} className="font-serif text-[clamp(3.4rem,11vw,12rem)] italic leading-[0.9] text-vermilion" />
        </span>
      </h2>

      <div className="mt-16 grid gap-12 md:mt-24 md:grid-cols-12">
        <Reveal className="md:col-span-7">
          <div className="relative inline-block max-w-full px-1 py-3">
            <CropMarks className="text-paper/40" inset={-10} size={16} />
            <a href={`mailto:${profile.email}`} className="group block break-all font-display text-[clamp(1.6rem,4.6vw,4.4rem)] font-semibold leading-none tracking-[-0.035em]" data-cursor="Write">
              {profile.email}
              <span className="mt-3 block h-[2px] origin-left scale-x-0 bg-vermilion transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
            </a>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Magnetic>
              <a href={`mailto:${profile.email}`} className="group inline-flex items-center gap-3 rounded-full bg-paper px-6 py-3.5 font-medium text-ink transition-colors duration-500 hover:bg-vermilion hover:text-paper">
                Write an email
                <ArrowUpRight size={18} className="transition-transform duration-500 group-hover:rotate-45" />
              </a>
            </Magnetic>
            <button onClick={copy} className="inline-flex items-center gap-2 rounded-full border border-paper/25 px-5 py-3.5 text-sm transition-colors hover:border-paper" aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span key={copied ? 'y' : 'n'} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} className="inline-flex items-center gap-2">
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                  {copied ? 'Copied' : 'Copy address'}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </Reveal>

        <Reveal delay={0.15} className="md:col-span-4 md:col-start-9">
          <dl className="divide-y divide-paper/15 border-y border-paper/15">
            {socials.map((s) => (
              <div key={s.label} className="flex items-center justify-between py-4">
                <dt className="mono-label opacity-60">{s.label}</dt>
                <dd>
                  {s.url ? (
                    <a href={s.url} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-2 text-lg">
                      <RollText>{s.handle}</RollText>
                      <ArrowUpRight size={16} className="transition-transform duration-500 group-hover:rotate-45" />
                    </a>
                  ) : (
                    <span className="text-lg opacity-80">{s.handle}</span>
                  )}
                </dd>
              </div>
            ))}
            <div className="flex items-center justify-between py-4">
              <dt className="mono-label opacity-60">Based in</dt>
              <dd className="text-lg">Bangalore, India</dd>
            </div>
            <div className="flex items-center justify-between py-4">
              <dt className="mono-label opacity-60">Local time</dt>
              <dd className="text-lg tabular-nums">
                <LocalTime />
              </dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </section>
  )
}
