import type { CSSProperties, ReactNode } from "react"

export function stagger(index: number): CSSProperties {
  return { "--motion-index": index } as CSSProperties
}

export function MotionHeading({ as: Heading, id, motionId, intro, className, children }: {
  as: "h1" | "h2" | "h3"
  id?: string
  motionId: string
  intro?: boolean
  className?: string
  children: ReactNode
}) {
  return (
    <Heading id={id} data-motion="motion-mask-rise" data-motion-id={motionId} data-motion-trigger={intro ? "intro" : undefined} className={className}>
      <span data-motion-source>{children}</span>
      <span data-motion-overlay aria-hidden="true" inert />
    </Heading>
  )
}

export function MotionLabel({ text, motionId, intro }: { text: string; motionId: string; intro?: boolean }) {
  return (
    <span data-motion="motion-typewriter" data-motion-id={motionId} data-motion-trigger={intro ? "intro" : undefined} style={{ "--motion-characters": text.length } as CSSProperties}>
      {text}
    </span>
  )
}

type Highlight = { phrase: string; motionId: string; part?: boolean }

function renderHighlight({ text, phrase, motionId, part, render, wordSequence }: Highlight & { text: string; render: (text: string) => ReactNode; wordSequence?: boolean }) {
  const index = text.indexOf(phrase)
  if (index === -1) return render(text)

  const lead = text.slice(0, index)
  const phraseEndWord = (lead + phrase).match(/\S+/g)?.length ?? 0
  const style = wordSequence ? { "--motion-highlight-offset": `calc(${phraseEndWord} * var(--motion-word-stagger) + var(--motion-micro))` } as CSSProperties : undefined
  return (
    <>
      {render(lead)}
      <span
        data-motion-id={motionId}
        data-motion={part ? undefined : "motion-word-highlight"}
        data-motion-part={part ? "motion-word-highlight" : undefined}
        style={style}
      >{render(phrase)}</span>
      {render(text.slice(index + phrase.length))}
    </>
  )
}

export function MotionHighlight(props: Highlight & { text: string }) {
  return renderHighlight({ ...props, render: (text) => text })
}

export function MotionWords({ text, highlight }: { text: string; highlight?: Highlight }) {
  let word = 0
  function render(value: string) {
    return value.split(/(\s+)/).map((token) => {
      if (!token || /^\s+$/.test(token)) return token
      const index = word++
      return <span key={index} data-motion-part="motion-word" style={stagger(index)}>{token}</span>
    })
  }
  return highlight ? renderHighlight({ ...highlight, text, part: true, render, wordSequence: true }) : render(text)
}
