import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Hero } from '../sections/Hero'
import { SkillsMarquee } from '../sections/SkillsMarquee'
import { SelectedWorks } from '../sections/SelectedWorks'
import { About } from '../sections/About'
import { Skills } from '../sections/Skills'
import { Contact } from '../sections/Contact'
import { useScrollTo } from '../hooks/useSmoothScroll'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export function Home() {
  const { hash } = useLocation()
  const scrollTo = useScrollTo()
  useDocumentTitle()

  // Arriving from another page via /#section: scroll once the page has painted.
  useEffect(() => {
    if (!hash) return
    const id = window.setTimeout(() => scrollTo(hash), 120)
    return () => window.clearTimeout(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hash])

  return (
    <>
      <Hero />
      <SkillsMarquee />
      <SelectedWorks />
      <About />
      <Skills />
      <Contact />
    </>
  )
}
