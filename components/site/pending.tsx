export function Pending({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-dashed bg-surface px-2 py-1 text-eyebrow text-muted">
      {children}
    </span>
  )
}
