import type { ReactNode } from "react"

export function BrowserWindow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`w-full overflow-hidden rounded-md border border-border bg-surface shadow-lg ${className}`}>
      <div className="flex h-10 items-center gap-3 border-b border-border bg-surface px-3 sm:px-4" aria-hidden="true">
        <div className="flex shrink-0 items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-red" />
          <span className="size-2.5 rounded-full bg-yellow" />
          <span className="size-2.5 rounded-full bg-green" />
        </div>
        <div className="flex h-6 min-w-0 flex-1 items-center rounded-sm border border-border bg-background px-2.5">
          <span className="block h-1.5 w-1.5 shrink-0 rounded-full bg-muted/70" />
          <span className="sr-only">Browser window</span>
        </div>
        <span className="size-4 shrink-0 rounded-sm border border-border" />
      </div>
      <div className="w-full bg-surface [&>img]:block [&>img]:h-auto [&>img]:w-full [&>img]:rounded-none [&>img]:border-0">
        {children}
      </div>
    </div>
  )
}
