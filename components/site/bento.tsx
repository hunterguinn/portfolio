import { Quotes } from "@phosphor-icons/react/dist/ssr/Quotes"
import type { Icon } from "@phosphor-icons/react"
import type { BentoItem, BentoQuote } from "@/lib/content/types"
import { cardIcons } from "@/components/case-study/content-primitives"

function BentoCard({ icon: CardIconView, tall = false, children }: { icon: Icon; tall?: boolean; children: React.ReactNode }) {
  return (
    <li
      data-reveal=""
      className={`card-static group flex min-h-64 flex-col justify-between gap-10 rounded-lg border p-5 md:p-6 lg:min-h-80 ${
        tall ? "sm:col-span-2 lg:col-span-1 lg:row-span-2" : ""
      }`}
    >
      <span className="card-icon inline-flex size-8 items-center justify-center self-start rounded-md bg-surface text-muted transition-colors duration-200 group-hover:text-foreground">
        <CardIconView weight="regular" className="size-4" aria-hidden="true" />
      </span>
      {children}
    </li>
  )
}

function QuoteContent({ quote, tall }: { quote: BentoQuote; tall: boolean }) {
  return (
    <figure className="flex flex-col gap-6">
      <blockquote>
        <p className={`${tall ? "text-heading" : "text-body"} font-normal text-muted text-pretty transition-colors duration-200`}>
          {`“${quote.quote}”`}
        </p>
      </blockquote>
      {quote.name ? (
        <figcaption className="flex flex-col">
          <span className="text-body font-normal">{quote.name}</span>
          {quote.role ? <span className="text-caption text-muted">{quote.role}</span> : null}
        </figcaption>
      ) : null}
    </figure>
  )
}

type BentoEntry = { kind: "quote"; quote: BentoQuote } | { kind: "item"; item: BentoItem }

/**
 * Five-card bento: two cards left, one tall feature in the centre, two cards right. The feature is
 * placed second in source order so it lands in the middle column; mobile stacks in reading order.
 */
export function Bento({ feature, entries }: { feature: BentoQuote; entries: BentoEntry[] }) {
  const cards = [entries[0], { kind: "quote", quote: feature, tall: true } as const, ...entries.slice(1)].filter(Boolean)

  return (
    <ul className="bento grid grid-flow-row-dense gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((card, index) => {
        const tall = "tall" in card
        if (card.kind === "quote") {
          return (
            <BentoCard key={index} icon={Quotes} tall={tall}>
              <QuoteContent quote={card.quote} tall={tall} />
            </BentoCard>
          )
        }
        return (
          <BentoCard key={index} icon={cardIcons[card.item.icon]}>
            <div className="flex flex-col gap-3">
              <h3 className="text-heading">{card.item.title}</h3>
              <p className="bento-body text-body text-muted text-pretty transition-colors duration-200">{card.item.body}</p>
            </div>
          </BentoCard>
        )
      })}
    </ul>
  )
}
