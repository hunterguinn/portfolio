"use client"

import { syncInstantScroll } from "./smooth-scroll"
import { useLayoutEffect } from "react"
import { usePathname } from "next/navigation"

/** Start each page visit at the top, including history navigation and restored tabs. */
export function ScrollToTop() {
  const pathname = usePathname()

  useLayoutEffect(() => {
    const reset = () => {
      const target = window.location.hash ? document.getElementById(decodeURIComponent(window.location.hash.slice(1))) : null
      if (target) target.scrollIntoView({ behavior: "instant" })
      else window.scrollTo({ top: 0, left: 0, behavior: "instant" })
      syncInstantScroll()
    }
    reset()
    // Run after the router's own scroll handling has settled as well.
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(reset)
    })
    window.addEventListener("pageshow", reset)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("pageshow", reset)
    }
  }, [pathname])

  return null
}
