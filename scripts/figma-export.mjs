// Exports the selected original frames from the Figma file via the Figma REST API.
//
// Usage:  npm run figma:export
// Token:  FIGMA_TOKEN in the environment, or in .env.local (git-ignored):  FIGMA_TOKEN=figd_…
//         Create one at Figma → Settings → Security → Personal access tokens (scope: File content, read-only).
//
// Output:
//   figma-exports/<folder>/<name>.png   — artwork the site publishes (names match the site's expectations)
//   figma-exports/_review/…             — candidates not yet verified by eye; never published
//   figma-exports/_discovery.json       — what was found (brochure candidates, calendar months)
//
// Privacy: student ID-card frames and downloaded reference images are never requested.
import fs from 'node:fs/promises'
import path from 'node:path'

const ROOT = path.resolve(import.meta.dirname, '..')
const OUT = path.join(ROOT, 'figma-exports')
const FILE_KEY = 'VMUjNPHoc4om9ZZ0nAAA3M'
const API = 'https://api.figma.com/v1'
const TARGET_LONG_EDGE = 2400 // matches the asset pipeline's largest size
const SNAPSHOT_NEWEST_MAJOR = 3150 // node ids above this were added after the first investigation

// ── verified selections (node ids confirmed from the investigation snapshot) ──
const PUBLISH = [
  { id: '3055:263', file: 'archive/certificate-of-merit-kids-edition' },
  { id: '2312:19', file: 'archive/poster-exam-fee-concession' },
  { id: '3139:11998', file: 'archive/pattern-01-teal-mosaic' },
  { id: '3139:12293', file: 'archive/pattern-02-sunset-arches' },
  { id: '3139:12771', file: 'archive/pattern-03-midnight-bauhaus' },
  { id: '3139:13385', file: 'archive/pattern-04-forest-pop' },
  { id: '3139:13864', file: 'archive/pattern-05-pastel-candy' },
]

// Not yet seen by eye — exported for review only.
const REVIEW = [
  { id: '3048:17', file: '_review/certificate-v2-a' },
  { id: '3052:199', file: '_review/certificate-v2-b' },
  { id: '2331:134', file: '_review/instagram-post-16' },
  { id: '2916:156', file: '_review/instagram-post-17' },
]

// Calendar month frames (3508 × 4961). Edition and month are read from each frame's own text.
const CALENDAR_FRAMES = [
  '2758:108', '2758:495', '2758:866', '2758:1258', '2758:1644', '2758:2027', '2758:2413', '2758:2790', '2758:3175', '2758:3555', '2758:3941', '2758:4325',
  '2399:2', '2399:106', '2417:115', '2419:353', '2419:471', '2420:591', '2421:826', '2421:948', '2421:1065', '2421:1185', '2422:1303', '2422:1421', '2423:1540',
]
const MONTHS_PER_EDITION = 4

// Never requested, whatever their names: ID cards and reference material.
const EXCLUDE_NAME = /(id card|ba llb|bba llb|bcom llb|^llb|behance|dribbble|freepik|magnific|template|whatsapp|screenshot|signature)/i

// ── helpers ──
async function loadToken() {
  if (process.env.FIGMA_TOKEN) return process.env.FIGMA_TOKEN.trim()
  const raw = await fs.readFile(path.join(ROOT, '.env.local'), 'utf8').catch(() => '')
  const m = raw.match(/^\s*FIGMA_TOKEN\s*=\s*"?([^"\r\n]+)"?\s*$/m)
  if (!m) {
    console.error('FIGMA_TOKEN not found. Add it to .env.local (FIGMA_TOKEN=…) or the environment.')
    process.exit(1)
  }
  return m[1].trim()
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

