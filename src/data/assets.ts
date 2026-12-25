import manifest from './asset-manifest.json'

export interface Artwork {
  id: string
  width: number
  height: number
  src: string
  srcSet: string
  color: string
  palette: string[]
}

const entries = manifest as Record<string, Omit<Artwork, 'id'>>

export function getArtwork(id: string): Artwork | undefined {
  const a = entries[id]
  return a ? { id, ...a } : undefined
}

/** All artworks in a folder (optionally with a filename prefix), in filename order. */
export function artworksIn(folder: string, prefix = ''): Artwork[] {
  const start = `${folder}/${prefix}`
  return Object.keys(entries)
    .filter((k) => k.startsWith(start))
    .sort()
    .map((k) => ({ id: k, ...entries[k] }))
}

const SMALL = new Set(['a', 'an', 'and', 'of', 'the', 'for', 'to', 'in'])

/**
 * Filename → caption.
 * "brochure/01-front-cover" → "Front Cover"; "calendars/sahakara-01-january" → "Sahakara · January"
 */
export function captionFor(id: string): string {
  const file = (id.split('/').pop() ?? id).replace(/^\d+-/, '').replace(/-\d+-/, ' · ')
  return file
    .split(/[-\s]+/)
    .filter(Boolean)
    .map((w, i) => {
      if (w === '·') return w
      if (/^(a\d|ui|ux|id)$/i.test(w)) return w.toUpperCase()
      if (i > 0 && SMALL.has(w)) return w
      return w.charAt(0).toUpperCase() + w.slice(1)
    })
    .join(' ')
}

/** Edition name for prefixed files, e.g. "calendars/vishwa-vinayaka-02-march" → "Vishwa Vinayaka". */
export function editionOf(id: string): string {
  return captionFor(id).split(' · ')[0]
}

export const hasArtworkIn = (folder: string) => artworksIn(folder).length > 0
