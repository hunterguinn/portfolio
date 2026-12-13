"use client"

import Lenis from "lenis"
import { useEffect } from "react"
import { usePathname } from "next/navigation"

let current: Lenis | null = null

export function preserveScrollGutter() {
  const root = document.documentElement
  if (root.matches("[data-route-motion], [data-modal-motion]")) return
  root.toggleAttribute("data-scroll-gutter", root.clientWidth < window.innerWidth)
}

/** Synchronize after an instant router/history reset; discard any remaining inertia. */
export function syncInstantScroll() {
  current?.resize()
  current?.scrollTo(window.scrollY, { immediate: true, force: true })
}

export function SmoothScroll() {
  const pathname = usePathname()
  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)")
    let lenis: Lenis | null = null
    const configure = () => {
      lenis?.destroy()
      current = lenis = null
      if (preference.matches) return
      const tokens = getComputedStyle(document.documentElement)
      lenis = new Lenis({
        lerp: Number(tokens.getPropertyValue("--scroll-lerp")) || 0.1,
        wheelMultiplier: Number(tokens.getPropertyValue("--scroll-wheel-multiplier")) || 1,
        syncTouch: false,
        autoRaf: true,
        allowNestedScroll: true,
        virtualScroll: () => !document.documentElement.matches("[data-route-motion], [data-modal-motion]") &&
          !["hidden", "clip"].includes(getComputedStyle(document.body).overflowY),
        prevent: node => Boolean(node.closest('[data-motion-root], [role="dialog"], [data-lenis-prevent]')),
      })
      current = lenis
    }
    const anchor = (event: MouseEvent) => {
      if (!lenis || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const link = (event.target as Element).closest<HTMLAnchorElement>("a[href]")
      if (!link || link.target || link.hasAttribute("download")) return
      const url = new URL(link.href)
      if (url.origin !== location.origin || url.pathname !== location.pathname || url.search !== location.search || !url.hash) return
      let id: string
      try { id = decodeURIComponent(url.hash.slice(1)) } catch { return }
      const target = document.getElementById(id)
      if (!target || target.closest("[data-motion-root]")) return
      event.preventDefault()
      history.pushState(null, "", url.hash)
      window.dispatchEvent(new HashChangeEvent("hashchange"))
      const offset = -(parseFloat(getComputedStyle(target).scrollMarginTop) || 0)
      lenis.scrollTo(target, { offset, onComplete: () => {
        if (!target.hasAttribute("tabindex")) {
          target.setAttribute("tabindex", "-1")
          target.addEventListener("blur", () => target.removeAttribute("tabindex"), { once: true })
        }
        target.focus({ preventScroll: true })
      } })
    }
    configure()
    preference.addEventListener("change", configure)
    document.addEventListener("click", anchor)
    return () => {
      preference.removeEventListener("change", configure)
      document.removeEventListener("click", anchor)
      lenis?.destroy()
      current = null
    }
  }, [pathname])
  return null
}
