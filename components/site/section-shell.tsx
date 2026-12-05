/** Editorial section inside the full-width page container, opened by a divider that draws in on view. */
export function SectionShell({
  id,
  children,
  bordered = true,
  className = "",
}: {
  id?: string
  children: React.ReactNode
  bordered?: boolean
  className?: string
}) {
  return (
    <section id={id} aria-labelledby={id ? `${id}-title` : undefined} className="page-band">
      <div className="page-container">
        {bordered ? <span data-reveal="line" className="divider" aria-hidden="true" /> : null}
        <div className={`flex w-full flex-col gap-10 md:gap-12 ${className}`}>{children}</div>
      </div>
    </section>
  )
}

export function SectionTitle({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <h2 id={id ? `${id}-title` : undefined} className="text-display text-balance">
      {children}
    </h2>
  )
}

/** Section title and its intro copy, revealed together as one unit. */
export function SectionHeader({ children }: { children: React.ReactNode }) {
  return (
    <div data-reveal="" className="flex flex-col gap-6">
      {children}
    </div>
  )
}

/** Intro copy under a section title, held to a readable measure. Place inside SectionHeader. */
export function SectionIntro({ children }: { children: React.ReactNode }) {
  return <p className="reading-measure text-body text-muted text-pretty">{children}</p>
}
