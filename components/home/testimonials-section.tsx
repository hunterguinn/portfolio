import Image from "next/image"
import { AnimatedHighlight } from "@/components/site/animated-highlight"
import { SectionHeader, SectionShell } from "@/components/site/section-shell"
import elsyAvatar from "@/assets/homepage/testimonials/elsy-avatar.webp"
import hunterAvatar from "@/assets/homepage/testimonials/hunter-avatar.webp"
import natashaAvatar from "@/assets/homepage/testimonials/natasha-avatar.webp"
import nateAvatar from "@/assets/homepage/testimonials/nate-avatar.webp"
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
          const highlight = item.highlight ?? ""
          const position = highlight ? item.quote.indexOf(highlight) : -1
          return (
            <li key={`${item.name}-${index}`} data-motion="motion-reveal" data-motion-id="home.testimonials.card">
              <div className="card-static flex h-full w-full flex-col justify-between gap-10 rounded-lg border p-5 text-secondary md:p-6">
                <blockquote>
                  <p className="text-body font-medium transition-colors duration-(--motion-feedback)">
                    “
                    {position >= 0 ? (
                      <>
                        {item.quote.slice(0, position)}
                        <AnimatedHighlight>{highlight}</AnimatedHighlight>
                        {item.quote.slice(position + highlight.length)}
                      </>
                    ) : item.quote}
                    ”
                  </p>
                </blockquote>
                <div className="flex items-center gap-3">
                  {item.avatar ? (
                    <Image
                      src={testimonialAvatars[item.avatar]}
                      alt=""
                      aria-hidden="true"
                      width={36}
                      height={36}
                      sizes="36px"
                      className="size-9 shrink-0 rounded-icon object-cover grayscale"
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
