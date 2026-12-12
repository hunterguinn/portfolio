import { MotionHeading } from "@/components/site/motion-content"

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
