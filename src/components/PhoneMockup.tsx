import type { CSSProperties } from 'react'
import { getArtwork } from '../data/assets'

interface PhoneMockupProps {
  screenId: string
  alt: string
  className?: string
  style?: CSSProperties
  priority?: boolean
  sizes?: string
  /** 'dark' bezel on light grounds, 'light' on dark grounds. */
  tone?: 'dark' | 'light'
}

/**
 * A CSS-drawn handset that frames a genuine app screen (430 × 932).
 * Width is controlled by the parent / className; height follows the screen ratio.
 */
export function PhoneMockup({ screenId, alt, className = '', style, priority, sizes = '320px', tone = 'dark' }: PhoneMockupProps) {
  const art = getArtwork(screenId)
  const bezel = tone === 'dark' ? 'bg-[#0f0d0d] ring-white/10' : 'bg-[#2a2222] ring-white/20'
  return (
    <div className={`relative select-none ${className}`} style={style}>
      <div
        className={`relative rounded-[13%/6%] p-[3.2%] ring-1 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.55),0_18px_36px_-18px_rgba(0,0,0,0.45)] ${bezel}`}
      >
        {/* side keys */}
        <span aria-hidden className="absolute -left-[1.6%] top-[18%] h-[6%] w-[1.6%] rounded-l bg-[#0f0d0d]" />
        <span aria-hidden className="absolute -left-[1.6%] top-[27%] h-[10%] w-[1.6%] rounded-l bg-[#0f0d0d]" />
        <span aria-hidden className="absolute -right-[1.6%] top-[24%] h-[13%] w-[1.6%] rounded-r bg-[#0f0d0d]" />
        <div className="relative overflow-hidden rounded-[10.5%/4.9%] bg-white" style={{ aspectRatio: '430 / 932' }}>
          {art ? (
            <img
              src={art.src}
              srcSet={art.srcSet}
              sizes={sizes}
              width={art.width}
              height={art.height}
              alt={alt}
              loading={priority ? 'eager' : 'lazy'}
              decoding="async"
              draggable={false}
              className="h-full w-full object-cover"
            />
          ) : null}
          {/* dynamic island */}
          <span aria-hidden className="absolute left-1/2 top-[1.4%] h-[3.1%] w-[29%] -translate-x-1/2 rounded-full bg-black" />
          {/* glass sheen */}
          <span aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.14)_0%,rgba(255,255,255,0)_32%)]" />
        </div>
      </div>
    </div>
  )
}
