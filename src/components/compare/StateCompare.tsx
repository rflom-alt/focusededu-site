import type { Metadata } from "next";
import Link from "@/components/AppLink";
import { Check } from "lucide-react";
import { edu } from "@/lib/content";
import {
  type StateComparePage,
  STATE_COMPARE_BASE,
  STATE_COMPARE_CHECKED,
  STATE_COMPARE_UPDATED,
} from "@/lib/compare-state-pages";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { FAQ } from "@/components/sections/FAQ";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { linkifyPaths } from "@/components/seo/LinkifyPaths";
import { CompareLinks } from "@/components/compare/CompareLinks";

const SITE = "https://www.focusedu-staffing.com";
const plain = (t: string) => t.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

export function stateCompareMetadata(page: StateComparePage): Metadata {
  const url = `${STATE_COMPARE_BASE}/${page.slug}`;
  // The layout appends " · FocusedEDU"; past 60 characters the title goes out whole without it.
  const title = page.metaTitle.length + 13 > 60 ? { absolute: page.metaTitle } : page.metaTitle;
  return {
    title,
    description: page.metaDescription,
    alternates: { canonical: url },
    openGraph: { title: page.metaTitle, description: page.metaDescription, url, type: "article" },
  };
}

const COLS = [
  { key: "inState", label: "Where it works, by its own site" },
  { key: "roles", label: "Roles it lists" },
  { key: "picks", label: "Who picks the person for your opening" },
  { key: "perm", label: "Hiring a person onto your own staff" },
] as const;

