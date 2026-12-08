import Image from "next/image"
import { FilmStrip } from "@phosphor-icons/react/dist/ssr/FilmStrip"
import { Image as ImageIcon } from "@phosphor-icons/react/dist/ssr/Image"
import type { FigureData, FigureMeta, MediaSlot as MediaSlotData } from "@/lib/content/types"
import { OrderScreen } from "@/components/figures/order-screen"
import { MotionHeading } from "@/components/site/motion-content"

export type FigureKind = "image" | "video" | "visual" | "prototype" | "media"

/** Frame shared by image, video, and coded figures, with a figcaption below. */
export function FigureFrame({
  meta,
  kind = "visual",
  showCaptionText = false,
  separateItems = false,
  motionScope = "project.figure",
  children,
}: {
  meta: FigureMeta
  kind?: FigureKind
  showCaptionText?: boolean
  separateItems?: boolean
  motionScope?: string
  children: React.ReactNode
}) {
  const captionText = meta.caption ?? meta.title
  const showCaption = showCaptionText && captionText

  const animatePanel = !separateItems && kind === "visual"

  return (
    <figure data-motion-group={motionScope} className="flex flex-col gap-4">
      {animatePanel ? <div data-motion="motion-card" data-motion-size="large" data-motion-id={`${motionScope}.interactive`}>{children}</div> : children}
      {showCaption ? (
        <figcaption data-motion="motion-body" data-motion-caption data-motion-id={`${motionScope}.caption`} className="flex flex-wrap items-center justify-end gap-2">
          {showCaptionText && captionText ? <p className="w-full text-caption text-muted">{captionText}</p> : null}
        </figcaption>
      ) : null}
    </figure>
  )
}

export function MediaSlot({ slot, motionScope = "project.figure" }: { slot: MediaSlotData; motionScope?: string }) {
  const style = { aspectRatio: slot.aspect }

  if (slot.src && slot.kind === "image") {
    const contain = slot.fit === "contain"
    return (
      <div
        data-motion="motion-media-curtain"
        data-motion-id={`${motionScope}.curtain`}
        className="image-card pill-hover relative overflow-hidden rounded-lg border"
        style={style}
      >
        <Image
          src={slot.src}
          alt={slot.alt}
          fill
          sizes="(min-width: 1024px) 60vw, 100vw"
          // The image optimizer fetches without the visitor's session cookie, so protected media loads directly.
          unoptimized={slot.src.startsWith("/media/")}
          data-motion-part="media-inner"
          data-motion-id={`${motionScope}.image`}
          className={contain ? "object-contain p-5 md:p-8" : "object-cover object-top"}
        />
      </div>
    )
  }

  if (slot.src && slot.kind === "video") {
    return (
      <video
        src={slot.src}
        poster={slot.poster}
        controls
        playsInline
        preload="metadata"
        aria-label={slot.alt}
        data-motion="motion-card"
        data-motion-size="large"
        data-motion-id={`${motionScope}.interactive`}
        className="w-full rounded-lg bg-surface object-cover"
        style={style}
      />
    )
  }

  if (slot.fallback === "order-screen") {
    return <div data-motion="motion-card" data-motion-size="large" data-motion-id={`${motionScope}.interactive`}><OrderScreen aspect={slot.aspect} /></div>
  }

  const Icon = slot.kind === "video" ? FilmStrip : ImageIcon
  return (
    <div
      role="img"
      data-motion="motion-card"
      data-motion-size="large"
      data-motion-id={`${motionScope}.fallback`}
      aria-label={`Placeholder for ${slot.kind}: ${slot.placeholder}`}
      className="image-card pill-hover flex flex-col items-center justify-center gap-3 rounded-lg p-4 text-center lg:p-6"
      style={{ aspectRatio: "16 / 9" }}
    >
      <Icon weight="regular" className="size-5 text-muted" aria-hidden="true" />
      <span className="text-caption text-muted">{slot.placeholder}</span>
      <span className="text-eyebrow text-muted">
        {slot.kind === "video" ? "Video pending" : "Asset pending"}
      </span>
    </div>
  )
}

export function Figure({ figure, motionScope = "project.figure" }: { figure: FigureData; motionScope?: string }) {
  const grid = figure.layout ? (
    <div className="image-card pill-hover grid grid-cols-1 items-start gap-3 rounded-lg border p-8 lg:grid-cols-6 lg:gap-6">
      {figure.slots.map((slot, index) => {
        const [width, height] = slot.aspect.split("/").map(Number)
        const span = (figure.layout === "three-over-two" && index >= 3) || figure.layout === "two-column" ? "lg:col-span-3" : "lg:col-span-2"
        return (
          <div key={slot.placeholder} className={`min-w-0 ${span}`}>
            <div data-motion={slot.src ? "motion-media-curtain" : undefined} data-motion-id={slot.src ? `${motionScope}.comparison` : undefined} data-motion-direction="inline" className="overflow-hidden">
            {slot.src ? (
              // Native srcSet preserves session cookies while selecting pre-compressed sizes.
              <img
                src={slot.src}
                srcSet={slot.srcSet}
                alt={slot.alt}
                width={width}
                height={height}
                sizes={`(min-width: 1024px) ${(figure.layout === "three-over-two" && index >= 3) || figure.layout === "two-column" ? 405 : 262}px, (min-width: 1000px) 834px, calc(90vw - 66px)`}
                loading="lazy"
                decoding="async"
                data-motion-part="media-inner"
                data-motion-id={`${motionScope}.image`}
                className="h-auto w-full"
              />
            ) : <MediaSlot slot={slot} motionScope={motionScope} />}
            </div>
          </div>
        )
      })}
    </div>
  ) : (
    <div className="flex flex-col gap-4">
      {figure.slots.map((slot) => (
        <div key={slot.placeholder} className="flex w-full flex-col gap-3">
          <MediaSlot slot={slot} motionScope={motionScope} />
        </div>
      ))}
    </div>
  )

  return (
    <FigureFrame meta={figure} separateItems motionScope={motionScope} showCaptionText={figure.showCaptionText}>
      {figure.title ? <MotionHeading as="h3" motionId={`${motionScope}.title`} className="text-body font-medium">{figure.title}</MotionHeading> : null}
      {grid}
    </FigureFrame>
  )
}
