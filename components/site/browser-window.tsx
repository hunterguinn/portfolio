import type { ReactNode } from "react"
import { ArrowsOutSimple } from "@phosphor-icons/react/dist/ssr/ArrowsOutSimple"
import { Minus } from "@phosphor-icons/react/dist/ssr/Minus"
import { Monitor } from "@phosphor-icons/react/dist/ssr/Monitor"
import { Pause } from "@phosphor-icons/react/dist/ssr/Pause"
import { Stop } from "@phosphor-icons/react/dist/ssr/Stop"
import { X } from "@phosphor-icons/react/dist/ssr/X"

const windowControls = [
  { label: "Close window", Icon: X, opacity: "bg-foreground/35" },
  { label: "Hide window", Icon: Minus, opacity: "bg-foreground/25" },
  { label: "Expand window", Icon: ArrowsOutSimple, opacity: "bg-foreground/15" },
]

export function BrowserWindow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative w-full overflow-hidden rounded-md border border-border bg-surface shadow-lg ${className}`}>
      <div className="flex h-12 min-w-0 items-center gap-3 border-b border-border bg-surface px-3 sm:px-4">
        <div className="flex shrink-0 items-center gap-1.5">
          {windowControls.map(({ label, Icon, opacity }) => (
            <button
              key={label}
              type="button"
              aria-label={label}
              title={label}
              className={`group/window-control relative grid size-3 place-items-center rounded-full ${opacity} transition-colors duration-(--motion-feedback) hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/40`}
            >
              <Icon weight="bold" className="size-2 text-background opacity-0 transition-opacity duration-(--motion-feedback) group-hover/window-control:opacity-100 group-focus-visible/window-control:opacity-100" aria-hidden="true" />
            </button>
          ))}
        </div>
        <label className="flex h-7 min-w-0 flex-1 items-center gap-2 rounded-sm border border-border bg-background px-2.5 transition-colors focus-within:border-secondary">
          <span className="block size-1.5 shrink-0 rounded-full bg-secondary/70" aria-hidden="true" />
          <input
            type="text"
            aria-label="Search or enter address"
            placeholder="Search or enter address"
            spellCheck={false}
            className="h-full min-w-0 flex-1 overflow-hidden bg-transparent text-ellipsis whitespace-nowrap text-caption text-foreground outline-none placeholder:text-secondary"
          />
        </label>
        <button type="button" aria-label="Browser menu" title="Browser menu" className="grid size-6 shrink-0 place-items-center rounded-sm text-secondary transition-colors duration-(--motion-feedback) hover:bg-secondary/15 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/40">
          <span className="flex gap-0.5" aria-hidden="true">
            <span className="size-0.5 rounded-full bg-current" />
            <span className="size-0.5 rounded-full bg-current" />
            <span className="size-0.5 rounded-full bg-current" />
          </span>
        </button>
      </div>

      <div className="absolute left-1/2 top-10 z-10 flex max-w-[calc(100%-1rem)] -translate-x-1/2 items-center gap-2 rounded-full border border-border bg-surface px-2.5 py-1.5 text-caption text-foreground shadow-md sm:gap-3 sm:px-3">
        <span className="flex min-w-0 items-center gap-1.5 whitespace-nowrap">
          <Monitor weight="regular" className="size-3.5 shrink-0 text-secondary" aria-hidden="true" />
          <span className="truncate">Sharing screen</span>
        </span>
        <span className="h-4 w-px shrink-0 bg-border" aria-hidden="true" />
        <button type="button" aria-label="Pause screen sharing" title="Pause sharing" className="grid size-6 shrink-0 place-items-center rounded-full text-secondary transition-colors duration-(--motion-feedback) hover:bg-secondary/15 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/40">
          <Pause weight="fill" className="size-3" aria-hidden="true" />
        </button>
        <button type="button" aria-label="Stop screen sharing" title="Stop sharing" className="grid size-6 shrink-0 place-items-center rounded-full text-secondary transition-colors duration-(--motion-feedback) hover:bg-secondary/15 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/40">
          <Stop weight="fill" className="size-3" aria-hidden="true" />
        </button>
      </div>

      <div className="w-full bg-surface [&>img]:block [&>img]:h-auto [&>img]:w-full [&>img]:rounded-none [&>img]:border-0">
        {children}
      </div>
    </div>
  )
}
