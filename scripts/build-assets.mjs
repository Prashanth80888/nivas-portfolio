// Converts original exports in figma-exports/<folder>/*.png|jpg into responsive WebP
// files under public/assets/projects/, and writes src/data/asset-manifest.json.
// The manifest is the single source of truth for which artwork the site may show:
// nothing is rendered unless a genuine export exists here.
import sharp from 'sharp'
import fs from 'node:fs/promises'
import path from 'node:path'

const ROOT = path.resolve(import.meta.dirname, '..')
const IN = path.join(ROOT, 'figma-exports')
const OUT = path.join(ROOT, 'public', 'assets', 'projects')
const MANIFEST = path.join(ROOT, 'src', 'data', 'asset-manifest.json')
const PUBLIC_BASE = '/assets/projects'
const WIDTHS = [480, 960, 1600, 2400]
const IMAGE_EXT = new Set(['.png', '.jpg', '.jpeg', '.webp'])

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true }).catch(() => [])
  const files = []
  for (const e of entries) {
    const full = path.join(dir, e.name)
    // Folders starting with '_' (e.g. _review) hold unverified candidates and are never published.
    if (e.isDirectory()) { if (!e.name.startsWith('_')) files.push(...(await walk(full))) }
    else if (IMAGE_EXT.has(path.extname(e.name).toLowerCase())) files.push(full)
  }
  return files
}

const slugify = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9/]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/(^-|-$)/g, '')

const hex = (rgb) => '#' + rgb.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('').toUpperCase()

// Small k-means over a downsampled copy: a palette sampled from the real artwork.
async function samplePalette(file, k = 6) {
  const data = await sharp(file).flatten({ background: '#ffffff' }).resize(72, 72, { fit: 'inside' }).raw().toBuffer()
  const px = []
  for (let i = 0; i < data.length; i += 3) px.push([data[i], data[i + 1], data[i + 2]])
  let centers = Array.from({ length: k }, (_, i) => px[Math.floor(((i + 0.5) / k) * px.length)])
  let counts = new Array(k).fill(0)
  for (let iter = 0; iter < 12; iter++) {
    const sums = centers.map(() => [0, 0, 0])
    counts = new Array(k).fill(0)
    for (const p of px) {
      let best = 0
      let bestD = Infinity
      for (let j = 0; j < k; j++) {
        const c = centers[j]
        const d = (p[0] - c[0]) ** 2 + (p[1] - c[1]) ** 2 + (p[2] - c[2]) ** 2
        if (d < bestD) {
          bestD = d
          best = j
        }
      }
      counts[best]++
      for (let ch = 0; ch < 3; ch++) sums[best][ch] += p[ch]
    }
    centers = centers.map((c, j) => (counts[j] ? sums[j].map((s) => s / counts[j]) : c))
  }
  const ranked = centers.map((c, j) => ({ c, n: counts[j] })).filter((x) => x.n > 0).sort((a, b) => b.n - a.n)
  const out = []
  for (const { c } of ranked) {
    if (out.every((o) => Math.hypot(o[0] - c[0], o[1] - c[1], o[2] - c[2]) > 28)) out.push(c)
  }
  return out.map(hex)
}

async function isFresh(target, sourceMtime) {
  const st = await fs.stat(target).catch(() => null)
  return st !== null && st.mtimeMs >= sourceMtime
}

async function main() {
  const files = (await walk(IN)).sort()
  const manifest = {}
  const keep = new Set()

  for (const file of files) {
    const rel = path.relative(IN, file).split(path.sep).join('/')
    const key = slugify(rel.replace(/\.[^.]+$/, ''))
    const meta = await sharp(file).metadata()
    const srcMtime = (await fs.stat(file)).mtimeMs
    const maxW = Math.min(meta.width, 2400)
    const widths = [...WIDTHS.filter((w) => w < maxW), maxW]
    const variants = []

    for (const w of widths) {
      const name = `${key}-${w}.webp`
      const target = path.join(OUT, name)
      keep.add(path.normalize(target))
      await fs.mkdir(path.dirname(target), { recursive: true })
      if (!(await isFresh(target, srcMtime))) {
        await sharp(file).resize({ width: w, withoutEnlargement: true }).webp({ quality: 86, effort: 5 }).toFile(target)
      }
      variants.push({ w, src: `${PUBLIC_BASE}/${name}` })
    }

    const palette = await samplePalette(file)
    manifest[key] = {
      width: meta.width,
      height: meta.height,
      src: variants[variants.length - 1].src,
      srcSet: variants.map((v) => `${v.src} ${v.w}w`).join(', '),
      color: palette[0] ?? '#cccccc',
      palette,
    }
  }

  // Remove generated WebP variants whose source export no longer exists.
  // Original PNG/JPG files placed under public/assets/projects are left untouched.
  for (const f of await walk(OUT)) {
    if (path.extname(f).toLowerCase() === '.webp' && !keep.has(path.normalize(f))) await fs.rm(f)
  }

  await fs.mkdir(path.dirname(MANIFEST), { recursive: true })
  await fs.writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + '\n')
  const byFolder = {}
  for (const k of Object.keys(manifest)) {
    const folder = k.split('/')[0]
    byFolder[folder] = (byFolder[folder] ?? 0) + 1
  }
  console.log(`[assets] ${Object.keys(manifest).length} artworks`, byFolder)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
