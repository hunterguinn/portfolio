import Image from "next/image"
import { FilmStrip } from "@phosphor-icons/react/dist/ssr/FilmStrip"
import { Image as ImageIcon } from "@phosphor-icons/react/dist/ssr/Image"
import type { FigureData, MediaSlot as MediaSlotData } from "@/lib/content/study-schema"
import { OrderScreen } from "@/components/figures/order-screen"
import { MotionHeading } from "@/components/site/motion-content"

export function FigureFrame({ separateItems, children }: { separateItems?: boolean; children: React.ReactNode }) {
  return (
    <figure data-motion-group="project.figure" className="flex flex-col gap-4">
      {separateItems ? children : (
        <div data-motion="motion-reveal" data-motion-id="project.figure.interactive">{children}</div>
      )}
    </figure>
  )
}

export function MediaSlot({ slot }: { slot: MediaSlotData }) {
  const style = { aspectRatio: slot.aspect }

  if (slot.src && slot.kind === "image") {
    return (
      <div
        data-motion="motion-reveal"
        data-motion-id="project.figure.media"
        className="image-card pill-hover relative overflow-hidden rounded-lg border"
        style={style}
      >
        <Image
          src={slot.src}
          alt={slot.alt}
          fill
          sizes="(min-width: 1024px) 60vw, 100vw"
          // The image optimizer fetches without the visitor's session cookie, so protected media loads directly.
          unoptimized
          className="object-cover object-top"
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
        data-motion="motion-reveal"
        data-motion-id="project.figure.interactive"
        className="w-full rounded-lg bg-surface object-cover"
        style={style}
      />
    )
  }

  if (slot.fallback === "order-screen") {
    return <div data-motion="motion-reveal" data-motion-id="project.figure.interactive"><OrderScreen aspect={slot.aspect} /></div>
  }

  const Icon = slot.kind === "video" ? FilmStrip : ImageIcon
  return (
    <div
      role="img"
      data-motion="motion-reveal"
      data-motion-id="project.figure.fallback"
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

function GalleryImage({ slot, wide }: { slot: MediaSlotData; wide: boolean }) {
  const { src, widths, aspect, alt } = slot
  if (!src || slot.kind !== "image") return <MediaSlot slot={slot} />

  // Native srcSet keeps the session cookie on each protected variant.
  const [width, height] = aspect.split("/").map(Number)
  const srcSet = widths?.map(w => `${encodeURI(src.replace(/-\d+\.webp$/, `-${w}.webp`))} ${w}w`).join(", ")
  return (
    <img
      src={src}
      srcSet={srcSet}
      alt={alt}
      width={width}
      height={height}
      sizes={`(min-width: 1024px) ${wide ? 405 : 262}px, (min-width: 1000px) 834px, calc(90vw - 66px)`}
      loading="lazy"
      decoding="async"
      className="h-auto w-full"
    />
  )
}

export function Figure({ figure }: { figure: FigureData }) {
  const wide = figure.layout === "two-column"
  return (
    <FigureFrame separateItems>
      {figure.title && <MotionHeading as="h3" motionId="project.figure.title" className="text-body font-medium">{figure.title}</MotionHeading>}
      {figure.layout ? (
        <div className="image-card pill-hover grid grid-cols-1 items-start gap-3 rounded-lg border p-8 lg:grid-cols-6 lg:gap-6">
          {figure.slots.map(slot => (
            <div
              key={slot.placeholder}
              data-motion={slot.src ? "motion-reveal" : undefined}
              data-motion-id={slot.src ? "project.figure.comparison" : undefined}
              className={`min-w-0 overflow-hidden ${wide ? "lg:col-span-3" : "lg:col-span-2"}`}
            >
              <GalleryImage slot={slot} wide={wide} />
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {figure.slots.map(slot => <MediaSlot key={slot.placeholder} slot={slot} />)}
        </div>
      )}
    </FigureFrame>
  )
}
