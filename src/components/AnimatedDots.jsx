export default function AnimatedDots({ className = '' }) {
  return (
    <span className={`inline-flex items-center gap-1 ${className}`} aria-hidden>
      <span className="dot-pulse w-2 h-2 rounded-full bg-white/80 inline-block" />
      <span className="dot-pulse delay-75 w-2 h-2 rounded-full bg-white/60 inline-block" />
      <span className="dot-pulse delay-150 w-2 h-2 rounded-full bg-white/40 inline-block" />
    </span>
  )
}
