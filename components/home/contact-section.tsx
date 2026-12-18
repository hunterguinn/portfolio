import { DirectionalCaret } from "@/components/site/directional-caret"
import { getContact, getProfile } from "@/lib/content/reader"
import { SectionShell, SectionTitle } from "@/components/site/section-shell"
import { SectionEyebrow } from "@/components/site/section-eyebrow"

export async function ContactSection() {
  const [contact, { email }] = await Promise.all([getContact(), getProfile()])
  return (
    <SectionShell id="contact">
      <SectionEyebrow motionId="global.contact.eyebrow">{contact.label}</SectionEyebrow>
      <SectionTitle id="contact" motionId="global.contact.heading">
        <a
          href={`mailto:${email}`}
          data-caret-trigger
          className="inline-flex items-center gap-3"
        >
          {contact.title}
          <DirectionalCaret direction="up-right" className="size-6" />
        </a>
      </SectionTitle>
      <div className="grid items-start gap-8 md:grid-cols-2 md:gap-6">
        <div data-motion="motion-body" data-motion-id="global.contact.copy" className="flex flex-col gap-4">
          <p className="text-body text-secondary">{contact.intro}</p>
          <p className="text-caption text-secondary">{contact.copyright}</p>
        </div>
        <ul className="grid grid-cols-2 gap-4">
          {contact.links.map((link) => (
            <li key={link.label} data-motion="motion-reveal" data-motion-id="global.contact.link" className="flex">
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                data-caret-trigger
                className="card-hover group flex w-full flex-col justify-between gap-4 rounded-lg border p-5 pb-4 text-left md:gap-6 md:pb-5"
              >
                <span className="flex items-center justify-between gap-4">
                  <span className="text-body">{link.label}</span>
                  <DirectionalCaret direction="up-right" className="size-4 text-foreground" />
                </span>
                <span className="font-sans text-caption text-secondary transition-colors group-hover:text-foreground">
                  {link.handle}
                  <span className="sr-only">(opens in a new tab)</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </SectionShell>
  )
}
