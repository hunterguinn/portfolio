import Image from "next/image"
import { CaretRight } from "@phosphor-icons/react/dist/ssr/CaretRight"
import type { ArticleSection } from "@/lib/content/types"
import { MotionHeading } from "@/components/site/motion-content"
import { BrowserWindow } from "@/components/site/browser-window"
import { Cards } from "@/components/case-study/content-primitives"
import { PrototypeEmbed } from "./prototype-embed"
import { publicMedia } from "@/lib/media/public-media"
import { Callout, Prose, headingStack, stack } from "@/components/case-study/block-renderer"

const imageSizes = "(min-width: 956px) 860px, 90vw"

function ArticleList({ items }: { items: string[] }) {
  return (
    <ul data-motion="motion-body" data-motion-id="project.content.prose" className="flex list-disc flex-col gap-2 pl-5 text-body text-secondary">
      {items.map((item) => (
        <li key={item}>
          {item.split(/\*\*([^*]+)\*\*/).map((part, index) => index % 2 ? <strong key={index} className="font-normal text-foreground">{part}</strong> : part)}
        </li>
      ))}
    </ul>
  )
}

// A process shown as a sequence of steps; the carets are decoration, the list order carries the sequence.
function ArticleFlow({ steps }: { steps: string[] }) {
  return (
    <ol data-motion="motion-body" data-motion-id="project.content.prose" className="flex flex-wrap items-center gap-x-1.5 gap-y-2">
      {steps.map((step, stepIndex) => (
        <li key={`${stepIndex}-${step}`} className="flex items-center gap-1.5">
          <span className="tag-pill rounded-full border px-3 py-1 text-caption text-foreground">{step}</span>
          {stepIndex < steps.length - 1 ? <CaretRight weight="regular" className="size-3.5 shrink-0 text-secondary" aria-hidden="true" /> : null}
        </li>
      ))}
    </ol>
  )
}

function ArticleComparisonTable({ rows }: { rows: NonNullable<ArticleSection["comparisonTable"]> }) {
  return (
    <div data-motion="motion-reveal" data-motion-id="project.content.card" className="w-full overflow-x-auto rounded-md border border-border">
      <table className="w-full min-w-[34rem] table-fixed text-left text-caption">
        <thead>
          <tr className="border-b border-border">
            <th scope="col" className="w-[32%] px-4 py-3 font-normal text-foreground">Task</th>
            <th scope="col" className="w-[68%] px-4 py-3 font-normal text-foreground">Recommended tool</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.task} className="border-b border-border last:border-0">
              <th scope="row" className="px-4 py-4 align-top font-normal text-foreground">{row.task}</th>
              <td className="px-4 py-4 align-top text-secondary">
                <strong className="font-normal text-foreground">{row.recommendedTool}</strong> — {row.detail}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** One article section, laid out like a case-study subsection: heading and lead, then its blocks. */
export function ArticleSubsection({ id, section, withBrowserFrame }: { id?: string; section: ArticleSection; withBrowserFrame: boolean }) {
  const heading = section.heading ? (
    <MotionHeading as="h2" motionId="project.content.heading" className="text-heading">{section.heading}</MotionHeading>
  ) : null
  const lead = section.body ? <Prose text={section.body} lead /> : null

  return (
    <div id={id} data-motion-group="project.content.lead" className={stack}>
      {heading || lead ? <div className={headingStack}>{heading}{lead}</div> : null}
      {section.items ? <ArticleList items={section.items} /> : null}
      {section.flow?.length ? <ArticleFlow steps={section.flow} /> : null}
      {section.cards?.length ? <Cards cards={section.cards} /> : null}
      {section.comparisonTable?.length ? <ArticleComparisonTable rows={section.comparisonTable} /> : null}
      {section.imagePlaceholder ? (
        <div role="img" aria-label={section.imagePlaceholder} data-motion="motion-reveal" data-motion-id="project.content.card" className="flex aspect-[16/9] w-full items-center justify-center rounded-md border border-border bg-surface px-4 text-center text-caption text-secondary">
          {section.imagePlaceholder}
        </div>
      ) : null}
      {section.prototype ? <PrototypeEmbed {...section.prototype} isPublic={publicMedia.has(section.prototype.src)} /> : null}
      {section.conclusion ? <Prose text={section.conclusion} /> : null}
      {section.callout ? <Callout>{section.callout}</Callout> : null}
      {section.image ? (
        withBrowserFrame ? (
          <BrowserWindow>
            <Image {...section.image} sizes={imageSizes} className="block h-auto w-full" />
          </BrowserWindow>
        ) : (
          <Image {...section.image} sizes={imageSizes} className="block h-auto w-full rounded-sm border bg-surface" />
        )
      ) : null}
    </div>
  )
}
