import type { Metric } from "@/lib/content/types"
import { CountUp, parseMetric } from "@/components/site/count-up"
import { stagger } from "@/components/site/motion-content"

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
    if (animate) {
      return <CountUp to={to} prefix={prefix} suffix={suffix} decimals={decimals} className="metric-value text-heading tabular-nums" />
    }
    return <span className="metric-value text-heading tabular-nums">{`${prefix}${to.toFixed(decimals)}${suffix}`}</span>
  }
  const parsed = animate ? parseMetric(metric.value) : null
  if (parsed) return <CountUp {...parsed} className="metric-value text-heading tabular-nums" />
  return <span className="metric-value text-heading tabular-nums">{metric.value}</span>
}

/** The project-preview metrics, shared without changing their existing treatment. */
export function ProjectMetrics({ metrics, spaciousBottom = false }: { metrics: Metric[]; spaciousBottom?: boolean }) {
  return (
    <dl className="grid gap-3 sm:grid-cols-2">
      {metrics.map((metric, index) => (
        <div
          key={metric.label}
          data-motion="motion-slide-scale"
          data-motion-id="home.article.metric"
          style={stagger(index)}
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
