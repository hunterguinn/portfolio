import type { CaseStudy } from "@/lib/content/study-schema"

export function DecisionMatrix({ rows }: { rows: NonNullable<CaseStudy["decisions"]> }) {
  return (
    <div className="card-surface overflow-x-auto rounded-lg">
      <table className="text-caption w-full min-w-[44rem] text-left">
        <caption className="sr-only">Conditions that route an applicant to Sales or stop the digital application</caption>
        <thead className="border-b bg-surface text-eyebrow text-secondary">
          <tr>
            <th scope="col" className="px-4 py-3">
              Category
            </th>
            <th scope="col" className="px-4 py-3">
              Trigger
            </th>
            <th scope="col" className="px-4 py-3">
              Why
            </th>
            <th scope="col" className="px-4 py-3">
              Decision
            </th>
          </tr>
        </thead>
        <tbody className="divide-y align-top">
          {rows.map((row) => (
            <tr key={`${row.category}-${row.trigger}`}>
              <th scope="row" className="px-4 py-4 font-normal">
                {row.category}
              </th>
              <td className="px-4 py-4">{row.trigger}</td>
              <td className="px-4 py-4 text-secondary">{row.reason}</td>
              <td className="px-4 py-4">
                <span
                  className={`inline-flex items-center gap-2 rounded-full border bg-surface px-3 py-1 text-eyebrow ${
                    row.decision === "Sales" ? "text-green" : "text-red"
                  }`}
                >
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
                  {row.decision === "Sales" ? "Route to Sales" : "Stop"}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
