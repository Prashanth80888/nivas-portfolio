import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { useRef } from 'react'
import { SplitText } from '../animations/SplitText'
import { expo } from '../animations/easings'
import { Magnetic } from '../components/Magnetic'
import { PhoneMockup } from '../components/PhoneMockup'
import { ColorBar, CropMarks, RegistrationMark } from '../components/PrintMarks'
import { LocalTime } from '../components/LocalTime'
import { useSectionNav, RollText } from '../components/Nav'
import { profile } from '../data/profile'
import { useIntroDone } from '../layouts/introContext'

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const ready = useIntroDone()
  const reduce = useReducedMotion()
  const goSection = useSectionNav()

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const nameY = useTransform(scrollYProgress, [0, 1], ['0%', '-18%'])
  const phoneY = useTransform(scrollYProgress, [0, 1], ['0%', '-38%'])
  const phoneR = useTransform(scrollYProgress, [0, 1], [7, -2])
  const sheetY = useTransform(scrollYProgress, [0, 1], ['0%', '-14%'])
  const sheetR = useTransform(scrollYProgress, [0, 1], [-7, -12])

  // Pointer parallax (mouse only)
  const px = useSpring(useMotionValue(0), { stiffness: 60, damping: 18 })
  const py = useSpring(useMotionValue(0), { stiffness: 60, damping: 18 })
  const phoneX = useTransform(px, (v) => v * 26)
  const phoneTilt = useTransform(py, (v) => v * 16)
  const sheetX = useTransform(px, (v) => v * -14)
  const sheetTilt = useTransform(py, (v) => v * -10)

  const onMove = (e: React.PointerEvent) => {
    if (reduce || e.pointerType !== 'mouse') return
    px.set(e.clientX / window.innerWidth - 0.5)
    py.set(e.clientY / window.innerHeight - 0.5)
  }

  const appear = (delay: number) => ({
    initial: reduce ? false : ({ opacity: 0, y: 24 } as const),
    animate: ready ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: 1.1, ease: expo, delay },
  })

  return (
    <section ref={ref} onPointerMove={onMove} className="paper-grain relative flex min-h-svh flex-col overflow-hidden px-5 pb-8 pt-24 md:px-10 md:pt-28" aria-labelledby="hero-title">
      {/* faint 12-column rule */}
      <div aria-hidden className="hairline-grid pointer-events-none absolute inset-0 opacity-50" />

      {/* meta row */}
      <motion.div {...appear(0.1)} className="relative z-10 grid grid-cols-2 gap-4 border-b border-line pb-4 md:grid-cols-4">
        <span className="mono-label">(Portfolio) 2026</span>
        <span className="mono-label hidden md:block">UI/UX · Visual · Graphic</span>
        <span className="mono-label hidden md:block">Screen & Print</span>
        <span className="mono-label text-right">
          <span className="hidden sm:inline">Bangalore, IN — </span>
          <span className="sm:hidden">BLR — </span>
          <LocalTime />
        </span>
      </motion.div>

      {/* headline */}
      <motion.div style={{ y: nameY }} className="relative z-10 mt-8 md:mt-10">
        <h1 id="hero-title" className="relative">
          <span className="sr-only">
            {profile.name} — designing for screen and paper. {profile.roles.join(', ')}.
          </span>
          <span aria-hidden className="relative block font-display text-[clamp(5.2rem,26vw,31rem)] font-bold leading-[0.78] tracking-[-0.065em]">
            <SplitText text="Nivaas" immediate={ready} delay={0.05} stagger={0.045} />
            <motion.span
              className="absolute -right-[0.02em] top-[0.02em] font-serif text-[0.36em] font-normal italic leading-none tracking-normal text-vermilion md:right-[0.05em]"
              initial={reduce ? false : { opacity: 0, rotate: -20, scale: 0.6 }}
              animate={ready ? { opacity: 1, rotate: 0, scale: 1 } : undefined}
              transition={{ duration: 1.2, ease: expo, delay: 0.5 }}
            >
              M.
            </motion.span>
          </span>
        </h1>

        <div aria-hidden className="mt-5 flex flex-wrap items-baseline gap-x-[0.28em] text-[clamp(2.1rem,6.4vw,7rem)] leading-[0.95] md:mt-8 md:max-w-[56vw] md:text-[clamp(2.1rem,5.4vw,6.4rem)]">
          <SplitText text="designing for" by="words" immediate={ready} delay={0.45} className="font-serif italic" />
          <SplitText text="screen" immediate={ready} delay={0.6} className="font-display font-semibold tracking-[-0.04em]" />
          <SplitText text="&" immediate={ready} delay={0.78} className="font-serif italic text-vermilion" />
          <SplitText text="paper." immediate={ready} delay={0.85} className="font-serif italic" />
        </div>
      </motion.div>

      {/* composition: genuine app screen over a blank proof sheet */}
      <div aria-hidden className="pointer-events-none relative z-0 mx-auto mt-10 h-[78vw] w-full max-w-md md:absolute md:bottom-[5vh] md:right-[4vw] md:mt-0 md:h-[min(58vh,600px)] md:w-[min(36vw,540px)] md:max-w-none">
        <motion.div style={{ y: sheetY, rotate: sheetR, x: sheetX, rotateX: sheetTilt }} className="absolute left-[2%] top-[8%] w-[58%]">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 80, rotate: -16 }}
            animate={ready ? { opacity: 1, y: 0, rotate: 0 } : undefined}
            transition={{ duration: 1.4, ease: expo, delay: 0.7 }}
            className="relative aspect-[1/1.414] bg-[#fbf8f2] p-[8%] text-ink shadow-[0_30px_60px_-25px_rgba(21,19,15,0.45)]"
          >
            <CropMarks inset={-12} size={16} className="text-ink/50" animate={false} />
            <div className="flex h-full flex-col justify-between">
              <div className="flex items-center justify-between">
                <RegistrationMark size={16} className="text-ink/60" />
                <ColorBar />
              </div>
              <div className="space-y-2">
                <span className="block h-[10px] w-[64%] bg-ink/80" />
                <span className="block h-[10px] w-[42%] bg-vermilion" />
              </div>
              <div className="space-y-1.5">
                {[92, 78, 86, 54, 70].map((w, i) => (
                  <span key={i} className="block h-[3px] bg-ink/15" style={{ width: `${w}%` }} />
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div style={{ y: phoneY, rotate: phoneR, x: phoneX, rotateX: phoneTilt }} className="absolute right-[4%] top-0 w-[46%] [perspective:1000px]">
          <motion.div initial={reduce ? false : { opacity: 0, y: 140 }} animate={ready ? { opacity: 1, y: 0 } : undefined} transition={{ duration: 1.5, ease: expo, delay: 0.85 }}>
            <PhoneMockup screenId="food-app/02-home" alt="" priority sizes="(min-width: 768px) 240px, 45vw" />
          </motion.div>
        </motion.div>
      </div>

      {/* intro + calls to action */}
      <div className="relative z-10 mt-auto grid gap-8 pt-10 md:grid-cols-12 md:items-end">
        <motion.p {...appear(1.0)} className="max-w-md text-[17px] leading-relaxed text-ink-2 md:col-span-5">
          {profile.intro}
        </motion.p>
        <motion.div {...appear(1.15)} className="flex flex-wrap items-center gap-6 md:col-span-4 md:col-start-6">
          <Magnetic>
            <button
              onClick={() => goSection('work')}
              className="group flex h-28 w-28 flex-col items-center justify-center gap-1 rounded-full bg-ink text-paper transition-colors duration-500 hover:bg-vermilion md:h-32 md:w-32"
            >
              <ArrowDown size={18} className="transition-transform duration-500 group-hover:translate-y-1" />
              <span className="mono-label text-center leading-tight">
                Selected
                <br />
                work
              </span>
            </button>
          </Magnetic>
          <button onClick={() => goSection('contact')} className="font-serif text-2xl italic underline decoration-1 underline-offset-[6px]">
            <RollText>Get in touch</RollText>
          </button>
        </motion.div>
      </div>
    </section>
  )
}
