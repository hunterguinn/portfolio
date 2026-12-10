import { MotionLabel } from "@/components/site/motion-content"

export function SectionEyebrow({ children, motionId, variant = "section" }: {
  children: string
  motionId?: string
  variant?: "section" | "portfolio"
}) {
  return (
    <p className={variant === "portfolio" ? "text-eyebrow section-eyebrow section-eyebrow-portfolio" : "text-eyebrow section-eyebrow pt-16 lg:pt-24"}>
      <span className="section-eyebrow-dot" aria-hidden="true" />
      {motionId ? <MotionLabel text={children} motionId={motionId} /> : children}
    </p>
  )
}
