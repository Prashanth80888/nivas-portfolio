import { Link } from 'react-router-dom'
import { SplitText } from '../animations/SplitText'
import { CropMarks } from '../components/PrintMarks'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export function NotFound() {
  useDocumentTitle('Page not found')
  return (
    <section className="paper-grain flex min-h-svh flex-col items-center justify-center bg-paper px-5 text-center">
      <div className="relative px-10 py-8">
        <CropMarks className="text-ink/40" />
        <SplitText as="h1" text="404" immediate className="block font-display text-[clamp(6rem,24vw,20rem)] font-bold leading-[0.8] tracking-[-0.06em]" />
      </div>
      <p className="mt-6 font-serif text-3xl italic">This page didn't make it to print.</p>
      <Link to="/" className="mono-label mt-10 rounded-full bg-ink px-6 py-3 text-paper transition-colors hover:bg-vermilion">
        Back to the portfolio
      </Link>
    </section>
  )
}
