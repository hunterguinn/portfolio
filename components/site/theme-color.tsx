"use client"

import { useEffect } from "react"

/**
 * Keeps the browser's theme-color in step with the active site theme's background token.
 * Watches the root class rather than next-themes state, whose class change lands after child effects.
 */
export function ThemeColor() {
  useEffect(() => {
    const root = document.documentElement
    const sync = () => {
      const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
      const background = getComputedStyle(root).getPropertyValue("--background").trim()
      if (meta && background && meta.content !== background) meta.content = background
    }
    sync()
    const observer = new MutationObserver(sync)
    observer.observe(root, { attributes: true, attributeFilter: ["class"] })
    return () => observer.disconnect()
  }, [])

  return null
}
