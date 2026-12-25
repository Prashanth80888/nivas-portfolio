import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface HorizontalScrollProps {
  children: ReactNode
  className?: string
  trackClassName?: string
  /** Receives 0–1 progress while pinned (desktop only). */
  onProgress?: (p: number) => void
  header?: ReactNode
}

/**
 * Desktop (≥1024px, motion allowed): the section pins and vertical scroll drives the
 * track sideways. Otherwise it degrades to a native, snap-scrolling horizontal list.
 */
export function HorizontalScroll({ children, className = '', trackClassName = '', onProgress, header }: HorizontalScrollProps) {
  const section = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const progressCb = useRef(onProgress)
  progressCb.current = onProgress

  useLayoutEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const el = track.current!
      const distance = () => Math.max(0, el.scrollWidth - window.innerWidth)
      const tween = gsap.to(el, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section.current,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          onUpdate: (self) => progressCb.current?.(self.progress),
        },
      })
      // Late-loading images change the page height; keep trigger positions accurate.
      let raf = 0
      let lastHeight = document.body.scrollHeight
      const ro = new ResizeObserver(() => {
        const h = document.body.scrollHeight
        if (Math.abs(h - lastHeight) < 2) return
        lastHeight = h
        cancelAnimationFrame(raf)
        raf = requestAnimationFrame(() => ScrollTrigger.refresh())
      })
      ro.observe(document.body)
      return () => {
        ro.disconnect()
        cancelAnimationFrame(raf)
        tween.scrollTrigger?.kill()
      }
    })
    return () => mm.revert()
  }, [])

  return (
    <div ref={section} className={`relative overflow-hidden lg:flex lg:h-svh lg:flex-col lg:justify-center ${className}`}>
      {header}
      <div className="overflow-x-auto overscroll-x-contain [scrollbar-width:none] lg:overflow-visible [&::-webkit-scrollbar]:hidden">
        <div ref={track} className={`flex w-max snap-x snap-mandatory will-change-transform lg:snap-none ${trackClassName}`}>
          {children}
        </div>
      </div>
    </div>
  )
}
