import Link from "next/link"

export function ScrollCue({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      aria-label={label}
      className="opening-scroll-cue absolute left-1/2 -translate-x-1/2 text-foreground/20 transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
    >
      <svg aria-hidden="true" viewBox="0 0 16 24" className="opening-scroll-icon" fill="none">
        <rect x="1" y="1" width="14" height="22" rx="7" stroke="currentColor" strokeWidth="1.5" />
        <line className="opening-scroll-line" x1="8" y1="5" x2="8" y2="9" stroke="currentColor" />
      </svg>
    </Link>
  )
}
