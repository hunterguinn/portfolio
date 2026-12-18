export function Avatar({ name }: { name: string }) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")

  return (
    <span
      aria-hidden="true"
      className="avatar-initials inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-surface text-eyebrow text-secondary"
    >
      {initials}
    </span>
  )
}
