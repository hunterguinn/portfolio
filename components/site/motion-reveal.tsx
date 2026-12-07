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

function mountHeadingMask(heading: HTMLElement, onComplete: () => void) {
  const source = heading.querySelector<HTMLElement>(":scope > [data-motion-source]")
  const overlay = heading.querySelector<HTMLElement>(":scope > [data-motion-overlay]")
  if (!source || !overlay) return false

  const { top, height } = heading.getBoundingClientRect()
  const range = document.createRange()
  range.selectNodeContents(source)
  const centers = Array.from(range.getClientRects(), (rect) => rect.top + rect.height / 2 - top).sort((a, b) => a - b)
  const lineHeight = Number.parseFloat(getComputedStyle(heading).lineHeight) || height
  const lines = centers.filter((center, index) => !index || center - centers[index - 1] > lineHeight / 2)
  if (!lines.length) return false

  // Sample the original browser-wrapped lines; only the decorative copies move.
  const cuts = [0, ...lines.slice(1).map((center, index) => (lines[index] + center) / 2), height]
  const fragment = document.createDocumentFragment()
  for (let index = 0; index < lines.length; index++) {
    const mask = document.createElement("span")
    mask.className = "motion-heading-mask"
    mask.style.setProperty("--mask-top", `${cuts[index]}px`)
    mask.style.setProperty("--mask-height", `${cuts[index + 1] - cuts[index]}px`)
    mask.style.setProperty("--mask-index", String(index))

    const line = document.createElement("span")
    line.className = "motion-heading-line"
    const copy = source.cloneNode(true) as HTMLElement
    copy.removeAttribute("data-motion-source")
    copy.className = "motion-heading-copy"
    copy.querySelectorAll("[id]").forEach((node) => node.removeAttribute("id"))
    line.append(copy)
    mask.append(line)
    fragment.append(mask)
    if (index === lines.length - 1) line.addEventListener("animationend", onComplete, { once: true })
  }

  overlay.replaceChildren(fragment)
  return true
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
    const activeMasks = new Set<HTMLElement>()
    const enteringAtAnchor = Boolean(location.hash) || window.scrollY > offset
    let viewportWidth = window.innerWidth

    function clearMask(element: HTMLElement) {
      if (!activeMasks.delete(element)) return
      element.removeAttribute("data-motion-masked")
      element.querySelector(":scope > [data-motion-overlay]")?.replaceChildren()
    }

    function clearMasks() {
      activeMasks.forEach(clearMask)
    }

    function settle(element: HTMLElement, root: Root, play: boolean) {
      const entry = roots.get(root)
      entry?.observer.unobserve(element)
      entry?.pending.delete(element)
      seen.add(element)
      if (play && element.dataset.motion === "motion-mask-rise") {
        play = !element.matches(":focus-within") && mountHeadingMask(element, () => clearMask(element))
        if (play) {
          activeMasks.add(element)
          element.dataset.motionMasked = ""
        }
      }
      if (play) {
        element.dataset.motionState = "play"
        marked.add(element)
      } else {
        clearMask(element)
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
          const restoring = instant
          const jumped = Math.abs(position - lastScroll) > (bottom - top) / 2
          lastScroll = position
          instant = false
          if (!restoring && !jumped) return
          for (const element of pending) {
            const rect = element.getBoundingClientRect()
            if (rect.bottom <= top || (restoring && rect.top < bottom)) settle(element, root, false)
          }
          if (restoring) {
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
          if (!root) {
            window.removeEventListener("hashchange", onViewportChange)
            window.removeEventListener("pageshow", onPageShow)
          }
        },
      }
      roots.set(root, entry)
      return entry
    }

    function register(element: HTMLElement, initial = false) {
      if (seen.has(element) || marked.has(element)) return
      if (preference.matches) {
        seen.add(element)
        return
      }
      const root = element.closest<HTMLElement>(scrollRoot)
      const { top, bottom } = rootBounds(root)
      const rect = element.getBoundingClientRect()
      if (!rect.height) return
      if (rect.bottom <= top) {
        settle(element, root, false)
        return
      }
      if (rect.top < bottom - offset) {
        settle(element, root, !(initial && !root && enteringAtAnchor))
        return
      }
      const entry = watch(root)
      element.dataset.motionState = "pending"
      marked.add(element)
      entry.pending.add(element)
      entry.observer.observe(element)
    }

    function collect(node: ParentNode, initial = false) {
      if (node instanceof HTMLElement && node.matches(target)) register(node, initial)
      node.querySelectorAll<HTMLElement>(target).forEach((element) => register(element, initial))
    }

    const mounts = new MutationObserver((records) => {
      let contentChanged = false
      for (const record of records) {
        if (record.target instanceof HTMLElement && record.target.hasAttribute("data-motion-overlay")) continue
        contentChanged = true
        record.addedNodes.forEach((node) => { if (node instanceof HTMLElement) collect(node) })
      }
      if (!contentChanged) return
      for (const element of marked) {
        if (element.isConnected) continue
        clearMask(element)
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

    const refresh = () => {
      if (window.innerWidth !== viewportWidth) {
        clearMasks()
        viewportWidth = window.innerWidth
      }
      collect(document)
    }
    collect(document, true)
    window.addEventListener("resize", refresh)
    document.fonts.addEventListener("loadingdone", clearMasks)
    mounts.observe(document.body, { childList: true, subtree: true })
    document.addEventListener("focusin", showOnFocus)
    preference.addEventListener("change", onPreference)

    return () => {
      mounts.disconnect()
      window.removeEventListener("resize", refresh)
      document.fonts.removeEventListener("loadingdone", clearMasks)
      clearMasks()
      roots.forEach(({ cleanup }) => cleanup())
      document.querySelectorAll("[data-motion-state]").forEach((element) => element.removeAttribute("data-motion-state"))
      document.removeEventListener("focusin", showOnFocus)
      preference.removeEventListener("change", onPreference)
    }
  }, [pathname])

  return null
}