async function api(token, url, attempt = 0) {
  const res = await fetch(API + url, { headers: { 'X-Figma-Token': token } })
  if (res.status === 429) {
    const secs = Number(res.headers.get('retry-after') ?? 30)
    if (secs > 120 || attempt >= 5) {
      const until = new Date(Date.now() + secs * 1000).toLocaleString()
      console.error(`Figma API rate limit (plan: ${res.headers.get('x-figma-plan-tier') ?? '?'}, limit type: ${res.headers.get('x-figma-rate-limit-type') ?? '?'}). Retry after ${until}.`)
      process.exit(2)
    }
    const wait = secs * 1000
    console.log(`  rate limited — waiting ${Math.round(wait / 1000)}s`)
    await sleep(wait)
    return api(token, url, attempt + 1)
  }
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} for ${url.split('?')[0]}: ${(await res.text()).slice(0, 200)}`)
  return res.json()
}

function walk(node, fn, depth = 0) {
  fn(node, depth)
  for (const c of node.children ?? []) walk(c, fn, depth + 1)
}

const slug = (s) => s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '').slice(0, 40)
const MONTHS = ['JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE', 'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER']

function scaleFor(box) {
  const long = Math.max(box.width, box.height)
  return Math.min(4, Math.max(0.1, Math.round((TARGET_LONG_EDGE / long) * 100) / 100))
}

async function exportBatch(token, items) {
  // Group by scale; the images endpoint takes one scale per request.
  const groups = new Map()
  for (const it of items) groups.set(it.scale, [...(groups.get(it.scale) ?? []), it])
  for (const [scale, group] of groups) {
    for (let i = 0; i < group.length; i += 8) {
      const chunk = group.slice(i, i + 8)
      const ids = chunk.map((c) => c.id).join(',')
      const { images, err } = await api(token, `/images/${FILE_KEY}?ids=${encodeURIComponent(ids)}&format=png&scale=${scale}`)
      if (err) throw new Error(err)
      for (const c of chunk) {
        const url = images[c.id]
        if (!url) {
          console.log(`  ✗ ${c.file} — Figma returned no image for ${c.id}`)
          continue
        }
        const buf = Buffer.from(await (await fetch(url)).arrayBuffer())
        const target = path.join(OUT, `${c.file}.png`)
        await fs.mkdir(path.dirname(target), { recursive: true })
        await fs.writeFile(target, buf)
        console.log(`  ✓ ${c.file}.png  (${c.id}, scale ${scale})`)
      }
      await sleep(400)
    }
  }
}

// ── main ──
const token = await loadToken()
const discovery = { brochureCandidates: [], newFrames: [], calendars: [] }

console.log('1/4  Reading the page structure…')
const file = await api(token, `/files/${FILE_KEY}?depth=2`)
const page = file.document.children.find((p) => p.id === '0:1') ?? file.document.children[0]
const top = (page.children ?? []).filter((n) => ['FRAME', 'SECTION', 'GROUP', 'COMPONENT', 'INSTANCE'].includes(n.type))
const major = (id) => Number(id.split(':')[0])
for (const n of top) {
  if (EXCLUDE_NAME.test(n.name)) continue
  const box = n.absoluteBoundingBox ?? { width: 0, height: 0, x: 0, y: 0 }
  const entry = { id: n.id, name: n.name, type: n.type, w: Math.round(box.width), h: Math.round(box.height), x: Math.round(box.x), y: Math.round(box.y) }
  if (/brochure|leaflet|pamphlet|fold|flyer/i.test(n.name)) discovery.brochureCandidates.push(entry)
  else if (major(n.id) > SNAPSHOT_NEWEST_MAJOR) discovery.newFrames.push(entry)
}
console.log(`     brochure-named frames: ${discovery.brochureCandidates.length}; other frames added since the first investigation: ${discovery.newFrames.length}`)

console.log('2/4  Reading calendar frames to detect edition and month…')
const calNodes = {}
for (let i = 0; i < CALENDAR_FRAMES.length; i += 6) {
  const ids = CALENDAR_FRAMES.slice(i, i + 6).join(',')
  const res = await api(token, `/files/${FILE_KEY}/nodes?ids=${encodeURIComponent(ids)}`)
  Object.assign(calNodes, res.nodes)
  await sleep(300)
}
const calendars = []
for (const [id, wrap] of Object.entries(calNodes)) {
  const doc = wrap?.document
  if (!doc) continue
  const texts = []
  walk(doc, (n) => n.type === 'TEXT' && texts.push({ s: (n.characters ?? '').trim(), size: n.style?.fontSize ?? 0 }))
  const all = texts.map((t) => t.s).join(' ').toUpperCase()
  const edition = /SAHAKARA/.test(all) ? 'sahakara' : /VISHWA|ವಿಶ್ವ/.test(all) ? 'vishwa-vinayaka' : null
  // The main month is the month name set in the largest type.
  const monthTexts = texts.filter((t) => MONTHS.includes(t.s.toUpperCase())).sort((a, b) => b.size - a.size)
  const month = monthTexts[0]?.s.toUpperCase() ?? null
  calendars.push({ id, name: doc.name, edition, month, monthIndex: month ? MONTHS.indexOf(month) : 99 })
}
discovery.calendars = calendars
for (const c of calendars) console.log(`     ${c.name.padEnd(10)} ${c.id.padEnd(10)} → ${c.edition ?? '?'} / ${c.month ?? '?'}`)

const calendarPublish = []
for (const ed of ['sahakara', 'vishwa-vinayaka']) {
  const months = calendars.filter((c) => c.edition === ed && c.month).sort((a, b) => a.monthIndex - b.monthIndex)
  const seen = new Set()
  for (const c of months) {
    if (seen.has(c.month)) continue
    seen.add(c.month)
    const n = String(c.monthIndex + 1).padStart(2, '0')
    const target = seen.size <= MONTHS_PER_EDITION ? `calendars/${ed}-${n}-${c.month.toLowerCase()}` : `_review/calendars/${ed}-${n}-${c.month.toLowerCase()}`
    calendarPublish.push({ id: c.id, file: target, box: { width: 3508, height: 4961 } })
  }
}

console.log('3/4  Collecting export sizes…')
const known = [...PUBLISH, ...REVIEW]
const boxes = {}
for (let i = 0; i < known.length; i += 10) {
  const ids = known.slice(i, i + 10).map((k) => k.id).join(',')
  const res = await api(token, `/files/${FILE_KEY}/nodes?ids=${encodeURIComponent(ids)}&depth=1`)
  for (const [id, wrap] of Object.entries(res.nodes)) if (wrap?.document) boxes[id] = wrap.document.absoluteBoundingBox
  await sleep(300)
}
// Brochure: frames named like a brochure are exported for review in reading order (top→bottom, left→right).
const brochureReview = [...discovery.brochureCandidates, ...discovery.newFrames]
  .sort((a, b) => a.y - b.y || a.x - b.x)
  .map((f, i) => ({ id: f.id, file: `_review/new/${String(i + 1).padStart(2, '0')}-${slug(f.name) || 'frame'}`, box: { width: f.w, height: f.h } }))

const plan = [
  ...known.filter((k) => boxes[k.id]).map((k) => ({ ...k, box: boxes[k.id] })),
  ...calendarPublish,
  ...brochureReview,
].map((p) => ({ ...p, scale: scaleFor(p.box) }))
for (const k of known) if (!boxes[k.id]) console.log(`  ! ${k.file}: node ${k.id} not found in the file (moved or deleted?)`)

console.log(`4/4  Exporting ${plan.length} frames…`)
await exportBatch(token, plan)

await fs.writeFile(path.join(OUT, '_discovery.json'), JSON.stringify(discovery, null, 2) + '\n')
console.log('\nDone. Next: review figma-exports/_review/, then run  npm run assets')
