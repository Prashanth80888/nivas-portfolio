import { hasArtworkIn } from './assets'

export type ProjectSlug = 'foodgo' | 'brochure' | 'calendars-2027' | 'kindergarten-process-card' | 'recliner'

export interface Project {
  slug: ProjectSlug
  path: string
  number: string
  title: string
  subtitle: string
  category: string
  summary: string
  tools: string[]
  disciplines: string[]
  assetFolder: string
  theme: { bg: string; fg: string; accent: string }
}

export const projects: Project[] = [
  {
    slug: 'foodgo',
    path: '/work/foodgo',
    number: '01',
    title: 'Foodgo',
    subtitle: 'Food delivery app',
    category: 'Mobile App · UI/UX Design',
    summary:
      'A complete food delivery application interface designed in Figma — clean, intuitive and user-friendly, with food listings, product details, checkout, payment and a user profile.',
    tools: ['Figma'],
    disciplines: ['UI/UX Design', 'Prototyping'],
    assetFolder: 'food-app',
    theme: { bg: 'var(--color-cocoa-deep)', fg: 'var(--color-mist)', accent: 'var(--color-foodgo)' },
  },
  {
    slug: 'brochure',
    path: '/work/brochure',
    number: '02',
    title: 'Brochure',
    subtitle: 'Editorial print design',
    category: 'Print & Editorial Design',
    summary:
      'A seven-page editorial brochure composed in Figma — quiet whites, soft blush and slate accents, structured page grids and photographic imagery balanced with generous breathing room.',
    tools: ['Figma'],
    disciplines: ['Layout Design', 'Typography', 'Visual Hierarchy', 'Print Design'],
    assetFolder: 'brochure',
    theme: { bg: 'var(--color-paper)', fg: 'var(--color-ink)', accent: 'var(--color-vermilion)' },
  },
  {
    slug: 'calendars-2027',
    path: '/work/calendars-2027',
    number: '03',
    title: 'Calendar 2027',
    subtitle: 'Wall calendar design',
    category: 'Information Design · Print',
    summary:
      'A 2027 wall calendar page built around a structured date grid, a deep indigo and plum header band and a warm photographic strip along the lower edge — information made calm and readable at a glance.',
    tools: ['Figma'],
    disciplines: ['Layout Design', 'Information Design', 'Typography'],
    assetFolder: 'calendar',
    theme: { bg: 'var(--color-lavender)', fg: 'var(--color-plum)', accent: 'var(--color-plum-accent)' },
  },
  {
    slug: 'kindergarten-process-card',
    path: '/work/kindergarten-process-card',
    number: '04',
    title: 'Kindergarten Process Card',
    subtitle: 'Playful learning visual',
    category: 'Visual Design · Educational Print',
    summary:
      'A bright pair of child-friendly process cards for a kindergarten setting — pastel fields, playful colour blocks and clear step-by-step visual flow in pink, sky blue, mint and garden green.',
    tools: ['Figma'],
    disciplines: ['Visual Design', 'Illustration Layout', 'Colour & Composition'],
    assetFolder: 'kindergarten-process-card',
    theme: { bg: 'var(--color-butter)', fg: 'var(--color-sunshine-ink)', accent: 'var(--color-magenta)' },
  },
  {
    slug: 'recliner',
    path: '/work/recliner',
    number: '05',
    title: 'Recliner',
    subtitle: 'Product presentation',
    category: 'Product Visual Design',
    summary:
      'Square product presentation cards for a recliner chair — deep navy and charcoal grounds paired with warm wood and soft upholstery tones to put form, comfort and material detail in focus.',
    tools: ['Figma'],
    disciplines: ['Visual Design', 'Product Presentation', 'Art Direction'],
    assetFolder: 'recliner',
    theme: { bg: 'var(--color-slate-deep)', fg: 'var(--color-slate-mist)', accent: 'var(--color-slate-accent)' },
  },
]

export const isPublished = (p: Project) => hasArtworkIn(p.assetFolder)
export const visibleProjects = projects.filter((p) => import.meta.env.DEV || isPublished(p))

export const getProject = (slug: ProjectSlug) => projects.find((p) => p.slug === slug)!

export function nextProject(slug: ProjectSlug): Project {
  const list = visibleProjects
  const i = list.findIndex((p) => p.slug === slug)
  return list[(i + 1) % list.length]
}
