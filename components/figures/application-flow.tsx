import { stagger } from "@/components/site/motion-content"

type Group = { label: string; title: string; items: string[] }

function Chip({ children }: { children: React.ReactNode }) {
  return <li className="text-caption rounded-full border px-3 py-1">{children}</li>
}

function Stage({ label, title, index, children }: { label: string; title: string; index: number; children: React.ReactNode }) {
  return (
    <div data-motion="motion-slide-up" data-motion-id="project.figure.application-step" style={stagger(index)} className="card-surface flex flex-col gap-4 rounded-lg p-5 lg:p-6">
      <div className="flex flex-col gap-title-desc lg:gap-1.5">
        <p className="text-eyebrow text-muted">{label}</p>
        <h3 className="text-body font-medium">{title}</h3>
      </div>
      {children}
    </div>
  )
}

function Connector() {
  return <div aria-hidden="true" className="h-6 w-px self-center bg-border" />
}

export function ApplicationFlow({
  once,
  selection,
  paths,
  review,
}: {
  once: Group
  selection: { label: string; title: string; products: { name: string; count: number }[] }
  paths: { label: string; items: string[]; appliesTo: string[] }[]
  review: Group
}) {
  return (
    <div className="flex flex-col">
      <Stage label={once.label} title={once.title} index={0}>
        <ul className="flex flex-wrap gap-2">
          {once.items.map((item) => (
            <Chip key={item}>{item}</Chip>
          ))}
        </ul>
      </Stage>
      <Connector />
      <Stage label={selection.label} title={selection.title} index={1}>
        <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {selection.products.map((product) => (
            <li key={product.name} className="flex items-center justify-between gap-3 rounded-md bg-background px-3 py-2 text-caption">
              {product.name}
              <span className="text-caption text-muted tabular-nums">{product.count}</span>
            </li>
          ))}
        </ul>
      </Stage>
      <Connector />
      <div data-motion="motion-slide-up" data-motion-id="project.figure.application-step" style={stagger(2)} className="grid gap-4 lg:grid-cols-3">
        {paths.map((path) => (
          <div key={path.label} className="flex flex-col gap-4 card-surface rounded-lg p-5 lg:p-6">
            <div className="flex flex-col gap-title-desc lg:gap-1.5">
              <p className="text-eyebrow text-muted">Product path</p>
              <h3 className="text-body font-medium">{path.label}</h3>
            </div>
            <ul className="flex flex-wrap gap-2">
              {path.items.map((item) => (
                <Chip key={item}>{item}</Chip>
              ))}
            </ul>
            <p className="flex flex-1 items-end text-caption text-muted">Applies to: {path.appliesTo.join(", ")}</p>
          </div>
        ))}
      </div>
      <Connector />
      <Stage label={review.label} title={review.title} index={3}>
        <ul className="flex flex-wrap gap-2">
          {review.items.map((item) => (
            <Chip key={item}>{item}</Chip>
          ))}
        </ul>
      </Stage>
    </div>
  )
}
