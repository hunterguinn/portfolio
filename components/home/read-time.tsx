import { Clock } from "@phosphor-icons/react/dist/ssr/Clock"

export function ReadTime({ minutes, className = "" }: { minutes: number; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1 whitespace-nowrap ${className}`}>
      <Clock weight="regular" className="size-3.5" aria-hidden="true" />
      {minutes} min read
    </span>
  )
}
