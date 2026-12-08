import { MotionHeading } from "@/components/site/motion-content"

/** Editorial section: a single centred reading column inside the page container. */
export function SectionShell({
  id,
  children,
  bordered = true,
  dividerMotionId = id ? `${id}.divider` : undefined,
  className = "",
}: {
  id?: string
  children: React.ReactNode
  bordered?: boolean
  dividerMotionId?: string
  className?: string
}) {
  return (
    <section
      id={id}
      aria-labelledby={id ? `${id}-title` : undefined}
      data-motion-group={id ?? "section"}
      data-motion={bordered && dividerMotionId ? "motion-line-draw" : undefined}
      data-motion-line={bordered && dividerMotionId ? "horizontal" : undefined}
      data-motion-id={bordered ? dividerMotionId : undefined}
      className={`page-band ${bordered ? "border-t" : ""}`}
    >
      <div
        className={`page-container mx-auto flex w-full flex-col gap-10 md:gap-12 ${className}`}
      >
        {children}
      </div>
    </section>
  )
}

export function SectionTitle({ id, motionId, children }: { id?: string; motionId?: string; children: React.ReactNode }) {
  return (
    motionId ? (
      <MotionHeading as="h2" id={id ? `${id}-title` : undefined} motionId={motionId} className="text-display">{children}</MotionHeading>
    ) : (
      <h2 id={id ? `${id}-title` : undefined} className="text-display">{children}</h2>
    )
  )
}

export function SectionHeader({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-col gap-6">{children}</div>
}

export function SectionIntro({ children, motionId }: { children: React.ReactNode; motionId: string }) {
  return <p data-motion="motion-body" data-motion-id={motionId} className="text-body text-muted">{children}</p>
}
