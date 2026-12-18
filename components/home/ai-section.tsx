import Link from "next/link"
import { DirectionalCaret } from "@/components/site/directional-caret"
import type { Homepage } from "@/lib/content/types"
import { articlePath, type ArticleSlug } from "@/lib/content/articles"
import { SectionShell, SectionTitle } from "@/components/site/section-shell"
import { SectionEyebrow } from "@/components/site/section-eyebrow"
import { ReadTime } from "./read-time"

export type ArticleCard = { slug: ArticleSlug; title: string; preview: string; readMinutes: number }

function ArticleCardView({ card }: { card: ArticleCard }) {
  return (
    <li data-motion="motion-reveal" data-motion-id="home.articles.card" className="flex">
      <Link
        href={articlePath(card.slug)}
        data-caret-trigger
        className="card-hover group flex min-w-0 w-full flex-col gap-4 overflow-hidden rounded-lg border pt-5 pl-5 text-left md:pt-6 md:pl-6"
      >
        <span className="flex w-full flex-col gap-2 pr-5 md:pr-6">
          <span className="text-body font-medium">{card.title}</span>
          <span className="flex w-full items-center justify-between gap-3 text-caption text-secondary transition-colors duration-(--motion-feedback) group-hover:text-foreground group-focus-visible:text-foreground">
            <ReadTime minutes={card.readMinutes} className="text-caption" />
            <span className="inline-flex items-center gap-1 whitespace-nowrap">
              <span className="sr-only">Read more</span>
              <DirectionalCaret direction="right" className="size-3.5" />
            </span>
          </span>
        </span>
        {/* An inset well in the page colour that runs into the card's bottom-right corner. */}
        <span className="article-card-well flex-1 rounded-tl-lg rounded-br-lg bg-background p-4 md:p-5">
          <span className="line-clamp-2 text-caption text-muted">{card.preview}</span>
        </span>
      </Link>
    </li>
  )
}

export function AiSection({ label, title, intro, cards }: Homepage["articles"] & { cards: ArticleCard[] }) {
  return (
    <SectionShell id="ai">
      <SectionEyebrow motionId="home.articles.eyebrow">{label}</SectionEyebrow>
      <div className="flex flex-col gap-4">
        <SectionTitle id="ai" motionId="home.articles.heading">{title}</SectionTitle>
        <p data-motion="motion-body" data-motion-id="home.articles.intro" className="text-body text-muted">{intro}</p>
      </div>
      <ul className="grid gap-2 md:grid-cols-2">
        {cards.map((card) => <ArticleCardView key={card.slug} card={card} />)}
      </ul>
    </SectionShell>
  )
}
