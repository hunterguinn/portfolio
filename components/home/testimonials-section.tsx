import Image from "next/image"
import { Quotes } from "@phosphor-icons/react/dist/ssr/Quotes"
import { SectionHeader, SectionShell } from "@/components/site/section-shell"
import elsyAvatar from "@/assets/projects/testimonials/elsy-avatar.webp"
import hunterAvatar from "@/assets/projects/testimonials/hunter-avatar.webp"
import natashaAvatar from "@/assets/projects/testimonials/natasha-avatar.webp"
import nateAvatar from "@/assets/projects/testimonials/nate-avatar.webp"
import type { Homepage } from "@/lib/content/types"

const testimonialAvatars = {
  elsy: elsyAvatar,
  nate: nateAvatar,
  natasha: natashaAvatar,
  hunter: hunterAvatar,
}

export function TestimonialsSection({ testimonials }: { testimonials: Homepage["testimonials"] }) {
  return (
    <SectionShell id="testimonials">
      <SectionHeader id="testimonials" scope="home.testimonials" label={testimonials.label} title={testimonials.title} />
      <ul className="grid gap-2 md:grid-cols-2">
        {testimonials.items.map((item, index) => {
          return (
            <li key={`${item.name}-${index}`} data-motion="motion-reveal" data-motion-id="home.testimonials.card">
              <div className="card-static group flex h-full w-full flex-col justify-between gap-8 rounded-lg border p-5 text-secondary md:p-6">
                <div className="flex flex-col gap-4">
                <span className="project-card-icon inline-flex size-10 items-center justify-center self-start rounded-icon text-yellow lg:size-9">
                  <Quotes weight="regular" className="size-4" aria-hidden="true" />
                </span>
                <blockquote>
                  <p className="text-body font-normal transition-colors duration-(--motion-feedback) group-hover:text-foreground">“{item.quote}”</p>
                </blockquote>
                </div>
                <div className="flex items-center gap-3">
                  {item.avatar ? (
                    <Image
                      src={testimonialAvatars[item.avatar]}
                      alt=""
                      aria-hidden="true"
                      width={36}
                      height={36}
                      sizes="36px"
                      className="size-9 shrink-0 rounded-full object-cover grayscale"
                    />
                  ) : null}
                  <div className="flex flex-col gap-0">
                    <span className="text-body text-foreground">{item.name}</span>
                    <span className="text-caption font-sans normal-case">{item.role}</span>
                  </div>
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </SectionShell>
  )
}
