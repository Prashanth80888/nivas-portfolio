import { CropMarks, RegistrationMark } from './PrintMarks'

/**
 * Development-only stand-in for an export that has not been supplied yet.
 * It is deliberately an empty proof sheet — never a mock of the real design.
 */
export function PendingArtwork({ label, aspect = 0.72, className = '' }: { label: string; aspect?: number; className?: string }) {
  return (
    <div
      className={`relative flex items-center justify-center border border-dashed border-current/30 bg-[repeating-linear-gradient(135deg,transparent_0_14px,rgb(0_0_0/0.035)_14px_15px)] text-current ${className}`}
      style={{ aspectRatio: aspect }}
      role="img"
      aria-label={`Artwork pending: ${label}`}
    >
      <CropMarks inset={8} size={16} animate={false} className="opacity-50" />
      <div className="flex max-w-[80%] flex-col items-center gap-3 text-center opacity-70">
        <RegistrationMark size={22} />
        <span className="mono-label">Artwork pending</span>
        <span className="font-mono text-[11px] break-all opacity-80">figma-exports/{label}</span>
      </div>
    </div>
  )
}
