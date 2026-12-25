import { useEffect, useRef, useState, type ReactNode } from 'react'

/** CSS-driven infinite marquee; the animation pauses whenever it is off-screen. */
export function Marquee({ children, duration = 40, className = '', reverse = false }: { children: ReactNode; duration?: number; className?: string; reverse?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const [onScreen, setOnScreen] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting))
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <div
        className={`marquee-track flex w-max ${onScreen ? '' : 'is-paused'}`}
        style={{ ['--marquee-duration' as string]: `${duration}s`, animationDirection: reverse ? 'reverse' : 'normal' }}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  )
}
