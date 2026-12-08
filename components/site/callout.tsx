export function Callout({ text, attribution, motionScope = "project.callout" }: { text: string; attribution?: string; motionScope?: string }) {
  return (
    <blockquote data-motion-group={motionScope} data-motion="motion-line-draw" data-motion-line="vertical" data-motion-id={`${motionScope}.border`} className="text-heading border-l-2 border-foreground py-1 pl-5">
      <p data-motion="motion-body" data-motion-id={`${motionScope}.copy`}>{text}</p>
      {attribution ? <footer data-motion="motion-body" data-motion-id={`${motionScope}.attribution`} className="mt-4 text-caption text-muted">{attribution}</footer> : null}
    </blockquote>
  )
}
