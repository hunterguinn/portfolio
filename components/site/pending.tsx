import type { ComponentProps } from "react"

export function Pending({ children, ...props }: ComponentProps<"span">) {
  return (
    <span {...props} className="inline-flex items-center rounded-full border border-dashed bg-surface px-2 py-1 text-eyebrow text-secondary">
      {children}
    </span>
  )
}
