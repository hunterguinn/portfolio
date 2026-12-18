import Link from "next/link"
import { DirectionalCaret } from "@/components/site/directional-caret"
import type { Homepage } from "@/lib/content/types"
import { articlePath, type ArticleSlug } from "@/lib/content/articles"
import { SectionShell, SectionTitle } from "@/components/site/section-shell"
import { SectionEyebrow } from "@/components/site/section-eyebrow"
import { ReadTime } from "./read-time"
import { FigmaLogo } from "@phosphor-icons/react/dist/ssr/FigmaLogo"
import { GraduationCap } from "@phosphor-icons/react/dist/ssr/GraduationCap"
import { Lightbulb } from "@phosphor-icons/react/dist/ssr/Lightbulb"
import { CompassTool } from "@phosphor-icons/react/dist/ssr/CompassTool"

const articleIcons = {
  "figma-ai": FigmaLogo,
  "upskilling-designers": GraduationCap,
  "influencing-product-decisions": Lightbulb,
  "article-four": CompassTool,
} satisfies Record<ArticleSlug, typeof FigmaLogo>

export type ArticleCard = { slug: ArticleSlug; title: string; preview: string; readMinutes: number }

function ArticleCardView({ card }: { card: ArticleCard }) {
  const Icon = articleIcons[card.slug]
  return (
    <li data-motion="motion-reveal" data-motion-id="home.articles.card" className="flex">
      <Link
        href={articlePath(card.slug)}
        data-caret-trigger
        className="card-hover group flex min-w-0 w-full flex-col gap-4 rounded-lg border p-5 text-left md:p-6"
      >
        <span className="project-card-icon inline-flex size-10 items-center justify-center self-start rounded-icon text-blue lg:size-9">
          <Icon weight="regular" className="size-4" aria-hidden="true" />
        </span>
        <span className="flex w-full flex-col gap-2">
          <span className="text-body font-normal">{card.title}</span>
          <span className="line-clamp-2 text-caption text-secondary">{card.preview}</span>
        </span>
        {/* mt-auto keeps read time and caret on the bottom edge when a neighbouring card is taller. */}
        <span className="mt-auto flex w-full items-center justify-between gap-3 text-caption text-secondary transition-colors duration-(--motion-feedback) group-hover:text-foreground group-focus-visible:text-foreground">
          <ReadTime minutes={card.readMinutes} className="text-caption" />
          <span className="inline-flex items-center gap-1 whitespace-nowrap">
            <span className="sr-only">Read more</span>
            <DirectionalCaret direction="right" className="size-3.5" />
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
        <p data-motion="motion-body" data-motion-id="home.articles.intro" className="text-body text-secondary">{intro}</p>
      </div>
      <ul className="grid gap-2 md:grid-cols-2">
        {cards.map((card) => <ArticleCardView key={card.slug} card={card} />)}
      </ul>
    </SectionShell>
  )
}
