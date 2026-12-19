import type { StaticImageData } from "next/image"
import type { Homepage } from "@/lib/content/types"
import { articlePath, type ArticleSlug } from "@/lib/content/articles"
import { SectionHeader, SectionShell } from "@/components/site/section-shell"
import { PreviewCard } from "@/components/site/project-preview"
import figmaAi from "@/assets/figma-ai.png"
import figmaTraining from "@/assets/figma-training.png"
import aiBuilds from "@/assets/AI-builds.png"

const covers = {
  "figma-ai": figmaAi,
  "upskilling-designers": figmaTraining,
  "article-four": aiBuilds,
} satisfies Record<ArticleSlug, StaticImageData>

export type ArticleCard = {
  slug: ArticleSlug
  title: string
  description: string
  coverAlt: string
  metrics: { value: string; label: string }[]
}

/** Homepage articles, laid out exactly like the Selected Works project previews. */
export function AiSection({ label, title, intro, cards }: Homepage["articles"] & { cards: ArticleCard[] }) {
  return (
    <SectionShell id="ai">
      <div className="flex flex-col gap-4">
        <SectionHeader id="ai" scope="home.articles" label={label} title={title} />
        <p data-motion="motion-body" data-motion-id="home.articles.intro" className="text-body text-secondary">{intro}</p>
      </div>
      <div className="flex flex-col gap-10 md:gap-30">
        {cards.map((card) => (
          <article key={card.slug} aria-labelledby={`article-${card.slug}-title`} className="min-w-0">
            <PreviewCard
              href={articlePath(card.slug)}
              title={card.title}
              description={card.description}
              cover={covers[card.slug]}
              coverAlt={card.coverAlt}
              metrics={card.metrics}
              action="Read article"
              titleId={`article-${card.slug}-title`}
              motionScope="home.articles"
            />
          </article>
        ))}
      </div>
    </SectionShell>
  )
}
