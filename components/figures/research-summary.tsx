import type { CaseStudy } from "@/lib/content/study-schema"

export function ResearchSummary({ questions, findings }: NonNullable<CaseStudy["research"]>) {
  return (
    <div data-motion-group="project.figure.research" className="grid gap-3 lg:grid-cols-3">
      <section data-motion="motion-reveal" data-motion-id="project.figure.research-card" className="card-surface flex flex-col gap-5 rounded-lg p-5 md:p-6" aria-labelledby="research-questions">
        <h3 id="research-questions" className="text-body font-normal">
          {questions.title}
        </h3>
        <ul className="flex flex-col gap-3 text-caption text-secondary">
          {questions.items.map((item) => (
            <li key={item} className="flex gap-3">
              <span aria-hidden="true" className="text-foreground">
                ?
              </span>
              {item}
            </li>
          ))}
        </ul>
      </section>
      <section data-motion="motion-reveal" data-motion-id="project.figure.research-card" className="card-surface flex flex-col gap-5 rounded-lg p-5 md:p-6" aria-labelledby="research-findings">
        <h3 id="research-findings" className="text-body font-normal">
          {findings.title}
        </h3>
        <ul className="text-caption flex flex-col gap-4">
          {findings.items.map((item) => (
            <li key={item.text} className="flex flex-col items-start gap-2">
              <span
                className={`rounded-full border bg-surface px-2 py-1 text-eyebrow ${
                  item.status === "Confirmed" ? "text-green" : "border-dashed text-orange"
                }`}
              >
                {item.status}
              </span>
              <span className="text-secondary">{item.text}</span>
            </li>
          ))}
        </ul>
      </section>
      <section data-motion="motion-reveal" data-motion-id="project.figure.research-card" className="card-surface flex flex-col gap-5 rounded-lg p-5 md:p-6" aria-labelledby="research-questions-copy">
        <h3 id="research-questions-copy" className="text-body font-normal">
          {questions.title}
        </h3>
        <ul className="flex flex-col gap-3 text-caption text-secondary">
          {questions.items.map((item) => (
            <li key={item} className="flex gap-3">
              <span aria-hidden="true" className="text-foreground">
                ?
              </span>
              {item}
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
