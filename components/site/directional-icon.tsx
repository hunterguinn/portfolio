import type { ReactNode } from "react"

export function DirectionalIcon({ children, direction = "right" }: { children: ReactNode; direction?: "right" | "diagonal" | "left" }) {
  return (
    <span className="directional-icon" data-direction={direction} aria-hidden="true">
      {children}
      {children}
    </span>
  )
}
