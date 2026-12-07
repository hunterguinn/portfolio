import { MotionLabel } from "@/components/site/motion-content"

export function SectionEyebrow({ children, motionId, typewriter }: { children: string; motionId?: string; typewriter?: boolean }) {
  return (
    <p data-motion={motionId ? "motion-fade" : undefined} data-motion-id={typewriter ? undefined : motionId} className="text-eyebrow section-eyebrow pt-16 lg:pt-24">
      <span className="section-eyebrow-dot" aria-hidden="true" />
      {typewriter && motionId ? <MotionLabel text={children} motionId={motionId} /> : children}
    </p>
  )
}
