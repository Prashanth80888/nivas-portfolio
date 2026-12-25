# Nivaas M: portfolio

"Screen & Paper": a portfolio for a UI/UX, visual and graphic designer.
Built with React, Vite, TypeScript, Tailwind CSS v4, Framer Motion, GSAP (ScrollTrigger, Foodgo page only), Lenis and Lucide.

## Run

```bash
npm install
npm run dev       # http://localhost:5173. Runs the asset pipeline first.
npm run build     # typecheck, assets, production build into dist/
npm run preview
```

## Adding artwork

1. Export originals from Figma as **PNG @2x** into `figma-exports/<folder>/`. Folders and
   filenames are listed in `figma-exports/README.md`.
2. Run `npm run assets` (it also runs before `dev` and `build`). This:
   - converts each export to responsive WebP files in `public/assets/projects/`
   - samples a colour palette from the pixels
   - writes `src/data/asset-manifest.json`

The manifest is the only source of images. **A project is published only when its artwork
exists.** In development, missing artwork shows as a labelled "Artwork pending" proof.
In production, the project, its route and its card are left out. No placeholder ever
pretends to be real work.

## Content rules

- Personal details come from the resume (`src/data/profile.ts`).
- Project copy lives in `src/data/projects.ts` and the case pages. It states only what the
  resume says or what is visible on the artwork.
- The LinkedIn URL is not linked until the exact URL is confirmed. Its `url` field is empty on purpose.
- Student ID cards and downloaded reference images are never published.

## Structure

```
src/
  animations/   SplitText (grapheme-safe masked reveals), Reveal, easings
  components/   Artwork, PhoneMockup, ScreenCrop, HorizontalScroll, PageTurn, Lightbox,
                Cursor, Magnetic, Marquee, Nav, Preloader, PrintMarks, CaseKit…
  sections/     Home sections; works/ holds one bespoke feature per project
  pages/        Home, FoodgoCase, BrochureCase, CalendarsCase, NotFound
  layouts/      RootLayout (ink-curtain page transitions)
  hooks/        Lenis smooth scroll, media queries, document title
  data/         profile, projects, assets helpers, generated asset manifest
scripts/build-assets.mjs
```

## Motion and accessibility

- Animation uses transforms and opacity only.
- The marquee pauses when it is off-screen.
- The preloader runs once per session.
- Reduced motion turns off Lenis, the preloader, pinning, parallax and the custom cursor.
  Pinned sequences become plain lists.
- Other details: a skip link, a visually hidden copy of all split text for screen readers,
  keyboard support in the lightbox (Esc, ←, →), and `lang="kn"` on Kannada text.
