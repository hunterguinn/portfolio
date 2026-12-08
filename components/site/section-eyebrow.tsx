import { MotionLabel } from "@/components/site/motion-content"

export function SectionEyebrow({ children, motionId }: { children: string; motionId?: string }) {
  return (
    <p className="text-eyebrow section-eyebrow pt-16 lg:pt-24">
      <span className="section-eyebrow-dot" aria-hidden="true" />
      {motionId ? <MotionLabel text={children} motionId={motionId} /> : children}
    </p>
  )
}
