"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"

const target = "[data-motion]"
const scrollRoot = "[data-motion-root]"
type Root = HTMLElement | null

function rootBounds(root: Root) {
  if (!root) return { top: 0, bottom: window.innerHeight }
  const top = root.getBoundingClientRect().top + root.clientTop
  return { top, bottom: top + root.clientHeight }
}

export function MotionReveal() {
  const pathname = usePathname()

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)")
    const offset = Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--motion-trigger-offset")) || 0
    const seen = new WeakSet<HTMLElement>()
    const roots = new Map<Root, {
      observer: IntersectionObserver
      pending: Set<HTMLElement>
      cleanup: () => void
    }>()
    const marked = new Set<HTMLElement>()

    function settle(element: HTMLElement, root: Root, play: boolean) {
      const entry = roots.get(root)
      entry?.observer.unobserve(element)
      entry?.pending.delete(element)
      seen.add(element)
      if (play) {
        element.dataset.motionState = "play"
        marked.add(element)
      } else {
        element.removeAttribute("data-motion-state")
        marked.delete(element)
      }
    }

    function watch(root: Root) {
      const previous = roots.get(root)
      if (previous) return previous
      const pending = new Set<HTMLElement>()
      const observer = new IntersectionObserver((entries) => {
        for (const { target, isIntersecting } of entries) {
          const element = target as HTMLElement
          if (isIntersecting && pending.has(element)) settle(element, root, !preference.matches)
        }
      }, { root, rootMargin: `0px 0px -${offset}px 0px` })
      const scroller = root ?? window
      const scrollPosition = () => root ? root.scrollTop : window.scrollY
      let frame = 0
      let lastScroll = scrollPosition()
      let instant = false

      function flush(force = false) {
        instant ||= force
        if (frame) return
        frame = requestAnimationFrame(() => {
          frame = 0
          const { top, bottom } = rootBounds(root)
          const position = scrollPosition()
          const jumped = instant || Math.abs(position - lastScroll) > (bottom - top) / 2
          lastScroll = position
          instant = false
          for (const element of pending) {
            const rect = element.getBoundingClientRect()
            if (rect.bottom <= top || (jumped && rect.top < bottom)) settle(element, root, false)
          }
          if (jumped) {
            for (const element of marked) {
              if (element.dataset.motionState === "play" && element.closest(scrollRoot) === root) settle(element, root, false)
            }
          }
        })
      }
      const onScroll = () => flush()
      const onViewportChange = () => flush(true)
      const onPageShow = (event: PageTransitionEvent) => { if (event.persisted) flush(true) }
      scroller.addEventListener("scroll", onScroll, { passive: true })
      window.addEventListener("resize", onViewportChange)
      if (!root) {
        window.addEventListener("hashchange", onViewportChange)
        window.addEventListener("pageshow", onPageShow)
      }
      const entry = {
        observer,
        pending,
        cleanup() {
          observer.disconnect()
          cancelAnimationFrame(frame)
          scroller.removeEventListener("scroll", onScroll)
          window.removeEventListener("resize", onViewportChange)
          if (!root) {
            window.removeEventListener("hashchange", onViewportChange)
            window.removeEventListener("pageshow", onPageShow)
          }
        },
      }
      roots.set(root, entry)
      return entry
    }

    function register(element: HTMLElement) {
      if (seen.has(element) || marked.has(element)) return
      const root = element.closest<HTMLElement>(scrollRoot)
      const { top, bottom } = rootBounds(root)
      const rect = element.getBoundingClientRect()
      if (!rect.height) return
      const reserved = element.dataset.motionTrigger === "intro" && !location.hash && window.scrollY < offset
      if (preference.matches || rect.bottom <= top || rect.top < bottom - offset) {
        settle(element, root, !preference.matches && reserved && rect.bottom > top)
        return
      }
      const entry = watch(root)
      element.dataset.motionState = "pending"
      marked.add(element)
      entry.pending.add(element)
      entry.observer.observe(element)
    }

    function collect(node: ParentNode) {
      if (node instanceof HTMLElement && node.matches(target)) register(node)
      node.querySelectorAll<HTMLElement>(target).forEach(register)
    }

    const mounts = new MutationObserver((records) => {
      for (const record of records) {
        record.addedNodes.forEach((node) => { if (node instanceof HTMLElement) collect(node) })
      }
      for (const element of marked) {
        if (element.isConnected) continue
        for (const { observer, pending } of roots.values()) {
          if (pending.delete(element)) observer.unobserve(element)
        }
        marked.delete(element)
      }
      for (const [root, entry] of roots) {
        if (!root || root.isConnected) continue
        entry.cleanup()
        roots.delete(root)
      }
    })
    const showOnFocus = (event: FocusEvent) => {
      if (!(event.target instanceof HTMLElement)) return
      let element = event.target.closest<HTMLElement>(target)
      while (element) {
        if (marked.has(element)) settle(element, element.closest(scrollRoot), false)
        element = element.parentElement?.closest<HTMLElement>(target) ?? null
      }
    }
    const onPreference = () => {
      if (preference.matches) {
        document.querySelectorAll<HTMLElement>("[data-motion-state]").forEach((element) => settle(element, element.closest(scrollRoot), false))
      }
    }

    const refresh = () => collect(document)
    collect(document)
    window.addEventListener("resize", refresh)
    mounts.observe(document.body, { childList: true, subtree: true })
    document.addEventListener("focusin", showOnFocus)
    preference.addEventListener("change", onPreference)

    return () => {
      mounts.disconnect()
      window.removeEventListener("resize", refresh)
      roots.forEach(({ cleanup }) => cleanup())
      document.querySelectorAll("[data-motion-state]").forEach((element) => element.removeAttribute("data-motion-state"))
      document.removeEventListener("focusin", showOnFocus)
      preference.removeEventListener("change", onPreference)
    }
  }, [pathname])

  return null
}
