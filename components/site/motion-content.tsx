import type { CSSProperties, ReactNode } from "react"

export function MotionHeading({ as: Heading, id, motionId, className, children }: {
  as: "h1" | "h2" | "h3"
  id?: string
  motionId: string
  className?: string
  children: ReactNode
}) {
  return (
    <Heading id={id} data-motion="motion-mask-rise" data-motion-id={motionId} className={className}>
      <span data-motion-source>{children}</span>
      <span data-motion-overlay aria-hidden="true" inert />
    </Heading>
  )
}

export function MotionLabel({ text, motionId, stage }: { text: string; motionId: string; stage?: "metadata" | "tools" }) {
  return (
    <span data-motion="motion-typewriter" data-motion-stage={stage} data-motion-id={motionId} style={{ "--motion-characters": Array.from(text).length } as CSSProperties}>
      <span data-motion-typing>{text}</span>
    </span>
  )
}
