// Source of truth: "Nivaas Resume.pdf". Do not add anything that is not in the resume.

export const profile = {
  name: 'Nivaas M',
  firstName: 'Nivaas',
  roles: ['UI/UX Designer', 'Visual Designer', 'Graphic Designer'],
  location: 'Bangalore, Karnataka, India',
  timezone: 'Asia/Kolkata',
  email: 'nivaas204@gmail.com',
  // Shortened from the resume objective, keeping its wording.
  intro:
    'An undergraduate designer creating intuitive, user-friendly and visually engaging work — with a strong focus on design consistency, usability and user-centred experiences.',
  objective:
    'Seeking a Graphic Designer, Visual Designer or UI/UX Designer role, with a strong foundation in visual design, user interface design, user experience principles and digital design tools.',
} as const

export interface SocialLink {
  label: string
  handle: string
  /** Undefined until the exact URL is confirmed — rendered as plain text, never guessed. */
  url?: string
}

export const socials: SocialLink[] = [
  // github.com/nivaas20 verified: the account exists and hosts the Food-App repository
  // that the resume links to.
  { label: 'GitHub', handle: 'nivaas20', url: 'https://github.com/nivaas20' },
  // TODO: confirm the exact LinkedIn profile URL with the user before linking.
  { label: 'LinkedIn', handle: 'nivaas-m' },
]

export const education = {
  degree: 'Bachelor of Engineering',
  field: 'Computer Science and Design',
  school: "Alva's Institute of Engineering and Technology",
  place: 'Moodbidri, Karnataka',
  years: '2023 – 2027',
  status: 'Pursuing',
  cgpa: '7.2 / 10',
  relevantStudy: ['UI/UX', 'eBox', 'Coursera', 'Infosys Springboard modules', 'Tute Dude (UI/UX)'],
}

export const skillGroups = [
  {
    id: 'graphic',
    title: 'Graphic & Visual Design',
    items: ['Graphic Design', 'Visual Design', 'Digital Design', 'Layout Design', 'Typography', 'Color Theory', 'Visual Hierarchy'],
  },
  {
    id: 'uiux',
    title: 'UI/UX Design',
    items: ['UI Design', 'UX Design', 'User-Centered Design', 'User Research', 'User Flows', 'Information Architecture', 'Wireframing', 'Prototyping', 'Usability Principles'],
  },
  {
    id: 'techniques',
    title: 'Design Techniques',
    items: ['Low-Fidelity Wireframes', 'High-Fidelity Prototypes', 'Interactive Prototypes', 'Design Systems', 'Component Design', 'Responsive Interface Design'],
  },
  {
    id: 'communication',
    title: 'Visual Communication',
    items: ['Branding Concepts', 'Presentation Design', 'Digital Graphics', 'Image Composition', 'Visual Storytelling'],
  },
] as const

export const tools = [
  { name: 'Figma', note: 'Interfaces, prototypes, print layouts' },
  { name: 'Adobe Photoshop', note: 'Image editing & composition' },
  { name: 'Canva', note: 'Digital graphics' },
] as const

export const initiatives = [
  {
    title: 'UI/UX Design Workshop',
    body: 'Took part in a two-day UI/UX Design Workshop organised by AIET — user interface principles, user experience research, wireframing and prototyping, with hands-on collaborative activities.',
  },
  {
    title: "Alva's Physical Education Website",
    body: 'Currently working with a team on the UI/UX design of this website. In progress.',
    status: 'In progress',
  },
  {
    title: 'Self-learning',
    body: 'Actively learning graphic design and strengthening UI/UX skills, with a focus on user-centred, intuitive interfaces.',
  },
] as const

export const languages = [
  { name: 'English' },
  { name: 'Kannada', level: 'Native' },
  { name: 'Hindi', level: 'Working proficiency' },
  { name: 'Telugu' },
  { name: 'Tamil' },
] as const
