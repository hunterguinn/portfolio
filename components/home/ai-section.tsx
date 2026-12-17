import Link from "next/link"
import { Sparkle } from "@phosphor-icons/react/dist/ssr/Sparkle"
import { GraduationCap } from "@phosphor-icons/react/dist/ssr/GraduationCap"
import { CursorClick } from "@phosphor-icons/react/dist/ssr/CursorClick"
import { FileText } from "@phosphor-icons/react/dist/ssr/FileText"
import { DirectionalCaret } from "@/components/site/directional-caret"
import type { Homepage } from "@/lib/content/types"
import { articlePath, type ArticleIcon, type ArticleSlug } from "@/lib/content/articles"
import { SectionShell, SectionTitle } from "@/components/site/section-shell"
import { SectionEyebrow } from "@/components/site/section-eyebrow"
import { ReadTime } from "./read-time"

export type ArticleCard = { slug: ArticleSlug; icon: ArticleIcon; title: string; readMinutes: number }

const articleIcons = {
  sparkle: Sparkle,
  "graduation-cap": GraduationCap,
  "cursor-click": CursorClick,
  "file-text": FileText,
} satisfies Record<ArticleIcon, typeof Sparkle>

function ArticleCardView({ card }: { card: ArticleCard }) {
  const Icon = articleIcons[card.icon]

  return (
    <li data-motion="motion-reveal" data-motion-id="home.articles.card" className="flex">
      <Link
        href={articlePath(card.slug)}
        data-caret-trigger
        className="card-hover group flex min-w-0 w-full flex-col justify-between gap-8 rounded-lg border p-5 text-left md:p-6"
      >
        <span className="card-icon inline-flex size-10 items-center lg:size-9 justify-center self-start rounded-icon text-blue">
          <Icon weight="regular" className="size-4" aria-hidden="true" />
        </span>
        <span className="flex w-full flex-col gap-2">
          <span className="text-body font-medium">{card.title}</span>
          <span className="flex w-full items-center justify-between gap-3 text-caption text-secondary transition-colors duration-(--motion-feedback) group-hover:text-foreground group-focus-visible:text-foreground">
            <ReadTime minutes={card.readMinutes} />
            <span className="inline-flex items-center gap-1 whitespace-nowrap">
              <span className="sr-only">Read more</span>
              <DirectionalCaret direction="right" className="size-3.5" />
            </span>
          </span>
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
