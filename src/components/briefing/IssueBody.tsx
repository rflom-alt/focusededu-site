import type { BriefIssue } from "@/lib/briefing";

/** One issue of The Tuesday Brief, written out in full: three items, each a fact, its source and one thing to do. */
export function IssueBody({ issue, level = 2 }: { issue: BriefIssue; level?: 2 | 3 }) {
  const H = level === 2 ? "h2" : "h3";
  return (
    <ol className="space-y-8">
      {issue.items.map((item, i) => (
        <li key={item.headline} className="rounded-2xl border border-cloud bg-white p-6 sm:p-8">
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-teal-700">
            {i + 1}. {item.kind}
          </p>
          <H className="mt-2 font-display text-2xl font-semibold leading-snug text-navy-950">{item.headline}</H>
          <div className="mt-4 space-y-3 text-lg leading-relaxed text-slate-ink">
            {item.fact.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="mt-5 rounded-xl bg-mist px-5 py-4">
            <p className="text-sm font-semibold uppercase tracking-wide text-navy-950">Do this week</p>
            <p className="mt-1 text-lg leading-relaxed text-navy-950">{item.todo}</p>
          </div>
          <p className="mt-4 text-sm font-semibold text-navy-950">Source{item.sources.length > 1 ? "s" : ""}</p>
          <ul className="mt-1 space-y-1 text-base">
            {item.sources.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-teal-700 underline underline-offset-2 hover:text-teal-600">
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
