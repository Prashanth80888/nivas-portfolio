import { AnimatePresence, motion, useMotionValue, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef, useState } from 'react'
import { SplitText } from '../animations/SplitText'
import { Reveal } from '../animations/Reveal'
import { expo } from '../animations/easings'
import { CaseHeading, NextProject, Palette, ProjectMeta } from '../components/CaseKit'
import { HorizontalScroll } from '../components/HorizontalScroll'
import { PhoneMockup } from '../components/PhoneMockup'
import { ScreenCrop } from '../components/ScreenCrop'
import { artworksIn } from '../data/assets'
import { getProject } from '../data/projects'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

const project = getProject('foodgo')

// Screen order follows the rows of the original design board.
// Descriptions state only what is visible on each screen.
const journey = [
  { id: 'food-app/01-splash', step: 'Launch', title: 'Splash', body: 'The Foodgo wordmark on a red gradient, with burger photography rising from the bottom edge.' },
  { id: 'food-app/02-home', step: 'Browse', title: 'Home', body: 'Search with a filter button, category chips — All, Combos, Sliders — and a two-column grid of rated items with favourites.' },
  { id: 'food-app/04-detail-cheeseburger', step: 'Choose', title: 'Product detail', body: 'Hero image, rating and delivery time, description, a spice slider, a portion stepper, price and an Order Now button.' },
  { id: 'food-app/08-customize', step: 'Customise', title: 'Customise', body: 'Spice and portion controls alongside add-on toppings and side options, with a running total.' },
  { id: 'food-app/09-order-summary-payment', step: 'Checkout', title: 'Order summary & payment', body: 'Order, taxes, delivery fee, total and estimated delivery time — then a choice of saved credit or debit card.' },
  { id: 'food-app/10-payment-success', step: 'Confirm', title: 'Payment success', body: 'A confirmation card: the payment is successful and a receipt has been sent by mail.' },
  { id: 'food-app/11-user-profile', step: 'Account', title: 'User profile', body: 'Name, email, delivery address and password fields, links to payment details and order history, Edit Profile and Log out.' },
]

const details = [
  { id: 'food-app/04-detail-cheeseburger', name: 'Cheeseburger' },
  { id: 'food-app/05-detail-veggie-burger', name: 'Veggie Burger' },
  { id: 'food-app/06-detail-chicken-burger', name: 'Chicken Burger' },
  { id: 'food-app/07-detail-mushroom-burger', name: 'Mushroom Burger' },
]

// Callout anchors in the customise screen's 430 × 932 pixel space.
const callouts = [
  { x: 292, y: 228, label: 'Spice slider', side: 'right' },
  { x: 300, y: 368, label: 'Portion stepper', side: 'right' },
  { x: 60, y: 520, label: 'Toppings', side: 'left' },
  { x: 60, y: 712, label: 'Side options', side: 'left' },
  { x: 312, y: 843, label: 'Total & order', side: 'right' },
] as const

// Regions of real screens, in source pixels.
const components = [
  { screen: 'food-app/02-home', x: 12, y: 14, w: 290, h: 86, label: 'Wordmark & greeting' },
  { screen: 'food-app/02-home', x: 12, y: 126, w: 414, h: 78, label: 'Search & filter' },
  { screen: 'food-app/02-home', x: 6, y: 252, w: 424, h: 72, label: 'Category chips' },
  { screen: 'food-app/02-home', x: 12, y: 356, w: 198, h: 236, label: 'Product card' },
  { screen: 'food-app/04-detail-cheeseburger', x: 8, y: 700, w: 414, h: 90, label: 'Spice & portion controls' },
  { screen: 'food-app/04-detail-cheeseburger', x: 16, y: 808, w: 406, h: 90, label: 'Price & primary action' },
  { screen: 'food-app/09-order-summary-payment', x: 10, y: 440, w: 410, h: 290, label: 'Saved payment cards' },
  { screen: 'food-app/08-customize', x: 8, y: 472, w: 414, h: 106, label: 'Topping tiles' },
]

