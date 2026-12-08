import { CountUp } from "./count-up"
import type { Metric } from "@/lib/content/types"

export function MetricValue({ metric, animate = false }: { metric: Metric; animate?: boolean }) {
  if (metric.value === null) {
    return (
      <span className="metric-value text-heading text-muted/50">
        <span aria-hidden="true">—</span>
        <span className="sr-only">Metric pending</span>
      </span>
    )
  }
  if (metric.counter) {
    const { prefix = "", suffix = "", decimals = 0, to } = metric.counter
    const value = `${prefix}${to.toFixed(decimals)}${suffix}`
    return <span className="metric-value text-heading tabular-nums">{animate ? <CountUp value={value} /> : value}</span>
  }
  return <span className="metric-value text-heading tabular-nums">{animate ? <CountUp value={metric.value} /> : metric.value}</span>
}

/** The project-preview metrics, shared without changing their existing treatment. */
export function ProjectMetrics({ metrics, spaciousBottom = false }: { metrics: Metric[]; spaciousBottom?: boolean }) {
  return (
    <dl className="grid gap-3 sm:grid-cols-2">
      {metrics.map((metric) => (
        <div
          key={metric.label}
          data-motion="motion-reveal"
          data-motion-id="home.article.metric"
          className={`card-static flex flex-col-reverse gap-1 rounded-md border p-4 lg:px-6 lg:pt-5 ${spaciousBottom ? "lg:pb-6" : "lg:pb-5"}`}
        >
          <dt className="text-caption text-muted">{metric.label}</dt>
          <dd>
            <MetricValue metric={metric} />
          </dd>
        </div>
      ))}
    </dl>
  )
}
