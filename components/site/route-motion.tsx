"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { createContext, useCallback, useContext, useLayoutEffect, useRef, type ComponentProps, type ReactNode } from "react"
import { milliseconds } from "@/lib/motion"
import { preserveScrollGutter, syncInstantScroll } from "./smooth-scroll"

const NavigateContext = createContext<(href: string, reverse?: boolean) => void>(() => {})
const reducedMotion = "(prefers-reduced-motion: reduce)"

function currentEntry() {
  const navigation = (window as Window & { navigation?: { currentEntry?: { key: string; index: number } } }).navigation
  return { key: navigation?.currentEntry?.key ?? location.href, index: navigation?.currentEntry?.index }
}

function scrollToPosition(position?: number) {
  let id: string | undefined
  try { id = decodeURIComponent(location.hash.slice(1)) } catch { /* An invalid fragment has no target. */ }
  const target = id ? document.getElementById(id) : null
  if (position !== undefined) window.scrollTo({ top: position, left: 0, behavior: "instant" })
  else if (target) target.scrollIntoView({ behavior: "instant" })
  else window.scrollTo({ top: 0, left: 0, behavior: "instant" })
  syncInstantScroll()
}

type Flight = { reverse: boolean; history: boolean; to: string; animation?: Animation; timeout?: number }

export function RouteMotion({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const curtain = useRef<HTMLDivElement>(null)
  const flight = useRef<Flight | null>(null)
  const currentPath = useRef(pathname)
  const entry = useRef<ReturnType<typeof currentEntry> | null>(null)
  const positions = useRef(new Map<string, number>())

  const finish = useCallback((run: Flight) => {
    if (flight.current !== run) return
    flight.current = null
    window.clearTimeout(run.timeout)
    run.animation?.cancel()
    delete document.documentElement.dataset.routeMotion
    document.documentElement.style.removeProperty("--route-origin")
    document.dispatchEvent(new Event("portfolio:route-reveal"))
  }, [])

  const play = useCallback((run: Flight, phase: "cover" | "reveal") => {
    const layer = curtain.current!
    const root = document.documentElement
    const style = getComputedStyle(root)
    const side = run.reverse ? -1 : 1
    const transforms = phase === "cover" ? [`translateY(${side * 100}%)`, "translateY(0)"] : ["translateY(0)", `translateY(${side * -100}%)`]
    run.animation?.cancel()
    preserveScrollGutter()
    root.dataset.routeMotion = phase
    const animation = layer.animate(transforms.map(transform => ({ transform })), {
      duration: milliseconds(style, `--motion-route-${phase}`),
      easing: style.getPropertyValue("--motion-editorial-ease").trim(),
      fill: "forwards",
    })
    run.animation = animation
    return animation.finished
  }, [])

  const navigate = useCallback((href: string, reverse = false) => {
    if (flight.current) return
    const to = new URL(href, location.href).pathname
    if (to === currentPath.current) return
    if (entry.current) positions.current.set(entry.current.key, window.scrollY)
    const root = document.documentElement
    if (!curtain.current?.animate || matchMedia(reducedMotion).matches || root.hasAttribute("data-theme-transitioning")) {
      router.push(href, { scroll: false })
      return
    }

    // Prefetch only after the protected link has passed the access gate.
    router.prefetch(href)
    syncInstantScroll()
    root.style.setProperty("--route-origin", `${window.scrollY + window.innerHeight / 2}px`)
    const run: Flight = { to, reverse, history: false }
    flight.current = run
    play(run, "cover").then(() => {
      if (flight.current !== run) return
      run.timeout = window.setTimeout(() => finish(run), 5000)
      router.push(href, { scroll: false })
    }, () => finish(run))
  }, [finish, play, router])

  useLayoutEffect(() => {
    const previous = currentPath.current
    currentPath.current = pathname
    entry.current = currentEntry()
    const run = flight.current
    const isHistory = run?.history === true
    const position = isHistory ? positions.current.get(entry.current.key) : undefined
    scrollToPosition(position)
    if (previous !== pathname && !document.querySelector('[role="dialog"]')) {
      document.getElementById("main")?.focus({ preventScroll: true })
    }
    if (!run || run.to !== pathname) {
      if (run) finish(run)
      return
    }

    window.clearTimeout(run.timeout)
    if (!document.documentElement.hasAttribute("data-route-motion")) {
      finish(run)
      return
    }
    // Let the router settle before uncovering the positioned destination.
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => {
        if (flight.current !== run) return
        scrollToPosition(position)
        if (!document.querySelector('[role="dialog"]')) document.getElementById("main")?.focus({ preventScroll: true })
        play(run, "reveal").then(() => finish(run), () => finish(run))
        document.dispatchEvent(new Event("portfolio:route-reveal"))
      })
    })
    return () => cancelAnimationFrame(frame)
  }, [pathname, finish, play])

  useLayoutEffect(() => {
    const preference = matchMedia(reducedMotion)
    const save = () => {
      if (entry.current && !flight.current) positions.current.set(entry.current.key, window.scrollY)
    }
    const onHash = () => { entry.current = currentEntry(); save() }
    const onPop = () => {
      const destination = currentEntry()
      const from = entry.current
      if (from && !flight.current) positions.current.set(from.key, window.scrollY)
      if (flight.current) finish(flight.current)
      if (location.pathname === currentPath.current) {
        entry.current = destination
        scrollToPosition(positions.current.get(destination.key))
        return
      }
      const reverse = destination.index === undefined || from?.index === undefined || destination.index < from.index
      const run: Flight = { reverse, to: location.pathname, history: true }
      flight.current = run
      const root = document.documentElement
      if (!preference.matches && curtain.current?.animate && !root.hasAttribute("data-theme-transitioning")) {
        // popstate cannot defer the router commit; cover synchronously before its first paint.
        preserveScrollGutter()
        root.dataset.routeMotion = "history"
        run.timeout = window.setTimeout(() => finish(run), 5000)
      }
    }
    const onPreference = () => {
      const run = flight.current
      if (!preference.matches || !run) return
      if (run.animation && !run.history && !run.timeout) run.animation.finish()
      else if (!run.history || document.documentElement.dataset.routeMotion === "reveal") finish(run)
      delete document.documentElement.dataset.routeMotion
      document.dispatchEvent(new Event("portfolio:route-reveal"))
    }
    window.addEventListener("popstate", onPop, true)
    window.addEventListener("hashchange", onHash)
    window.addEventListener("scroll", save, { passive: true })
    preference.addEventListener("change", onPreference)
    return () => {
      window.removeEventListener("popstate", onPop, true)
      window.removeEventListener("hashchange", onHash)
      window.removeEventListener("scroll", save)
      preference.removeEventListener("change", onPreference)
      if (flight.current) finish(flight.current)
    }
  }, [finish])

  return (
    <NavigateContext.Provider value={navigate}>
      {children}
      <div ref={curtain} className="route-curtain" aria-hidden="true" />
    </NavigateContext.Provider>
  )
}

export function useRouteMotion() {
  return useContext(NavigateContext)
}

export function RouteLink({ href, reverse, ...props }: Omit<ComponentProps<typeof Link>, "href" | "onNavigate"> & { href: string; reverse?: boolean }) {
  const navigate = useRouteMotion()
  return <Link {...props} href={href} scroll={false} onNavigate={(event) => {
    event.preventDefault()
    navigate(href, reverse)
  }} />
}
