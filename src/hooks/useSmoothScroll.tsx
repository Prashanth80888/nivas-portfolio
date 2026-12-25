import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import Lenis from 'lenis'
import { useReducedMotion } from 'framer-motion'

const LenisContext = createContext<Lenis | null>(null)

/**
 * Lenis smooth scrolling. Lenis drives native window scrolling, so GSAP ScrollTrigger
 * (loaded only on pages that pin) and Framer Motion's useScroll both read it directly.
 */
export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion()
  const [lenis, setLenis] = useState<Lenis | null>(null)

  useEffect(() => {
    if (reduce) return
    const instance = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), autoRaf: true })
    setLenis(instance)
    return () => {
      instance.destroy()
      setLenis(null)
    }
  }, [reduce])

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>
}

export const useLenis = () => useContext(LenisContext)

/** Scroll to an element or y-position using Lenis when present, native scrolling otherwise. */
export function useScrollTo() {
  const lenis = useLenis()
  return (target: string | number | HTMLElement, opts: { immediate?: boolean; offset?: number } = {}) => {
    if (lenis) {
      lenis.scrollTo(target, { immediate: opts.immediate, offset: opts.offset ?? 0, duration: 1.4 })
      return
    }
    const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target
    if (typeof el === 'number') window.scrollTo({ top: el, behavior: opts.immediate ? 'auto' : 'smooth' })
    else el?.scrollIntoView({ behavior: opts.immediate ? 'auto' : 'smooth' })
  }
}
