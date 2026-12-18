import { CountUp } from "./count-up"

export function MetricValue({ value, animate }: { value?: string; animate?: boolean }) {
  if (value === undefined) {
    return (
      <span className="metric-value text-heading text-secondary/50">
        <span aria-hidden="true">—</span>
        <span className="sr-only">Metric pending</span>
      </span>
    )
  }
  return (
    <span className="metric-value text-heading tabular-nums">
      {animate ? <CountUp value={value} /> : value}
    </span>
  )
}
