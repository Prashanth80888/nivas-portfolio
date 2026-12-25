import { getArtwork } from '../data/assets'

interface ScreenCropProps {
  screenId: string
  /** Region in the source screen's pixel space. */
  x: number
  y: number
  w: number
  h: number
  alt: string
  className?: string
  /** Max display scale relative to source pixels, to avoid visible upscaling. */
  maxScale?: number
}

/** Shows an exact region of a real exported screen — used to present genuine components up close. */
export function ScreenCrop({ screenId, x, y, w, h, alt, className = '', maxScale = 1.5 }: ScreenCropProps) {
  const art = getArtwork(screenId)
  if (!art) return null
  return (
    <div
      role="img"
      aria-label={alt}
      className={`w-full ${className}`}
      style={{
        maxWidth: w * maxScale,
        aspectRatio: `${w} / ${h}`,
        backgroundImage: `url(${art.src})`,
        backgroundRepeat: 'no-repeat',
        backgroundSize: `${(art.width / w) * 100}% auto`,
        backgroundPosition: `${art.width === w ? 0 : (x / (art.width - w)) * 100}% ${art.height === h ? 0 : (y / (art.height - h)) * 100}%`,
      }}
    />
  )
}
