import type { CaseStudy } from "@/lib/content/study-schema"

function Chip({ children }: { children: React.ReactNode }) {
  return <li className="text-caption rounded-full border bg-surface px-3 py-1">{children}</li>
}

function Stage({ label, title, children }: { label: string; title: string; children: React.ReactNode }) {
  return (
    <div data-motion="motion-reveal" data-motion-id="project.figure.application-step" className="card-surface flex flex-col gap-4 rounded-lg p-5 lg:p-6">
      <div className="flex flex-col gap-title-desc lg:gap-1.5">
        <p className="text-eyebrow text-secondary">{label}</p>
        <h3 className="text-body font-normal">{title}</h3>
      </div>
      {children}
    </div>
  )
}

function Connector() {
  return <div aria-hidden="true" className="h-6 w-px self-center bg-border" />
}

export function ApplicationFlow({ once, selection, paths, review }: NonNullable<CaseStudy["application"]>) {
  return (
    <div className="flex flex-col">
      <Stage label={once.label} title={once.title}>
        <ul className="flex flex-wrap gap-2">
          {once.items.map((item) => (
            <Chip key={item}>{item}</Chip>
          ))}
        </ul>
      </Stage>
      <Connector />
      <Stage label={selection.label} title={selection.title}>
        <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {selection.products.map((product) => (
            <li key={product.name} className="flex items-center justify-between gap-3 rounded-md border bg-surface px-3 py-2 text-caption">
              {product.name}
              <span className="text-caption text-secondary tabular-nums">{product.count}</span>
            </li>
          ))}
        </ul>
      </Stage>
      <Connector />
      <div className="grid gap-4 lg:grid-cols-3">
        {paths.map((path) => (
          <div key={path.label} data-motion="motion-reveal" data-motion-id="project.figure.application-step" className="flex flex-col gap-4 card-surface rounded-lg p-5 lg:p-6">
            <div className="flex flex-col gap-title-desc lg:gap-1.5">
              <p className="text-eyebrow text-secondary">Product path</p>
              <h3 className="text-body font-normal">{path.label}</h3>
            </div>
            <ul className="flex flex-wrap gap-2">
              {path.items.map((item) => (
                <Chip key={item}>{item}</Chip>
              ))}
            </ul>
            <p className="flex flex-1 items-end text-caption text-secondary">Applies to: {path.appliesTo.join(", ")}</p>
          </div>
        ))}
      </div>
      <Connector />
      <Stage label={review.label} title={review.title}>
        <ul className="flex flex-wrap gap-2">
          {review.items.map((item) => (
            <Chip key={item}>{item}</Chip>
          ))}
        </ul>
      </Stage>
    </div>
  )
}
