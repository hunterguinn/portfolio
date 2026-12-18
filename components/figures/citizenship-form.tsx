import { useId } from "react"
import { DirectionalCaret } from "@/components/site/directional-caret"
import type { CaseStudy } from "@/lib/content/study-schema"

const field =
  "w-full rounded-md border bg-surface px-3 py-3 text-body read-only:text-foreground disabled:cursor-not-allowed disabled:text-secondary"

/** Read-only recreation of the citizenship step, shown as a figure. */
export function CitizenshipForm({ copy }: { copy: NonNullable<CaseStudy["citizenship"]> }) {
  const id = useId()

  return (
    <form
      action="#"
      aria-label="Citizenship step example"
      className="flex flex-col gap-6 card-surface rounded-lg p-5 md:p-8 lg:p-6"
    >
      <div className="flex flex-col gap-title-desc">
        <h3 className="text-heading">{copy.heading}</h3>
        <p className="text-caption text-secondary">{copy.required}</p>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor={`${id}-country`} className="text-caption font-normal">
          {copy.countryLabel}
        </label>
        <input id={`${id}-country`} readOnly value={copy.countryValue} aria-describedby={`${id}-country-hint`} className={field} />
        <p id={`${id}-country-hint`} className="text-caption text-secondary">
          {copy.countryHint}
        </p>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor={`${id}-status`} className="text-caption font-normal">
          {copy.statusLabel}
        </label>
        <input id={`${id}-status`} disabled value={copy.statusValue} className={field} />
        <details className="text-caption text-secondary">
          <summary data-caret-trigger className="disclosure-summary flex w-fit cursor-pointer items-center gap-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground">
            <DirectionalCaret direction="down" className="size-3" disclosure />
            <span className="underline underline-offset-4">{copy.statusHelpLabel}</span>
          </summary>
          <p className="pt-2">{copy.statusHelp}</p>
        </details>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor={`${id}-ssn`} className="text-caption font-normal">
          {copy.ssnLabel}
        </label>
        <input id={`${id}-ssn`} readOnly placeholder={copy.ssnPlaceholder} className={field} />
      </div>
    </form>
  )
}
