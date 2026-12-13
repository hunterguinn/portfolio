import type { ReactNode } from "react"

type DirectionalIconProps = {
  children: ReactNode
  direction?: "right" | "diagonal" | "left"
  size?: "small" | "medium" | "large"
}

export function DirectionalIcon({ children, direction = "right", size = "medium" }: DirectionalIconProps) {
  return (
    <span className="directional-icon" data-direction={direction} data-size={size} aria-hidden="true">
      <span className="directional-icon-track">
        {children}
        {children}
      </span>
    </span>
  )
}
