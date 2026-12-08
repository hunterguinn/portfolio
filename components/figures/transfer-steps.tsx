"use client"

import { useId, useState } from "react"
import { Link as LinkIcon } from "@phosphor-icons/react/dist/csr/Link"
import { Question } from "@phosphor-icons/react/dist/csr/Question"
import { CheckCircle } from "@phosphor-icons/react/dist/csr/CheckCircle"
import { WarningCircle } from "@phosphor-icons/react/dist/csr/WarningCircle"
import { XCircle } from "@phosphor-icons/react/dist/csr/XCircle"
import { User } from "@phosphor-icons/react/dist/csr/User"

type Source = "api" | "you" | "conditional"

type Step = {
  step: string
  title: string
  requirement: "Required" | "Conditional"
  items: { label: string; source: Source }[]
}

type Scenario = "success" | "partial" | "failure"
type Resolved = "api" | "you" | "requested"

const scenarios: { id: Scenario; label: string; Icon: typeof LinkIcon }[] = [
  { id: "success", label: "API Success", Icon: CheckCircle },
  { id: "partial", label: "Partial Data", Icon: WarningCircle },
  { id: "failure", label: "API Failure", Icon: XCircle },
]

function resolve(item: Step["items"][number], scenario: Scenario): Resolved {
  const { source } = item
  if (scenario === "success" && item.label === "Full or partial transfer") return "api"
  if (source === "you") return "you"
  if (source === "conditional") return scenario === "success" ? "api" : "requested"
  return scenario === "failure" ? "you" : "api"
}

const badge: Record<Resolved, { text: string; className: string; Icon?: typeof LinkIcon }> = {
  api: { text: "API", className: "bg-green/10 text-green", Icon: LinkIcon },
  you: { text: "Req", className: "bg-red/10 text-red", Icon: Question },
  requested: { text: "Cond", className: "bg-muted/10 text-muted", Icon: User },
}

export function TransferSteps({ steps }: { steps: Step[] }) {
  const [scenario, setScenario] = useState<Scenario>("success")
  const groupId = useId()
  const availableSteps = Array.isArray(steps) ? steps : []

  const selectedIndex = scenarios.findIndex((option) => option.id === scenario)

  return (
    <div className="flex flex-col gap-6">
      <div
        role="radiogroup"
        aria-labelledby={`${groupId}-label`}
        className="relative isolate grid min-h-10 w-full grid-cols-3 rounded-full border bg-surface p-1 sm:w-fit"
        onKeyDown={(event) => {
          const directions: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }
          let index: number
          if (event.key === "Home") index = 0
          else if (event.key === "End") index = scenarios.length - 1
          else if (event.key in directions) index = (selectedIndex + directions[event.key] + scenarios.length) % scenarios.length
          else return
          event.preventDefault()
          setScenario(scenarios[index].id)
          event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="radio"]')[index]?.focus()
        }}
      >
        <span id={`${groupId}-label`} className="sr-only">API scenario</span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-1 left-1 rounded-full bg-foreground transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
          style={{ width: "calc((100% - var(--spacing) * 2) / 3)", transform: `translateX(${selectedIndex * 100}%)` }}
        />
        {scenarios.map((option) => {
          const selected = option.id === scenario
          return (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={selected}
              tabIndex={selected ? 0 : -1}
              onClick={() => setScenario(option.id)}
              className={`relative z-10 inline-flex items-center justify-center gap-2 rounded-full px-1 py-1 text-caption transition-colors duration-300 sm:px-4 motion-reduce:transition-none ${
                selected ? "text-background" : "text-muted hover:text-foreground"
              }`}
            >
              <option.Icon weight="regular" className="size-4 shrink-0" aria-hidden="true" />
              {option.label}
            </button>
          )
        })}
      </div>

      <ol className="image-card pill-hover grid divide-y overflow-hidden rounded-lg border lg:grid-cols-3 lg:divide-x lg:divide-y-0">
        {availableSteps.map((step) => {
          const resolved = step.items.map((item) => resolve(item, scenario))
          const inactive = scenario === "success" && step.requirement === "Conditional"

          return (
            <li
              key={step.step}
              data-motion="motion-card"
              data-motion-size="large"
              data-motion-id="project.figure.transfer-step"
              className={`min-w-0 flex flex-col gap-3 lg:gap-4 p-5 md:p-6 ${
                inactive ? "opacity-60" : "opacity-100"
              }`}
            >
              <span className="text-eyebrow text-muted tabular-nums">{`Step ${step.step}`}</span>
              <h3 className="text-body font-medium">{step.title}</h3>
              <ul className="flex flex-col divide-y">
                {step.items.map((item, index) => {
                  const state = badge[resolved[index]]
                  return (
                    <li key={item.label} className="flex min-w-0 flex-col items-start gap-0.5 py-3 text-caption text-foreground">
                      <span className={`min-w-0 flex-1 lg:flex-none ${resolved[index] === "api" ? "opacity-40" : ""}`}>
                        {item.label}
                      </span>
                      <span
                        className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-eyebrow transition-colors duration-300 ${state.className}`}
                      >
                        {state.text}
                        {state.Icon ? <state.Icon size={14} weight="regular" aria-hidden="true" /> : null}
                      </span>
                    </li>
                  )
                })}
              </ul>
            </li>
          )
        })}
      </ol>
      <p data-motion="motion-body" data-motion-caption data-motion-id="project.figure.transfer-caption" className="text-caption text-muted">
        <span className="text-foreground">API Success:</span> Required account and asset data is returned.
        {" | "}<span className="text-foreground">Partial Data:</span> Missing account details are requested from the client.
        {" | "}<span className="text-foreground">API Failure:</span> Clients enter unavailable information manually.
      </p>

    </div>
  )
}
