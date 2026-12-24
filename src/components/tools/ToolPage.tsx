import Link from "@/components/AppLink";
import { JsonLd } from "@/components/seo/JsonLd";
import { LADDER_NEXT, TOOLS, TOOLS_HUB } from "@/lib/tools/registry";

// The parts every free-tool page shares. All of it is plain HTML, so the explanation, the method, the
// sources and the questions read the same with scripts off.

export type Source = { name: string; url: string; what: string };
export type Qa = { q: string; a: string };

const BASE = "https://www.focusedu-staffing.com";

export function ToolSchema({ path, name, description, faqs }: { path: string; name: string; description: string; faqs: Qa[] }) {
  const url = BASE + path;
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "@id": url + "#tool",
          name,
          url,
          description,
          applicationCategory: "BusinessApplication",
          operatingSystem: "Any (runs in a web browser)",
          browserRequirements: "Requires JavaScript",
          isAccessibleForFree: true,
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          audience: { "@type": "Audience", audienceType: "School principals, district HR and special education directors" },
          publisher: { "@id": BASE + "/#organization" },
          inLanguage: "en-US",
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: BASE },
            { "@type": "ListItem", position: 2, name: TOOLS_HUB.name, item: BASE + TOOLS_HUB.path },
            { "@type": "ListItem", position: 3, name, item: url },
          ],
        }}
      />
    </>
  );
}

/** The visible trail that matches the BreadcrumbList: Home › Tools for school leaders › this page. */
export function Crumbs({ name }: { name: string }) {
  return (
    <nav aria-label="Breadcrumb" className="bg-white">
      <ol className="container-x flex flex-wrap items-center gap-2 py-4 text-sm text-slate-ink [&_a]:font-medium [&_a]:text-teal-700 [&_a]:underline [&_a]:underline-offset-2">
        <li>
          <Link href="/">Home</Link>
        </li>
        <li aria-hidden="true">›</li>
        <li>
          <Link href={TOOLS_HUB.path}>{TOOLS_HUB.name}</Link>
        </li>
        <li aria-hidden="true">›</li>
        <li aria-current="page">{name}</li>
      </ol>
    </nav>
  );
}

/** Two sentences that answer the question a school leader would ask an assistant, before the tool itself. */
export function DirectAnswer({ question, children }: { question: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby="answer-h" className="bg-white pb-10 pt-2">
      <div className="container-x">
        <div className="mx-auto max-w-3xl rounded-2xl border-l-4 border-teal-500 bg-mist px-6 py-5">
          <h2 id="answer-h" className="text-lg font-semibold text-navy-950">
            {question}
          </h2>
          <p className="mt-2 text-lg leading-relaxed text-slate-ink">{children}</p>
        </div>
      </div>
    </section>
  );
}

/** The visible "last checked" date beside the sources. */
export function LastChecked({ date }: { date: string }) {
  return <p className="mt-6 text-base text-slate-ink">Last checked: {date}. Every source above was opened and read on that day.</p>;
}

/** The other tools and the brief, then the one next step. */
export function Siblings({ current }: { current: string }) {
  const others = TOOLS.filter((t) => t.path !== current);
  return (
    <section aria-labelledby="more-tools-h" className="bg-white py-14">
      <div className="container-x">
        <div className="mx-auto max-w-3xl">
          <h2 id="more-tools-h" className="font-display text-2xl font-semibold text-navy-950">
            More for school leaders
          </h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {others.map((t) => (
              <li key={t.path}>
                <Link href={t.path} className="block h-full rounded-2xl border border-cloud bg-mist p-5 transition hover:border-teal-600">
                  <span className="block font-semibold text-navy-950 underline underline-offset-2">{t.name}</span>
                  <span className="mt-2 block text-base text-slate-ink">{t.line}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-lg text-slate-ink">
            Every tool in one place: <Link href={TOOLS_HUB.path} className="font-semibold text-teal-700 underline underline-offset-2">{TOOLS_HUB.name.toLowerCase()}</Link>.
          </p>
        </div>
      </div>
    </section>
  );
}

export function NoScriptNote() {
  return (
    <noscript>
      <p className="mb-6 rounded-2xl bg-gold-300/40 px-5 py-4 text-navy-950">
        This tool needs JavaScript to add up your numbers. The method below shows every step, so you can also work it out by hand.
      </p>
    </noscript>
  );
}

export function Section({ id, title, children, tint }: { id: string; title: string; children: React.ReactNode; tint?: boolean }) {
  return (
    <section aria-labelledby={id} className={`${tint ? "bg-mist" : "bg-white"} py-14 lg:py-20`}>
      <div className="container-x">
        <div className="mx-auto max-w-3xl">
          <h2 id={id} className="font-display text-3xl font-semibold leading-tight text-navy-950">
            {title}
          </h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-slate-ink [&_strong]:text-navy-950 [&_a]:font-semibold [&_a]:text-teal-700 [&_a]:underline [&_a]:underline-offset-2">
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Sources({ items }: { items: Source[] }) {
  return (
    <ul className="space-y-3">
      {items.map((s) => (
        <li key={s.url + s.what}>
          <a href={s.url} target="_blank" rel="noopener noreferrer">
            {s.name}
          </a>
          <span className="block text-base">{s.what}</span>
        </li>
      ))}
    </ul>
  );
}

export function Faq({ items }: { items: Qa[] }) {
  return (
    <div className="divide-y divide-cloud border-y border-cloud">
      {items.map((f) => (
        <details key={f.q} className="group py-4">
          <summary className="cursor-pointer list-none font-semibold text-navy-950 marker:hidden">
            <h3 className="inline text-lg">{f.q}</h3>
          </summary>
          <p className="mt-3">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/** The closing band. A tool whose reader needs one of our staffing pages passes `to`, and gets that one link. */
export function NextStep({ line, to }: { line: string; to?: { href: string; label: string } }) {
  return (
    <section className="bg-navy-950 py-14 text-white">
      <div className="container-x flex flex-col items-start gap-5 lg:flex-row lg:items-center lg:justify-between">
        <p className="max-w-2xl font-display text-2xl font-semibold leading-snug">{line}</p>
        <div className="flex flex-wrap gap-3">
          <Link href={to?.href ?? LADDER_NEXT.path} className="inline-flex h-12 items-center rounded-full bg-teal-500 px-6 font-semibold text-navy-950 hover:bg-teal-400">
            {to?.label ?? LADDER_NEXT.label}
          </Link>
          {!to && (
            <Link href="/book-a-call" className="inline-flex h-12 items-center rounded-full border border-white/30 px-6 font-semibold text-white hover:border-teal-300">
              Book a staffing call
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