const palette = [
  { hex: '#F02B3A', name: 'Foodgo red' },
  { hex: '#FC7173', name: 'Blush' },
  { hex: '#3C2F2F', name: 'Cocoa' },
  { hex: '#FFF5F5', name: 'Mist' },
  { hex: '#7A7979', name: 'Body grey' },
]

function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const phoneY = useTransform(scrollYProgress, [0, 1], ['0%', '-22%'])
  const wordX = useTransform(scrollYProgress, [0, 1], ['0%', '-14%'])
  const sideY = useTransform(scrollYProgress, [0, 1], ['0%', '-40%'])

  return (
    <section ref={ref} className="relative min-h-svh overflow-hidden bg-cocoa-deep px-5 pb-16 pt-28 text-mist md:px-10 md:pt-32">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-[45%] h-[110vmin] w-[110vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(239,42,57,0.5),transparent_72%)]" />
      <motion.p
        aria-hidden
        style={reduce ? undefined : { x: wordX }}
        className="text-outline pointer-events-none absolute left-0 top-[24%] whitespace-nowrap font-display text-[34vw] font-bold leading-none tracking-[-0.06em] text-foodgo/50"
      >
        FOODGO FOODGO
      </motion.p>

      <div className="relative z-10 flex items-center gap-4">
        <span className="font-display text-sm font-semibold text-foodgo">{project.number}</span>
        <span className="h-px w-10 bg-mist/30" />
        <span className="mono-label opacity-70">{project.category}</span>
      </div>
      <h1 className="relative z-10 mt-6">
        <SplitText text={project.title} immediate className="block font-display text-[clamp(4.5rem,14vw,14rem)] font-bold leading-[0.82] tracking-[-0.06em]" />
        <SplitText text={project.subtitle} by="words" immediate delay={0.25} className="mt-2 block font-serif text-[clamp(1.8rem,4vw,3.6rem)] italic text-foodgo-blush" />
      </h1>

      <div className="relative z-10 mt-12 flex items-end justify-center gap-[3vw] md:-mt-[4vw] md:justify-end md:pr-[6vw]">
        <motion.div style={reduce ? undefined : { y: sideY }} className="hidden w-[15vw] max-w-[220px] translate-y-[18%] md:block" initial={reduce ? false : { opacity: 0, y: 120 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.4, ease: expo, delay: 0.5 }}>
          <PhoneMockup screenId="food-app/02-home" alt="Foodgo home screen" tone="light" sizes="220px" priority />
        </motion.div>
        <motion.div style={reduce ? undefined : { y: phoneY }} className="w-[62vw] max-w-[300px] md:w-[21vw]">
          <motion.div initial={reduce ? false : { opacity: 0, y: 160, rotate: 6 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ duration: 1.5, ease: expo, delay: 0.3 }}>
            <PhoneMockup screenId="food-app/01-splash" alt="Foodgo splash screen with the wordmark on a red gradient" tone="light" sizes="300px" priority />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

function Overview() {
  const screenCount = artworksIn('food-app').length
  return (
    <section className="bg-mist px-5 py-24 text-cocoa md:px-10 md:py-36">
      <CaseHeading index="01" kicker="Overview" title="A food ordering journey, from first tap to receipt.">
        {project.summary}
      </CaseHeading>
      <ProjectMeta
        className="mt-16 md:mt-24"
        items={[
          { label: 'Discipline', value: project.disciplines.join(', ') },
          { label: 'Tool', value: project.tools.join(', ') },
          { label: 'Platform', value: 'Mobile · 430 × 932' },
          { label: 'Screens', value: `${screenCount} designed screens` },
        ]}
      />
    </section>
  )
}

