import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef, type CSSProperties } from 'react'
import { getArtwork, type Artwork as ArtworkData } from '../data/assets'
import { expo } from '../animations/easings'
import { PendingArtwork } from './PendingArtwork'

interface ArtworkProps {
  id?: string
  art?: ArtworkData
  alt: string
  className?: string
  imgClassName?: string
  sizes?: string
  /** Masked wipe-in when entering the viewport. */
  reveal?: 'up' | 'left' | 'right' | false
  /** Subtle scroll parallax of the image inside its frame (0 = off). */
  parallax?: number
  priority?: boolean
  /** Shown (dev only) when the export is missing. */
  pendingLabel?: string
  pendingAspect?: number
  style?: CSSProperties
  fit?: 'cover' | 'contain'
}

const clipFrom = {
  up: 'inset(100% 0% 0% 0%)',
  left: 'inset(0% 100% 0% 0%)',
  right: 'inset(0% 0% 0% 100%)',
}

/**
 * Renders a genuine exported artwork from the asset manifest. If the export does not
 * exist, nothing is invented: development shows a labelled proof, production shows nothing.
 */
export function Artwork({
  id,
  art: artProp,
  alt,
  className = '',
  imgClassName = '',
  sizes = '100vw',
  reveal = 'up',
  parallax = 0,
  priority = false,
  pendingLabel,
  pendingAspect,
  style,
  fit = 'cover',
}: ArtworkProps) {
  const art = artProp ?? (id ? getArtwork(id) : undefined)
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [`${-parallax}%`, `${parallax}%`])

  if (!art) {
    if (!import.meta.env.DEV) return null
    return <PendingArtwork label={pendingLabel ?? id ?? 'artwork'} aspect={pendingAspect} className={className} />
  }

  const animated = reveal && !reduce
  return (
    <motion.div
      ref={ref}
      className={`relative overflow-hidden ${className}`}
      style={{ backgroundColor: art.color, aspectRatio: fit === 'cover' ? undefined : `${art.width} / ${art.height}`, ...style }}
      initial={animated ? { clipPath: clipFrom[reveal] } : false}
      whileInView={animated ? { clipPath: 'inset(0% 0% 0% 0%)' } : undefined}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 1.3, ease: expo }}
    >
      <motion.img
        src={art.src}
        srcSet={art.srcSet}
        sizes={sizes}
        width={art.width}
        height={art.height}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        draggable={false}
        className={`h-full w-full ${fit === 'cover' ? 'object-cover' : 'object-contain'} ${imgClassName}`}
        style={parallax && !reduce ? { y, scale: 1 + parallax / 50 } : undefined}
        initial={animated && !parallax ? { scale: 1.18 } : false}
        whileInView={animated && !parallax ? { scale: 1 } : undefined}
        viewport={{ once: true }}
        transition={{ duration: 1.6, ease: expo }}
      />
    </motion.div>
  )
}
