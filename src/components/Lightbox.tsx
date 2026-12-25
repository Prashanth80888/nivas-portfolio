import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import { useCallback, useEffect, useRef } from 'react'
import type { Artwork } from '../data/assets'
import { useLenis } from '../hooks/useSmoothScroll'
import { expo } from '../animations/easings'

interface LightboxProps {
  items: { art: Artwork; title: string; note?: string }[]
  index: number | null
  onChange: (i: number | null) => void
}

/** Full-screen viewer: Esc closes, ←/→ navigate, focus is trapped on the close button. */
export function Lightbox({ items, index, onChange }: LightboxProps) {
  const lenis = useLenis()
  const closeRef = useRef<HTMLButtonElement>(null)
  const open = index !== null
  const go = useCallback((d: number) => index !== null && onChange((index + d + items.length) % items.length), [index, items.length, onChange])

  useEffect(() => {
    if (!open) return
    lenis?.stop()
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onChange(null)
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      lenis?.start()
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [open, go, onChange, lenis])

  const item = index !== null ? items[index] : null

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          className="fixed inset-0 z-[150] flex flex-col bg-ink/95 text-paper backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          onClick={() => onChange(null)}
        >
          <div className="flex items-center justify-between px-5 py-4 md:px-10" onClick={(e) => e.stopPropagation()}>
            <span className="mono-label opacity-70">
              {String((index ?? 0) + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
            </span>
            <button ref={closeRef} onClick={() => onChange(null)} className="flex items-center gap-2 mono-label" aria-label="Close viewer">
              Close <X size={16} />
            </button>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 md:px-24">
            <AnimatePresence mode="wait">
              <motion.img
                key={item.art.id}
                src={item.art.src}
                srcSet={item.art.srcSet}
                sizes="90vw"
                alt={item.title}
                className="max-h-full max-w-full object-contain shadow-2xl"
                initial={{ opacity: 0, scale: 0.96, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.6, ease: expo }}
                onClick={(e) => e.stopPropagation()}
              />
            </AnimatePresence>
            {items.length > 1 && (
              <>
                <button
                  onClick={(e) => (e.stopPropagation(), go(-1))}
                  className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-paper/30 p-3 transition hover:bg-paper hover:text-ink md:left-8"
                  aria-label="Previous"
                >
                  <ArrowLeft size={18} />
                </button>
                <button
                  onClick={(e) => (e.stopPropagation(), go(1))}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-paper/30 p-3 transition hover:bg-paper hover:text-ink md:right-8"
                  aria-label="Next"
                >
                  <ArrowRight size={18} />
                </button>
              </>
            )}
          </div>
          <div className="px-5 py-5 text-center md:px-10" onClick={(e) => e.stopPropagation()}>
            <p className="font-serif text-2xl italic">{item.title}</p>
            {item.note && <p className="mono-label mt-1 opacity-60">{item.note}</p>}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
