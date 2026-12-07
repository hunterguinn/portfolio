export function SectionEyebrow({ children, motionId }: { children: React.ReactNode; motionId?: string }) {
  return (
    <p data-motion={motionId ? "motion-fade" : undefined} data-motion-id={motionId} className="text-eyebrow section-eyebrow pt-16 lg:pt-24">
      <span className="section-eyebrow-dot" aria-hidden="true" />
      {children}
    </p>
  )
}
