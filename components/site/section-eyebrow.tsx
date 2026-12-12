import { MotionLabel } from "@/components/site/motion-content"

export function SectionEyebrow({ children, motionId, variant = "section", dotTone }: {
  children: string
  motionId?: string
  variant?: "section" | "portfolio"
  dotTone?: "green" | "yellow"
}) {
  return (
    <p className={variant === "portfolio" ? "text-eyebrow section-eyebrow section-eyebrow-portfolio" : "text-eyebrow section-eyebrow"}>
      <span className={`section-eyebrow-dot${dotTone ? ` section-eyebrow-dot-${dotTone}` : ""}`} aria-hidden="true" />
      {motionId ? <MotionLabel text={children} motionId={motionId} /> : children}
    </p>
  )
}
