import { ArrowUp } from 'lucide-react'
import { profile } from '../data/profile'
import { useScrollTo } from '../hooks/useSmoothScroll'
import { ColorBar } from './PrintMarks'
import { LocalTime } from './LocalTime'

export function Footer() {
  const scrollTo = useScrollTo()
  return (
    <footer className="bg-ink px-5 pb-6 pt-10 text-paper md:px-10">
      <div className="flex flex-col gap-6 border-t border-paper/15 pt-6 md:flex-row md:items-center md:justify-between">
        <div className="mono-label flex flex-wrap items-center gap-x-6 gap-y-2 opacity-70">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>
            Bangalore · <LocalTime />
          </span>
        </div>
        <ColorBar className="hidden md:inline-flex" />
        <button onClick={() => scrollTo(0)} className="mono-label group flex items-center gap-2 self-start opacity-70 transition hover:opacity-100 md:self-auto">
          Back to top
          <ArrowUp size={14} className="transition-transform duration-500 group-hover:-translate-y-1" />
        </button>
      </div>
    </footer>
  )
}
