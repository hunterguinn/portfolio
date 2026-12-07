import type { CSSProperties } from "react"

export function stagger(index: number): CSSProperties {
  return { "--motion-index": index } as CSSProperties
}

export function MotionHighlight({ text, phrase, motionId, part = false }: { text: string; phrase: string; motionId: string; part?: boolean }) {
  const index = text.indexOf(phrase)
  if (index === -1) return text

  return (
    <>
      {text.slice(0, index)}
      <span
        data-motion-id={motionId}
        data-motion={part ? undefined : "motion-word-highlight"}
        data-motion-part={part ? "motion-word-highlight" : undefined}
      >{phrase}</span>
      {text.slice(index + phrase.length)}
    </>
  )
}
