"use client"

import { useEffect, useRef } from "react"
import { milliseconds } from "@/lib/motion"

export function GridBackground() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const pointerQuery = window.matchMedia("(pointer: fine)")
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    const tokens = getComputedStyle(document.documentElement)
    const readNumber = (name: string, fallback: number) =>
      Number.parseFloat(tokens.getPropertyValue(name)) || fallback
    const gridSize = readNumber("--grid-size", 28)
    const idleDelay = milliseconds(tokens, "--grid-idle-delay")
    const writeScroll = () => {
      const devicePixelRatio = window.devicePixelRatio || 1
      const scrollY = Math.round(window.scrollY * devicePixelRatio) / devicePixelRatio
      const remainder = ((scrollY % gridSize) + gridSize) % gridSize
      element.style.setProperty("--grid-scroll", `${remainder}px`)
    }

    writeScroll()
    window.addEventListener("scroll", writeScroll, { passive: true })
    window.addEventListener("resize", writeScroll)

    const radiusMax = readNumber("--grid-reveal-radius", 240)
    const followLerp = readNumber("--grid-follow-lerp", 0.12)
    const revealLerp = readNumber("--grid-reveal-lerp", 0.1)

    let x = 0
    let y = 0
    let targetX = 0
    let targetY = 0
    let radius = 0
    let targetRadius = 0
    let hasPointer = false
    let frame = 0
    let lastFrameTime = 0
    let idleTimer: number | undefined
    let rippleTimer: number | undefined
    let rippleFrame = 0
    let rippleStarted = 0
    const rippleDuration = 900
    const rippleRadius = radiusMax * 2.8

    const animateRipple = (time: number) => {
      const progress = Math.min((time - rippleStarted) / rippleDuration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      element.style.setProperty("--ripple-radius", `${Math.max(1, eased * rippleRadius)}px`)
      element.style.setProperty("--ripple-opacity", `${Math.sin(progress * Math.PI) * 0.7}`)
      if (progress < 1) rippleFrame = window.requestAnimationFrame(animateRipple)
      else {
        rippleFrame = 0
        element.removeAttribute("data-rippling")
      }
    }

    const startRipple = (event: MouseEvent) => {
      const { clientX, clientY } = event
      element.style.setProperty("--ripple-x", `${clientX}px`)
      element.style.setProperty("--ripple-y", `${clientY}px`)
      element.style.setProperty("--ripple-radius", "1px")
      element.setAttribute("data-rippling", "true")
      if (rippleFrame) window.cancelAnimationFrame(rippleFrame)
      if (rippleTimer !== undefined) window.clearTimeout(rippleTimer)
      rippleStarted = performance.now()
      rippleFrame = window.requestAnimationFrame(animateRipple)
      rippleTimer = window.setTimeout(() => {
        element.removeAttribute("data-rippling")
        rippleTimer = undefined
      }, rippleDuration + 50)
    }

    const writePosition = () => {
      element.style.setProperty("--grid-x", `${x}px`)
      element.style.setProperty("--grid-y", `${y}px`)
      element.style.setProperty("--grid-r", `${radius}px`)
      element.style.setProperty("--grid-dot-r", `${radius * 0.72}px`)
    }

    const cancelFrame = () => {
      if (frame) window.cancelAnimationFrame(frame)
      frame = 0
      lastFrameTime = 0
    }

    const clearIdleTimer = () => {
      if (idleTimer !== undefined) window.clearTimeout(idleTimer)
      idleTimer = undefined
    }

    const clearIdle = () => {
      clearIdleTimer()
      if (element.hasAttribute("data-idle")) element.removeAttribute("data-idle")
    }

    const markActivity = () => {
      if (element.hasAttribute("data-idle")) element.removeAttribute("data-idle")
      clearIdleTimer()
      idleTimer = window.setTimeout(() => {
        idleTimer = undefined
        element.setAttribute("data-idle", "true")
      }, idleDelay)
    }

    const needsFrame = () =>
      Math.abs(targetX - x) > 0.1 ||
      Math.abs(targetY - y) > 0.1 ||
      Math.abs(targetRadius - radius) > 0.1

    const animate = (time: number) => {
      frame = 0
      if (document.hidden) {
        lastFrameTime = 0
        return
      }

      const elapsed = lastFrameTime === 0 ? 1000 / 60 : time - lastFrameTime
      lastFrameTime = time
      const frameRatio = elapsed / (1000 / 60)
      const follow = 1 - Math.pow(1 - followLerp, frameRatio)
      const reveal = 1 - Math.pow(1 - revealLerp, frameRatio)

      x += (targetX - x) * follow
      y += (targetY - y) * follow
      radius += (targetRadius - radius) * reveal

      if (!needsFrame()) {
        x = targetX
        y = targetY
        radius = targetRadius
        writePosition()
        lastFrameTime = 0
        return
      }

      writePosition()
      frame = window.requestAnimationFrame(animate)
    }

    const requestFrame = () => {
      if (!frame && !document.hidden && !reducedMotionQuery.matches && needsFrame()) {
        frame = window.requestAnimationFrame(animate)
      }
    }

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return
      markActivity()

      targetX = event.clientX
      targetY = event.clientY
      targetRadius = radiusMax

      if (!hasPointer) {
        x = targetX
        y = targetY
        hasPointer = true
        writePosition()
      }

      if (reducedMotionQuery.matches) {
        x = targetX
        y = targetY
        radius = targetRadius
        cancelFrame()
        writePosition()
      } else {
        requestFrame()
      }
    }

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType === "touch") return
      markActivity()
    }

    const onPointerLeave = () => {
      clearIdle()
      hasPointer = false
      targetX = x
      targetY = y
      targetRadius = 0

      if (reducedMotionQuery.matches) {
        radius = 0
        cancelFrame()
        writePosition()
      } else {
        requestFrame()
      }
    }

    const attachPointerListeners = () => {
      window.addEventListener("pointermove", onPointerMove, { passive: true })
      window.addEventListener("pointerdown", onPointerDown, { passive: true })
      window.addEventListener("click", startRipple, { passive: true })
      document.addEventListener("pointerleave", onPointerLeave)
      window.addEventListener("blur", onPointerLeave)
      reducedMotionQuery.addEventListener("change", onMotionPreferenceChange)
      document.addEventListener("visibilitychange", onVisibilityChange)
    }

    const detachPointerListeners = () => {
      clearIdle()
      window.removeEventListener("pointermove", onPointerMove)
      window.removeEventListener("pointerdown", onPointerDown)
      window.removeEventListener("click", startRipple)
      if (rippleFrame) window.cancelAnimationFrame(rippleFrame)
      if (rippleTimer !== undefined) window.clearTimeout(rippleTimer)
      rippleFrame = 0
      rippleTimer = undefined
      document.removeEventListener("pointerleave", onPointerLeave)
      window.removeEventListener("blur", onPointerLeave)
      reducedMotionQuery.removeEventListener("change", onMotionPreferenceChange)
      document.removeEventListener("visibilitychange", onVisibilityChange)
      cancelFrame()
      hasPointer = false
      targetRadius = 0
      radius = 0
      element.style.removeProperty("--grid-x")
      element.style.removeProperty("--grid-y")
      element.style.setProperty("--grid-r", "0px")
      element.style.setProperty("--grid-dot-r", "0px")
    }

    const onPointerCapabilityChange = () => {
      if (pointerQuery.matches) attachPointerListeners()
      else detachPointerListeners()
    }

    const onMotionPreferenceChange = () => {
      if (reducedMotionQuery.matches) {
        cancelFrame()
        if (hasPointer) {
          x = targetX
          y = targetY
        }
        radius = targetRadius
        writePosition()
      } else {
        requestFrame()
      }
    }

    const onVisibilityChange = () => {
      if (document.hidden) {
        clearIdle()
        cancelFrame()
      } else {
        requestFrame()
      }
    }

    if (pointerQuery.matches) attachPointerListeners()
    pointerQuery.addEventListener("change", onPointerCapabilityChange)

    return () => {
      clearIdle()
      pointerQuery.removeEventListener("change", onPointerCapabilityChange)
      detachPointerListeners()
      window.removeEventListener("scroll", writeScroll)
      window.removeEventListener("resize", writeScroll)
    }
  }, [])

  return (
    <div ref={ref} className="grid-background" aria-hidden="true" data-grid-background="">
      <div className="grid-background-layer grid-background-dots">
        <div className="grid-background-pattern grid-background-dots-pattern" />
      </div>
      <div className="grid-background-layer grid-background-dots-active">
        <div className="grid-background-pattern grid-background-dots-active-pattern" />
      </div>
      <div className="grid-background-layer grid-background-lines">
        <div className="grid-background-pattern grid-background-lines-pattern" />
      </div>
    </div>
  )
}
