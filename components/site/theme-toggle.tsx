"use client"

import { useSyncExternalStore } from "react"
import { useTheme } from "next-themes"
import { Moon } from "@phosphor-icons/react/dist/csr/Moon"
import { Sun } from "@phosphor-icons/react/dist/csr/Sun"

const noop = () => () => {}

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const mounted = useSyncExternalStore(noop, () => true, () => false)
  const isDark = !mounted || resolvedTheme !== "light"

  const Icon = isDark ? Moon : Sun
  const nextTheme = isDark ? "light" : "dark"
  const label = `Switch to ${nextTheme} mode`
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      data-cursor={label}
      onClick={() => setTheme(nextTheme)}
      className="inline-flex size-8 shrink-0 items-center justify-center rounded-icon bg-foreground text-background transition-colors hover:bg-foreground/80"
    >
      <Icon weight="regular" className="size-4" aria-hidden="true" />
    </button>
  )
}
