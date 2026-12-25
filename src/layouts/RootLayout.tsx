import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Suspense, useState } from 'react'
import { useLocation, useOutlet } from 'react-router-dom'
import { Nav } from '../components/Nav'
import { Cursor } from '../components/Cursor'
import { Preloader } from '../components/Preloader'
import { Footer } from '../components/Footer'
import { useLenis } from '../hooks/useSmoothScroll'
import { quart } from '../animations/easings'
import { IntroContext } from './introContext'

/**
 * Page transitions: the outgoing page is covered by an ink curtain rising from the
 * bottom; the incoming page is revealed as the curtain continues off the top.
 */
export function RootLayout() {
  const location = useLocation()
  const outlet = useOutlet()
  const lenis = useLenis()
  const reduce = useReducedMotion()
  const [introDone, setIntroDone] = useState(false)

  const onExitComplete = () => {
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true })
    else window.scrollTo(0, 0)
  }

  return (
    <IntroContext.Provider value={introDone}>
      <Preloader onDone={() => setIntroDone(true)} />
      <Cursor />
      <Nav />
      <AnimatePresence mode="wait" initial={false} onExitComplete={onExitComplete}>
        <motion.div key={location.pathname} initial="initial" animate="enter" exit="exit" variants={{ exit: { opacity: 1, transition: { duration: reduce ? 0.1 : 0.75 } } }}>
          <main id="main">
            <Suspense fallback={<div className="min-h-svh" />}>{outlet}</Suspense>
          </main>
          <Footer />
          {!reduce && (
            <>
              <motion.div
                aria-hidden
                className="pointer-events-none fixed inset-0 z-[300] origin-bottom bg-ink"
                variants={{ initial: { scaleY: 0 }, enter: { scaleY: 0 }, exit: { scaleY: 1, transition: { duration: 0.7, ease: quart } } }}
              />
              <motion.div
                aria-hidden
                className="pointer-events-none fixed inset-0 z-[300] origin-top bg-ink"
                variants={{ initial: { scaleY: 1 }, enter: { scaleY: 0, transition: { duration: 0.8, ease: quart, delay: 0.05 } }, exit: { scaleY: 0 } }}
              />
            </>
          )}
        </motion.div>
      </AnimatePresence>
    </IntroContext.Provider>
  )
}
