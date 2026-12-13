"use client"

import { useRef, useSyncExternalStore } from "react"
import { useTheme } from "next-themes"
import { Moon } from "@phosphor-icons/react/dist/csr/Moon"
import { Sun } from "@phosphor-icons/react/dist/csr/Sun"

const noop = () => () => {}

type ViewTransitionDocument = Document & {
  startViewTransition?: (callback: () => void) => { finished: Promise<void> }
}

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const mounted = useSyncExternalStore(noop, () => true, () => false)
  const transitioning = useRef(false)
  const isDark = !mounted || resolvedTheme !== "light"

  const Icon = isDark ? Moon : Sun
  const nextTheme = isDark ? "light" : "dark"
  const label = `Switch to ${nextTheme} mode`

  async function handleToggle(event: React.MouseEvent<HTMLButtonElement>) {
    if (transitioning.current || document.documentElement.hasAttribute("data-route-motion")) return

    const viewTransitionDocument = document as ViewTransitionDocument
    const startViewTransition = viewTransitionDocument.startViewTransition
    if (!startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTheme(nextTheme)
      return
    }

    transitioning.current = true
    const bounds = event.currentTarget.getBoundingClientRect()
    const root = document.documentElement
    root.style.setProperty("--theme-transition-x", `${bounds.left + bounds.width / 2}px`)
    root.style.setProperty("--theme-transition-y", `${bounds.top + bounds.height / 2}px`)
    root.dataset.themeTransitioning = "true"

    try {
      const transition = startViewTransition.call(viewTransitionDocument, () => setTheme(nextTheme))
      await transition.finished
    } catch {
      setTheme(nextTheme)
    } finally {
      delete root.dataset.themeTransitioning
      root.style.removeProperty("--theme-transition-x")
      root.style.removeProperty("--theme-transition-y")
      transitioning.current = false
    }
  }

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={(event) => void handleToggle(event)}
      className="icon-control"
    >
      <span className="theme-toggle-icon inline-flex items-center justify-center" aria-hidden="true">
        <Icon weight="regular" className="size-4" />
      </span>
    </button>
  )
}
