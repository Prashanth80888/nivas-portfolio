import { Marquee } from '../components/Marquee'

const words = ['UI Design', 'Typography', 'Layout', 'Prototyping', 'Visual Hierarchy', 'Colour', 'Print', 'User Flows', 'Design Systems', 'Visual Storytelling']

function Star() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="mx-6 h-[0.45em] w-[0.45em] text-vermilion md:mx-10">
      <path d="M12 0C12.6 7.2 16.8 11.4 24 12C16.8 12.6 12.6 16.8 12 24C11.4 16.8 7.2 12.6 0 12C7.2 11.4 11.4 7.2 12 0Z" fill="currentColor" />
    </svg>
  )
}

/** Ink band between hero and work — practices drawn from the resume skills. */
export function SkillsMarquee() {
  return (
    <div className="border-y border-ink bg-ink py-5 text-paper md:py-7" aria-label="Practices">
      <Marquee duration={50} className="text-[clamp(2rem,5vw,4.5rem)] leading-none">
        {words.map((w, i) => (
          <span key={w} className="flex items-center">
            <span className={i % 2 ? 'font-serif italic' : 'font-display font-semibold tracking-[-0.03em]'}>{w}</span>
            <Star />
          </span>
        ))}
      </Marquee>
    </div>
  )
}
