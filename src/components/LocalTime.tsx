import { useEffect, useState } from 'react'
import { profile } from '../data/profile'

const fmt = new Intl.DateTimeFormat('en-IN', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: profile.timezone })

/** Bangalore local time; refreshes every 20 seconds. */
export function LocalTime({ className = '' }: { className?: string }) {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 20_000)
    return () => window.clearInterval(id)
  }, [])
  return (
    <time className={className} dateTime={now.toISOString()}>
      {fmt.format(now)} IST
    </time>
  )
}
