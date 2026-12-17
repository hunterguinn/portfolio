import { MotionHeading } from "@/components/site/motion-content"
import { SectionEyebrow } from "./section-eyebrow"

export function SectionStack({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-col gap-28 md:gap-40 lg:gap-48">{children}</div>
}

export function SectionShell({
  id,
  children,
  bordered = true,
  labelledBy = `${id}-title`,
  dividerMotionId = `${id}.divider`,
  className = "",
}: {
  id: string
  children: React.ReactNode
  bordered?: boolean
  /** The id of the element that names this section; null when it has no visible title. */
  labelledBy?: string | null
  dividerMotionId?: string
  className?: string
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy ?? undefined}
      data-motion-group={id}
      className={`page-band ${bordered ? "section-shell-bordered" : ""}`}
    >
      {bordered && (
        <div
          aria-hidden="true"
          data-motion="motion-line-draw"
          data-motion-line="horizontal"
          data-motion-id={dividerMotionId}
          className="section-divider border-t"
        />
      )}
      <div className={`page-container flex flex-col gap-10 md:gap-12 ${className}`}>
        {children}
      </div>
    </section>
  )
}

export function SectionTitle({ id, motionId, children }: { id: string; motionId: string; children: React.ReactNode }) {
  return <MotionHeading as="h2" id={`${id}-title`} motionId={motionId} className="text-display">{children}</MotionHeading>
}

export function SectionHeader({ id, scope, label, title }: { id: string; scope: string; label: string; title: string }) {
  return (
    <div className="flex flex-col gap-6">
      <SectionEyebrow motionId={`${scope}.eyebrow`}>{label}</SectionEyebrow>
      <SectionTitle id={id} motionId={`${scope}.heading`}>{title}</SectionTitle>
    </div>
  )
}
