import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr/ArrowUpRight"
import { getContact, getProfile } from "@/lib/cms"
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
          className="group inline-flex items-center gap-3 transition-colors hover:text-muted"
        >
          {contact.title}
          <span className="arrow-nudge-diagonal inline-flex">
            <ArrowUpRight weight="regular" className="size-6 shrink-0" aria-hidden="true" />
          </span>
        </a>
      </SectionTitle>
      <div className="grid items-start gap-8 md:grid-cols-2 md:gap-6">
        <div data-motion="motion-body" data-motion-id="global.contact.copy" className="flex flex-col gap-4">
          <p className="text-body text-muted">{contact.intro}</p>
          <p className="text-caption text-muted">{contact.copyright}</p>
        </div>
        <ul className="grid grid-cols-2 gap-3">
          {contact.links.map((link) => (
            <li key={link.label} data-motion="motion-reveal" data-motion-id="global.contact.link" className="flex">
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="card-hover group flex w-full flex-col justify-between gap-6 rounded-lg border p-5 text-left"
              >
                <span className="flex items-center justify-between gap-4">
                  <span className="text-body">{link.label}</span>
                  <ArrowUpRight weight="regular" className="arrow-nudge-diagonal size-4 shrink-0 text-foreground" aria-hidden="true" />
                </span>
                <span className="font-sans text-mono text-muted transition-colors group-hover:text-foreground">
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
