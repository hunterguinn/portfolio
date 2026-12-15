import { DirectionalCaret } from "@/components/site/directional-caret"
import type { ArticleSection } from "@/lib/content/types"

export function DesignLanguageMap({ pairs, label, title }: { pairs: NonNullable<ArticleSection["languageMap"]>; label?: string; title?: string }) {
  return (
    <figure data-motion-group="home.article.language-map" className="card-surface flex flex-col gap-4 rounded-lg p-4 md:p-5">
      <figcaption className="flex flex-col gap-1 border-b pb-4">
        <p className="text-eyebrow text-muted">{label}</p>
        <p className="text-body font-medium text-balance">{title}</p>
      </figcaption>
      <div className="flex flex-col gap-3">
        {pairs.map((pair) => (
          <div
            key={pair.concept}
            data-motion="motion-reveal"
            data-motion-id="home.article.language-map-row"
            className="grid gap-x-3 gap-y-2 rounded-md border border-border bg-surface p-3 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] sm:items-center"
          >
            <div className="min-w-0">
              <p className="text-eyebrow text-muted">Figma</p>
              <p className="text-caption font-medium text-foreground">{pair.concept}</p>
            </div>
            <span className="flex justify-center text-muted" aria-hidden="true">
              <DirectionalCaret direction="right" className="size-4 rotate-90 sm:rotate-0" animated={false} />
            </span>
            <div className="min-w-0">
              <p className="text-eyebrow text-muted">Developer language</p>
              <p className="text-caption font-medium text-foreground">{pair.translation}</p>
            </div>
            <p className="text-caption text-muted sm:col-span-3">{pair.explanation}</p>
          </div>
        ))}
      </div>
    </figure>
  )
}
