import Link from "@/components/AppLink";
import { JsonLd } from "@/components/seo/JsonLd";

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
            { "@type": "ListItem", position: 2, name: "Resources", item: BASE + "/resources" },
            { "@type": "ListItem", position: 3, name, item: url },
          ],
        }}
      />
    </>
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

export function NextStep({ line }: { line: string }) {
  return (
    <section className="bg-navy-950 py-14 text-white">
      <div className="container-x flex flex-col items-start gap-5 lg:flex-row lg:items-center lg:justify-between">
        <p className="max-w-2xl font-display text-2xl font-semibold leading-snug">{line}</p>
        <div className="flex flex-wrap gap-3">
          <Link href="/book-a-call" className="inline-flex h-12 items-center rounded-full bg-teal-500 px-6 font-semibold text-navy-950 hover:bg-teal-400">
            Book a staffing call
          </Link>
          <Link href="/request-staff" className="inline-flex h-12 items-center rounded-full border border-white/30 px-6 font-semibold text-white hover:border-teal-300">
            Request staff
          </Link>
        </div>
      </div>
    </section>
  );
}
