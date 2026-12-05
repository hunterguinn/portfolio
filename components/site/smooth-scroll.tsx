"use client"

import { useEffect } from "react"
import Lenis from "lenis"

/** Eased page scrolling; pauses while a modal locks the page and stays off for reduced motion. */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const lenis = new Lenis({ autoRaf: true, anchors: true, lerp: 0.1 })
    const root = document.documentElement

    const syncLock = () => {
      const locked = [root, document.body].some((element) => getComputedStyle(element).overflow === "hidden")
      if (locked) lenis.stop()
      else lenis.start()
    }
    const observer = new MutationObserver(syncLock)
    observer.observe(root, { attributes: true, attributeFilter: ["style", "class"] })
    observer.observe(document.body, { attributes: true, attributeFilter: ["style", "class"] })

    return () => {
      observer.disconnect()
      lenis.destroy()
    }
  }, [])

  return null
}
