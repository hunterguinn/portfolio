import type { ArticleSection } from "@/lib/content/types"

type WorkflowCard = NonNullable<ArticleSection["cards"]>[number]

function FileHygienePreview() {
  const rows = ["Frame names", "Detached styles", "Usage docs"]

  return (
    <div className="flex min-h-32 flex-col gap-3 rounded-md border border-border bg-background p-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-eyebrow text-muted">Layers panel</span>
        <span className="size-2 rounded-full bg-blue" />
      </div>
      <div className="flex flex-col gap-1.5">
        {rows.map((row, index) => (
          <div key={row} className="flex items-center gap-2 rounded-sm border border-border bg-surface px-2 py-1.5">
            <span className={`size-1.5 shrink-0 rounded-full ${index === 0 ? "bg-blue" : "bg-muted"}`} />
            <span className="text-eyebrow text-muted">{row}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function DesignExplorationPreview() {
  return (
    <div className="flex min-h-32 items-center justify-center rounded-md border border-border bg-background p-3">
      <div className="grid w-full grid-cols-3 items-end gap-2">
        <div className="flex h-20 flex-col gap-2 rounded-sm border border-border bg-surface p-2">
          <span className="h-1.5 w-1/2 rounded-full bg-muted" />
          <span className="h-1.5 w-full rounded-full bg-border" />
          <span className="mt-auto h-5 rounded-sm border border-border bg-background" />
        </div>
        <div className="flex h-24 flex-col gap-2 rounded-sm border border-border bg-surface p-2">
          <span className="h-1.5 w-2/3 rounded-full bg-muted" />
          <div className="flex gap-1">
            <span className="h-8 flex-1 rounded-sm border border-border bg-background" />
            <span className="h-8 flex-1 rounded-sm border border-border bg-background" />
          </div>
          <span className="h-1.5 w-1/2 rounded-full bg-border" />
        </div>
        <div className="flex h-28 flex-col gap-2 rounded-sm border border-blue/40 bg-surface p-2">
          <span className="h-1.5 w-1/2 rounded-full bg-muted" />
          <span className="h-6 rounded-sm border border-border bg-background" />
          <div className="flex gap-1">
            <span className="h-4 flex-1 rounded-sm border border-border bg-background" />
            <span className="h-4 flex-1 rounded-sm border border-border bg-background" />
          </div>
        </div>
      </div>
    </div>
  )
}

function HandoffPreview() {
  const states = ["Default", "Error", "Empty", "Copy"]

  return (
    <div className="flex min-h-32 flex-col gap-3 rounded-md border border-border bg-background p-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-eyebrow text-muted">Screen states</span>
        <span className="rounded-full border border-border px-2 py-0.5 text-eyebrow text-muted">4 variants</span>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {states.map((state, index) => (
          <div key={state} className="flex items-center gap-2 rounded-sm border border-border bg-surface px-2 py-1.5">
            <span className={`size-1.5 shrink-0 rounded-full ${index === 1 ? "bg-blue" : "bg-muted"}`} />
            <span className="text-eyebrow text-muted">{state}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

const previews = [FileHygienePreview, DesignExplorationPreview, HandoffPreview]

export function FigmaAiWorkflowVisual({ cards }: { cards: WorkflowCard[] }) {
  return (
    <ul aria-hidden="true" className="grid gap-3 md:grid-cols-3">
      {cards.map((card, index) => {
        const Preview = previews[index]
        if (!Preview) return null

        return (
          <li key={`${card.title}-${index}`} className="card-surface flex min-w-0 flex-col gap-4 rounded-lg p-4 md:p-5">
            <Preview />
            <div className="flex flex-col gap-2">
              <h4 className="text-body font-medium text-foreground">{card.title}</h4>
              <p className="text-caption text-muted">{card.body}</p>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