function Journey() {
  const progress = useMotionValue(0)
  const width = useTransform(progress, (p) => `${p * 100}%`)
  return (
    <section className="bg-cocoa-deep text-mist" aria-labelledby="journey-title">
      <HorizontalScroll
        onProgress={(p) => progress.set(p)}
        header={
          <div className="flex items-end justify-between gap-6 px-5 pb-10 pt-24 md:px-10 lg:pt-0">
            <div>
              <span className="mono-label opacity-60">(02) The journey</span>
              <h2 id="journey-title" className="mt-3 font-display text-[clamp(2.2rem,5vw,4.6rem)] font-semibold leading-[0.95] tracking-[-0.035em]">
                Screen by screen<span className="font-serif font-normal italic text-foodgo-blush">, in order.</span>
              </h2>
            </div>
            <div className="hidden w-56 lg:block">
              <div className="h-px w-full bg-mist/15">
                <motion.div className="h-px bg-foodgo" style={{ width }} />
              </div>
              <p className="mono-label mt-2 text-right opacity-50">Scroll</p>
            </div>
          </div>
        }
        trackClassName="items-start gap-10 px-5 pb-24 md:px-10 lg:gap-16 lg:pb-0"
      >
        {journey.map((s, i) => (
          <article key={s.id} className="w-[72vw] max-w-[320px] shrink-0 snap-center lg:w-[min(19vw,calc((100svh-330px)*0.4614))] lg:max-w-[300px]">
            <PhoneMockup screenId={s.id} alt={`${s.title} screen`} tone="light" sizes="(min-width:1024px) 19vw, 72vw" />
            <div className="mt-6 flex items-baseline gap-3">
              <span className="font-display text-sm font-semibold text-foodgo">{String(i + 1).padStart(2, '0')}</span>
              <span className="mono-label opacity-60">{s.step}</span>
            </div>
            <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em]">{s.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-mist/70">{s.body}</p>
          </article>
        ))}
        <div aria-hidden className="w-[10vw] shrink-0" />
      </HorizontalScroll>
    </section>
  )
}

