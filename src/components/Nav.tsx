import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { profile, socials } from '../data/profile'
import { useLenis, useScrollTo } from '../hooks/useSmoothScroll'
import { expo, quart } from '../animations/easings'
import { RegistrationMark } from './PrintMarks'
import { LocalTime } from './LocalTime'

const sections = [
  { id: 'work', label: 'Work' },
  { id: 'archive', label: 'Archive' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]

/** Navigates to a section on the home page from anywhere. */
export function useSectionNav() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const scrollTo = useScrollTo()
  return (id: string) => {
    if (pathname === '/') scrollTo(`#${id}`)
    else navigate(`/#${id}`)
  }
}

/** Text that rolls up to a duplicate of itself on hover. */
export function RollText({ children }: { children: string }) {
  return (
    <span className="group/roll relative inline-flex overflow-hidden">
      <span className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/roll:-translate-y-full">{children}</span>
      <span aria-hidden className="absolute left-0 top-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/roll:-translate-y-full">
        {children}
      </span>
    </span>
  )
}

export function Nav() {
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const { scrollY } = useScroll()
  const reduce = useReducedMotion()
  const goSection = useSectionNav()
  const lenis = useLenis()
  const { pathname } = useLocation()

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setHidden(y > 160 && y > prev && !open)
  })

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (open) lenis?.stop()
    else lenis?.start()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, lenis])

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">
        Skip to content
      </a>
      <motion.header
        className="fixed inset-x-0 top-0 z-[120] text-paper mix-blend-difference"
        animate={{ y: hidden && !reduce ? '-110%' : '0%' }}
        transition={{ duration: 0.6, ease: expo }}
      >
        <nav className="flex items-center justify-between gap-6 px-5 py-5 md:px-10" aria-label="Primary">
          <Link to="/" className="group flex items-center gap-2.5 font-display text-[15px] font-semibold tracking-tight" aria-label={`${profile.name} — home`}>
            <RegistrationMark size={18} className="transition-transform duration-700 group-hover:rotate-90" />
            <RollText>{profile.name}</RollText>
          </Link>
          <span className="mono-label hidden opacity-80 lg:block">UI/UX · Visual · Graphic Designer</span>
          <ul className="hidden items-center gap-7 md:flex">
            {sections.map((s) => (
              <li key={s.id}>
                <a
                  href={`/#${s.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    goSection(s.id)
                  }}
                  className="mono-label"
                >
                  <RollText>{s.label}</RollText>
                </a>
              </li>
            ))}
          </ul>
          <button
            className="mono-label relative z-[130] md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-[110] flex flex-col justify-between bg-ink px-5 pb-8 pt-24 text-paper md:hidden"
            initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.8, ease: quart }}
          >
            <ul className="flex flex-col gap-1">
              {sections.map((s, i) => (
                <li key={s.id} className="overflow-hidden">
                  <motion.a
                    href={`/#${s.id}`}
                    onClick={(e) => {
                      e.preventDefault()
                      setOpen(false)
                      window.setTimeout(() => goSection(s.id), 350)
                    }}
                    className="flex items-baseline gap-4 font-display text-[17vw] font-bold leading-[0.95] tracking-[-0.04em]"
                    initial={{ y: '100%' }}
                    animate={{ y: '0%' }}
                    exit={{ y: '100%' }}
                    transition={{ duration: 0.8, ease: expo, delay: 0.15 + i * 0.06 }}
                  >
                    <span className="mono-label translate-y-[-1.2em] text-vermilion">0{i + 1}</span>
                    {s.label}
                  </motion.a>
                </li>
              ))}
            </ul>
            <motion.div
              className="flex flex-col gap-3 border-t border-paper/15 pt-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.4 }}
            >
              <a href={`mailto:${profile.email}`} className="font-serif text-2xl italic">
                {profile.email}
              </a>
              <div className="mono-label flex flex-wrap gap-x-6 gap-y-2 opacity-70">
                {socials.map((s) =>
                  s.url ? (
                    <a key={s.label} href={s.url} target="_blank" rel="noreferrer">
                      {s.label}
                    </a>
                  ) : (
                    <span key={s.label}>
                      {s.label} · {s.handle}
                    </span>
                  ),
                )}
                <span>
                  Bangalore · <LocalTime />
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