/** /compare/<state>-substitute-teacher-agencies: the agencies named for a state, side by side. */
export function StateCompare({ page }: { page: StateComparePage }) {
  const url = `${SITE}${STATE_COMPARE_BASE}/${page.slug}`;
  const others = page.agencies.filter((a) => a.key !== "us");

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: plain(f.a) },
    })),
  };
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline: page.h1,
    description: page.metaDescription,
    url,
    mainEntityOfPage: url,
    image: `${url}/opengraph-image`,
    datePublished: STATE_COMPARE_UPDATED,
    dateModified: STATE_COMPARE_UPDATED,
    author: { "@id": `${SITE}/#organization` },
    publisher: { "@id": `${SITE}/#organization` },
    about: [
      { "@type": "Organization", name: "FocusedEDU", url: SITE },
      ...others.map((a) => ({ "@type": "Organization", name: a.name, url: a.sources[0].url })),
    ],
    spatialCoverage: { "@type": "State", name: page.state },
    citation: others.flatMap((a) => a.sources.map((s) => s.url)),
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name: "Compare", item: `${SITE}${STATE_COMPARE_BASE}` },
      { "@type": "ListItem", position: 3, name: page.h1, item: url },
    ],
  };

  return (
    <>
      <JsonLd data={faqSchema} />
      <JsonLd data={articleSchema} />
      <JsonLd data={breadcrumbSchema} />

      <PageHero eyebrow={`Compare · ${page.state}`} title={page.h1} subtitle={page.answer}>
        <Button href={edu.cta.primary.href} variant="primary" size="lg">
          Book a staffing call
        </Button>
        <Button href="/request-staff" variant="ghost" size="lg" className="border border-white/25 hover:bg-white/5">
          Send a staffing request
        </Button>
      </PageHero>

      <section className="bg-white py-16 lg:py-24">
        <div className="container-x mx-auto max-w-6xl">
          <nav aria-label="Breadcrumb" className="text-sm text-slate-ink">
            <Link href="/" className="underline underline-offset-2">Home</Link>
            {" › "}
            <Link href={STATE_COMPARE_BASE} className="underline underline-offset-2">Compare</Link>
            {" › "}
            <span>{page.h1}</span>
          </nav>

          <h2 className="mt-8 text-2xl font-semibold text-navy-950 sm:text-3xl">
            {`${page.agencies.length} agencies for ${page.state} schools, side by side`}
          </h2>
          <p className="mt-3 max-w-3xl text-slate-ink">
            {`Each agency's row comes from its own website, read on ${STATE_COMPARE_CHECKED} unless the row says otherwise; the pages are listed under each agency below. FocusedEDU's row comes from our state pages, case studies and signed client letters.`}
          </p>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-cloud">
            <table className="w-full min-w-[900px] border-collapse text-sm">
              <caption className="sr-only">{`Substitute teacher staffing agencies for ${page.state} schools compared`}</caption>
              <thead>
                <tr className="bg-mist">
                  <th scope="col" className="w-[14%] p-3 text-left font-semibold text-navy-950">Agency</th>
                  {COLS.map((c) => (
                    <th key={c.key} scope="col" className="border-l border-cloud p-3 text-left font-semibold text-navy-950">
                      {c.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {page.agencies.map((a) => (
                  <tr key={a.key} className={`border-t border-cloud align-top ${a.key === "us" ? "bg-teal-500/[0.05]" : ""}`}>
                    <th scope="row" className="p-3 text-left font-semibold text-navy-950">{a.name}</th>
                    {COLS.map((c) => (
                      <td
                        key={c.key}
                        className={`border-l border-cloud p-3 leading-relaxed ${a.key === "us" ? "text-navy-950" : "text-slate-ink"}`}
                      >
                        {a[c.key]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mx-auto mt-10 max-w-3xl">
            <p className="text-lg leading-relaxed text-slate-ink">{linkifyPaths(page.aside)}</p>

            <h2 className="mt-14 text-2xl font-semibold text-navy-950 sm:text-3xl">{page.chooseUs.heading}</h2>
            <ul className="mt-6 space-y-3">
              {page.chooseUs.points.map((pt, i) => (
                <li key={`pt${i}`} className="flex items-start gap-3 text-lg leading-relaxed text-slate-ink">
                  <span className="mt-1.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-teal-500/15">
                    <Check className="size-3.5 text-teal-600" strokeWidth={2.5} aria-hidden />
                  </span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>

            {[page.proof, page.rules].map((s) => (
              <div key={s.heading} className="mt-14">
                <h2 className="text-2xl font-semibold text-navy-950 sm:text-3xl">{s.heading}</h2>
                {s.body.map((para, j) => (
                  <p key={j} className="mt-4 text-lg leading-relaxed text-slate-ink">{linkifyPaths(para)}</p>
                ))}
              </div>
            ))}

            <h2 className="mt-14 text-2xl font-semibold text-navy-950 sm:text-3xl">What each agency says about itself</h2>
            {others.map((a) => (
              <div key={a.key} className="mt-8">
                <h3 className="text-xl font-semibold text-navy-950">{a.name}</h3>
                {a.about.map((para, j) => (
                  <p key={j} className="mt-3 text-lg leading-relaxed text-slate-ink">{para}</p>
                ))}
              </div>
            ))}

            <div className="mt-14 rounded-2xl border border-cloud bg-mist p-7">
              <h2 className="text-xl font-semibold text-navy-950">Sources</h2>
              <p className="mt-2 text-sm text-slate-ink">
                {"Each agency's own pages, with the date we read them. Their figures are their own, and their names are trademarks of their owners. See something out of date? Email hello@focused-staffing.com and we will correct it."}
              </p>
              {others.map((a) => (
                <div key={a.key} className="mt-4">
                  <p className="text-sm font-semibold text-navy-950">{`${a.name} (read ${a.readOn})`}</p>
                  <ul className="mt-1 space-y-1 text-sm">
                    {a.sources.map((s) => (
                      <li key={s.url}>
                        <a
                          href={s.url}
                          rel="nofollow noopener"
                          target="_blank"
                          className="font-medium text-teal-700 underline underline-offset-2"
                        >
                          {s.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <p className="mt-4 text-sm text-slate-ink">
                FocusedEDU:{" "}
                <Link href="/case-studies" className="font-medium text-teal-700 underline underline-offset-2">case studies</Link>
                {" and "}
                <Link href="/references" className="font-medium text-teal-700 underline underline-offset-2">signed client letters</Link>
                {"."}
              </p>
              {page.notCompared && <p className="mt-4 text-sm text-slate-ink">{page.notCompared}</p>}
            </div>

            <p className="mt-8 text-slate-ink">
              Read next:{" "}
              {page.reading.map((r, i) => (
                <span key={r.href}>
                  {i > 0 && " · "}
                  <Link href={r.href} className="font-medium text-teal-700 underline underline-offset-2">{r.label}</Link>
                </span>
              ))}
            </p>
          </div>
        </div>
      </section>

      <FAQ eyebrow="FAQ" title={`Choosing a substitute agency in ${page.state}`} items={page.faqs} />

      <section className="bg-white pb-8">
        <div className="container-x mx-auto max-w-3xl">
          <CompareLinks
            heading="Head-to-head comparisons"
            intro="Every fact about another agency on these pages comes from that agency's own website, with the pages listed."
            exclude={`${STATE_COMPARE_BASE}/${page.slug}`}
          />
        </div>
      </section>

      <CtaBand
        title={`Need people recruited for your ${page.state} schools?`}
        body="Tell us the roles that are open. We recruit, screen and set up interviews, and you make the call."
        primary={edu.cta.primary}
        secondary={{ label: "Send a staffing request", href: "/request-staff" }}
        note="30 minutes. Bring your open roles."
      />
    </>
  );
}