function Consistency() {
  const reduce = useReducedMotion()
  return (
    <section className="bg-mist px-5 py-24 text-cocoa md:px-10 md:py-36">
      <CaseHeading index="03" kicker="Consistency" title="One template, four products.">
        The product page keeps the same structure for every item — image, title, rating and time, description, spice and portion controls, then price and order. Only the content changes.
      </CaseHeading>
      <div className="mt-16 grid grid-cols-2 gap-5 md:mt-24 md:grid-cols-4 md:gap-8">
        {details.map((d, i) => (
          <motion.figure
            key={d.id}
            className={i % 2 ? 'md:mt-24' : ''}
            initial={reduce ? false : { opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
            transition={{ duration: 1.2, ease: expo, delay: i * 0.1 }}
            whileHover={reduce ? undefined : { y: -12 }}
          >
            <PhoneMockup screenId={d.id} alt={`Product detail screen — ${d.name}`} sizes="(min-width:768px) 22vw, 45vw" />
            <figcaption className="mono-label mt-4 opacity-60">{d.name}</figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  )
}

function Customise() {
  const reduce = useReducedMotion()
  return (
    <section className="relative overflow-hidden bg-cocoa px-5 py-24 text-mist md:px-10 md:py-36">
      <CaseHeading index="04" kicker="Customise" title="Make it yours — on a single screen.">
        The customise screen gathers every choice in one place: spice level, portion, toppings and sides, with the total updating at the bottom.
      </CaseHeading>
      <div className="relative mx-auto mt-16 w-[78vw] max-w-[360px] md:mt-24">
        <PhoneMockup screenId="food-app/08-customize" alt="Customise screen with spice slider, portion stepper, toppings and side options" tone="light" sizes="360px" />
        {/* callouts — positioned on the screen area (bezel inset 3.2%) */}
        <div className="pointer-events-none absolute inset-[3.2%]">
          {callouts.map((c, i) => (
            <motion.div
              key={c.label}
              className="absolute flex items-center"
              style={{ left: `${(c.x / 430) * 100}%`, top: `${(c.y / 932) * 100}%` }}
              initial={reduce ? false : { opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: '0px 0px -20% 0px' }}
              transition={{ duration: 0.6, delay: 0.3 + i * 0.12 }}
            >
              <span className="relative z-10 -ml-1.5 -mt-1.5 block h-3 w-3 rounded-full bg-foodgo ring-4 ring-foodgo/30" />
              <motion.span
                className={`absolute top-0 hidden h-px bg-mist/60 md:block ${c.side === 'right' ? 'left-0' : 'right-0'}`}
                style={{ width: c.side === 'right' ? `calc(${100 - (c.x / 430) * 100}% + 9rem)` : `calc(${(c.x / 430) * 100}% + 9rem)`, transformOrigin: c.side === 'right' ? 'left' : 'right' }}
                initial={reduce ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease: expo, delay: 0.4 + i * 0.12 }}
              />
            </motion.div>
          ))}
        </div>
        {/* labels outside the device on desktop */}
        <div className="pointer-events-none absolute inset-y-[3.2%] -left-[46%] -right-[46%] hidden md:block">
          {callouts.map((c, i) => (
            <motion.span
              key={c.label}
              className={`mono-label absolute -translate-y-1/2 whitespace-nowrap rounded-full bg-mist px-3 py-1.5 text-cocoa ${c.side === 'right' ? 'right-0' : 'left-0'}`}
              style={{ top: `${(c.y / 932) * 100}%` }}
              initial={reduce ? false : { opacity: 0, x: c.side === 'right' ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: expo, delay: 0.7 + i * 0.12 }}
            >
              {c.label}
            </motion.span>
          ))}
        </div>
      </div>
      <ol className="mx-auto mt-12 grid max-w-md grid-cols-2 gap-3 md:hidden">
        {callouts.map((c, i) => (
          <li key={c.label} className="mono-label flex items-center gap-2">
            <span className="text-foodgo">{i + 1}</span> {c.label}
          </li>
        ))}
      </ol>
    </section>
  )
}

function Navigation() {
  const [alt, setAlt] = useState(false)
  const options = [
    { id: 'food-app/02-home', label: 'Notched bar', note: 'A curved cut-out in the centre of the bottom bar.' },
    { id: 'food-app/03-home-alt-nav', label: 'Raised add button', note: 'A floating “+” button sits in the centre of the bar.' },
  ]
  const current = options[alt ? 1 : 0]
  return (
    <section className="bg-mist px-5 py-24 text-cocoa md:px-10 md:py-36">
      <div className="grid gap-16 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <span className="mono-label opacity-60">(05) Exploration</span>
          <SplitText as="h2" by="words" text="Two takes on the bottom bar." className="mt-4 block font-display text-[clamp(2.2rem,5vw,4.6rem)] font-semibold leading-[0.95] tracking-[-0.035em]" />
          <Reveal className="mt-6 max-w-md text-lg leading-relaxed opacity-80">The design file contains two versions of the home screen that differ only in the navigation bar.</Reveal>
          <div role="radiogroup" aria-label="Navigation version" className="mt-10 inline-flex rounded-full bg-cocoa/10 p-1.5">
            {options.map((o, i) => (
              <button
                key={o.id}
                role="radio"
                aria-checked={alt === (i === 1)}
                onClick={() => setAlt(i === 1)}
                className="relative rounded-full px-5 py-2.5 text-sm font-medium"
              >
                {alt === (i === 1) && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-foodgo" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                <span className={`relative transition-colors ${alt === (i === 1) ? 'text-white' : ''}`}>{o.label}</span>
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.p key={current.id} className="mt-6 text-[15px] opacity-70" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
              {current.note}
            </motion.p>
          </AnimatePresence>
        </div>
        <div className="flex items-end justify-center gap-8 lg:col-span-6">
          <div className="w-[64vw] max-w-[300px]">
            <div className="relative">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div key={current.id} initial={{ opacity: 0, rotateY: -25, x: 40 }} animate={{ opacity: 1, rotateY: 0, x: 0 }} exit={{ opacity: 0, rotateY: 25, x: -40 }} transition={{ duration: 0.7, ease: expo }} style={{ transformPerspective: 1200 }}>
                  <PhoneMockup screenId={current.id} alt={`Home screen — ${current.label}`} sizes="300px" />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
          <div className="hidden w-[180px] space-y-5 sm:block">
            {options.map((o) => (
              <button key={o.id} onClick={() => setAlt(o.id === options[1].id)} className={`block w-full overflow-hidden rounded-xl bg-white p-2 ring-2 transition ${current.id === o.id ? 'ring-foodgo' : 'ring-transparent opacity-60 hover:opacity-100'}`} aria-label={`Show ${o.label}`}>
                <ScreenCrop screenId={o.id} x={0} y={o.id.endsWith('alt-nav') ? 826 : 846} w={430} h={106} alt={`${o.label} navigation bar`} maxScale={1} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function DesignLanguage() {
  const reduce = useReducedMotion()
  return (
    <section className="bg-cocoa-deep px-5 py-24 text-mist md:px-10 md:py-36">
      <CaseHeading index="06" kicker="Design language" title="A small, consistent kit.">
        Red for actions and highlights, warm cocoa for primary buttons, soft rounded cards and pill-shaped chips. These components are cropped straight from the screens.
      </CaseHeading>
      <div className="mt-16 md:mt-24">
        <Palette colors={palette} sampledFrom="the exported screens" dark />
      </div>
      <div className="mt-20 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {components.map((c, i) => (
          <motion.figure
            key={c.label}
            className={`flex flex-col justify-between rounded-2xl bg-white p-5 text-cocoa ${c.h > 150 ? 'lg:row-span-2' : ''}`}
            initial={reduce ? false : { opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: expo, delay: (i % 4) * 0.08 }}
          >
            <div className="flex flex-1 items-center justify-center py-4">
              <ScreenCrop screenId={c.screen} x={c.x} y={c.y} w={c.w} h={c.h} alt={c.label} />
            </div>
            <figcaption className="mono-label mt-3 border-t border-cocoa/10 pt-3 opacity-60">{c.label}</figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  )
}

function Checkout() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y1 = useTransform(scrollYProgress, [0, 1], ['14%', '-6%'])
  const y2 = useTransform(scrollYProgress, [0, 1], ['0%', '0%'])
  const y3 = useTransform(scrollYProgress, [0, 1], ['22%', '-12%'])
  const ys = [y1, y2, y3]
  const screens = [
    { id: 'food-app/09-order-summary-payment', alt: 'Order summary and payment screen' },
    { id: 'food-app/10-payment-success', alt: 'Payment success confirmation screen' },
    { id: 'food-app/11-user-profile', alt: 'User profile screen' },
  ]
  return (
    <section ref={ref} className="overflow-hidden bg-foodgo px-5 py-24 text-white md:px-10 md:py-36">
      <CaseHeading index="07" kicker="Checkout & account" title="Pay, confirm, and manage the account.">
        A clear order summary leads into payment, a confirmation closes the loop, and the profile keeps delivery details editable.
      </CaseHeading>
      <div className="mt-16 flex items-start justify-center gap-[4vw] md:mt-24">
        {screens.map((s, i) => (
          <motion.div key={s.id} className={`w-[30vw] max-w-[300px] ${i === 1 ? 'z-10' : ''}`} style={reduce ? undefined : { y: ys[i] }}>
            <PhoneMockup screenId={s.id} alt={s.alt} sizes="(min-width:768px) 300px, 30vw" />
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default function FoodgoCase() {
  useDocumentTitle('Foodgo — Food delivery app')
  return (
    <article>
      <Hero />
      <Overview />
      <Journey />
      <Consistency />
      <Customise />
      <Navigation />
      <DesignLanguage />
      <Checkout />
      <NextProject current="foodgo" />
    </article>
  )
}
