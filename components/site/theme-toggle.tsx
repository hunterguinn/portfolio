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

  const options = [
    { value: "light", label: "Light mode", Icon: Sun },
    { value: "dark", label: "Dark mode", Icon: Moon },
  ]
  const selectedIndex = isDark ? 1 : 0
  return (
    <div role="radiogroup" aria-label="Color theme" className="relative isolate inline-flex shrink-0 rounded-icon border bg-surface p-1"
      onKeyDown={(event) => {
        let index: number
        if (event.key === "Home") index = 0
        else if (event.key === "End") index = 1
        else if (["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"].includes(event.key)) index = 1 - selectedIndex
        else return
        event.preventDefault()
        setTheme(options[index].value)
        event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="radio"]')[index]?.focus()
      }}
    >
      <span aria-hidden="true" className="pointer-events-none absolute inset-y-1 left-1 rounded-icon bg-foreground transition-transform duration-300 motion-reduce:transition-none" style={{ width: "calc((100% - 8px) / 2)", transform: `translateX(${selectedIndex * 100}%)` }} />
      {options.map((option, index) => (
        <button key={option.value} type="button" role="radio" aria-label={option.label} aria-checked={index === selectedIndex} tabIndex={index === selectedIndex ? 0 : -1}
          onClick={() => setTheme(option.value)} data-cursor={option.label}
          className={`relative z-10 inline-flex size-8 items-center justify-center rounded-icon transition-colors ${index === selectedIndex ? "text-background" : "text-muted hover:text-foreground"}`}
        >
          <option.Icon weight="regular" className="size-4" aria-hidden="true" />
        </button>
      ))}
    </div>
  )
}
