import { MotionWords } from "@/components/site/motion-content"

export function Callout({ text, attribution, motionScope = "project.callout", highlight }: { text: string; attribution?: string; motionScope?: string; highlight?: string }) {
  return (
    <blockquote data-motion="motion-line-draw" data-motion-line="vertical" data-motion-id={`${motionScope}.border`} className="text-heading border-l-2 border-foreground py-1 pl-5">
      <p data-motion-part={highlight ? "motion-stagger" : "motion-fade"} data-motion-id={`${motionScope}.copy`}>
        {highlight ? <MotionWords text={text} highlight={{ phrase: highlight, motionId: "project.outcome.highlight" }} /> : text}
      </p>
      {attribution ? <footer data-motion-part="motion-fade" data-motion-id={`${motionScope}.attribution`} className="mt-4 text-caption text-muted">{attribution}</footer> : null}
    </blockquote>
  )
}
