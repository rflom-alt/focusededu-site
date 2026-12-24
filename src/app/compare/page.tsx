import type { Metadata } from "next";
import Link from "@/components/AppLink";
import { ArrowRight } from "lucide-react";
import { edu } from "@/lib/content";
import {
  comparePages,
  compareHub,
  COMPARE_BASE,
  COMPARE_CHECKED,
  COMPARE_HUB_UPDATED,
  FIT_CHECKED,
  SCOOT_CHECKED,
  scootSources,
  soliantSources,
  sunbeltSources,
} from "@/lib/compare-pages";
import { stateComparePages } from "@/lib/compare-state-pages";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { FAQ } from "@/components/sections/FAQ";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { linkifyPaths } from "@/components/seo/LinkifyPaths";

const SITE = "https://www.focusedu-staffing.com";

export const metadata: Metadata = {
  // Past 60 characters with the brand suffix, so the title goes out whole.
  title: { absolute: compareHub.metaTitle },
  description: compareHub.metaDescription,
  alternates: { canonical: COMPARE_BASE },
  openGraph: {
    title: compareHub.h1,
    description: compareHub.metaDescription,
    url: COMPARE_BASE,
    type: "website",
  },
};

const plain = (t: string) => t.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
const COLS = [
  { key: "us", label: "FocusedEDU" },
  { key: "ess", label: "ESS" },
  { key: "kelly", label: "Kelly Education" },
  { key: "edustaff", label: "Edustaff" },
  { key: "swing", label: "Swing Education" },
  { key: "scoot", label: "Scoot Education" },
] as const;

export default function CompareHubPage() {
  const url = `${SITE}${COMPARE_BASE}`;
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: compareHub.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: plain(f.a) },
    })),
  };
  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${url}#page`,
    name: compareHub.h1,
    description: compareHub.metaDescription,
    url,
    image: `${url}/opengraph-image`,
    dateModified: COMPARE_HUB_UPDATED,
    publisher: { "@id": `${SITE}/#organization` },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: [
        ...comparePages.map((p) => ({ name: `FocusedEDU vs ${p.competitor}`, url: `${url}/${p.slug}` })),
        ...stateComparePages.map((p) => ({ name: p.h1, url: `${url}/${p.slug}` })),
      ].map((it, i) => ({ "@type": "ListItem", position: i + 1, ...it })),
    },
    citation: [
      ...comparePages.flatMap((p) => p.sources.map((s) => s.url)),
      ...[...scootSources, ...soliantSources, ...sunbeltSources].map((s) => s.url),
    ],
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name: "Compare", item: url },
    ],
  };

  return (
    <>
      <JsonLd data={faqSchema} />
      <JsonLd data={pageSchema} />
      <JsonLd data={breadcrumbSchema} />

      <PageHero eyebrow="Compare staffing agencies" title={compareHub.h1} subtitle={compareHub.answer}>
        <Button href={edu.cta.primary.href} variant="primary" size="lg">
          Book a staffing call
        </Button>
        <Button href="/request-staff" variant="ghost" size="lg" className="border border-white/25 hover:bg-white/5">
          Send a staffing request
        </Button>
      </PageHero>

      <section className="bg-white py-16 lg:py-24">
        <div className="container-x mx-auto max-w-6xl">
          <h2 className="text-2xl font-semibold text-navy-950 sm:text-3xl">Who each one fits</h2>
          <p className="mt-3 max-w-3xl text-slate-ink">
            One line per agency, from each agency&apos;s own website on the date shown. The sources are listed at the end of this page.
          </p>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-cloud">
            <table className="w-full border-collapse text-sm sm:min-w-[720px]">
              <caption className="sr-only">Who FocusedEDU, ESS, Kelly Education, Edustaff, Swing Education, Scoot Education, Soliant and Sunbelt Staffing each fit</caption>
              <thead>
                <tr className="bg-mist">
                  <th scope="col" className="w-[30%] p-3 text-left font-semibold text-navy-950 sm:w-[18%]">Agency</th>
                  <th scope="col" className="border-l border-cloud p-3 text-left font-semibold text-navy-950">Best fit for</th>
                  <th scope="col" className="hidden w-[16%] border-l border-cloud p-3 text-left font-semibold text-navy-950 sm:table-cell">Read on</th>
                </tr>
              </thead>
              <tbody>
                {compareHub.fit.map((f) => (
                  <tr key={f.agency} className="border-t border-cloud align-top">
                    <th scope="row" className={`p-3 text-left font-medium text-navy-900 ${f.agency === "FocusedEDU" ? "bg-teal-500/[0.04]" : ""}`}>{f.agency}</th>
                    {/* The read date is in the page once, in the last column. Phones hide that column and show the same
                        words under the text through CSS, so a screen reader and an assistant get one copy. */}
                    <td
                      data-read={`Read on ${f.read}`}
                      className={`border-l border-cloud p-3 leading-relaxed after:mt-2 after:block after:text-xs after:text-slate-ink after:content-[attr(data-read)] sm:after:hidden ${f.agency === "FocusedEDU" ? "bg-teal-500/[0.04] text-navy-950" : "text-slate-ink"}`}
                    >
                      {f.fits}
                    </td>
                    <td className="hidden border-l border-cloud p-3 leading-relaxed text-slate-ink sm:table-cell">{f.read}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className="mt-16 text-2xl font-semibold text-navy-950 sm:text-3xl">Six agencies, five questions</h2>
          <p className="mt-3 max-w-3xl text-slate-ink">
            {`Each agency's column comes from its own website, read on ${COMPARE_CHECKED} (Scoot Education on ${SCOOT_CHECKED}); the pages are listed on each head-to-head below and, for Scoot, under the table. FocusedEDU's column comes from our case studies and signed client letters.`}
          </p>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-cloud">
            <table className="w-full min-w-[1000px] border-collapse text-sm">
              <caption className="sr-only">FocusedEDU compared with ESS, Kelly Education, Edustaff, Swing Education and Scoot Education</caption>
              <thead>
                <tr className="bg-mist">
                  <th scope="col" className="w-[18%] p-3 text-left font-semibold text-navy-950">Question</th>
                  {COLS.map((c) => (
                    <th key={c.key} scope="col" className="border-l border-cloud p-3 text-left font-semibold text-navy-950">
                      {c.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {compareHub.rows.map((r, i) => (
                  <tr key={`row${i}`} className="border-t border-cloud align-top">
                    <th scope="row" className="p-3 text-left font-medium text-navy-900">{r.label}</th>
                    {COLS.map((c) => (
                      <td
                        key={c.key}
                        className={`border-l border-cloud p-3 leading-relaxed ${c.key === "us" ? "bg-teal-500/[0.04] text-navy-950" : "text-slate-ink"}`}
                      >
                        {r[c.key]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-3 text-sm text-slate-ink">
            {`Scoot Education, read ${SCOOT_CHECKED}: `}
            {scootSources.map((s, i) => (
              <span key={s.url}>
                {i > 0 && " · "}
                <a href={s.url} rel="nofollow noopener" target="_blank" className="text-teal-700 underline underline-offset-2">
                  {s.label}
                </a>
              </span>
            ))}
          </p>

          <div className="mx-auto mt-12 max-w-3xl space-y-5 text-lg leading-relaxed text-slate-ink">
            <h2 className="text-2xl font-semibold text-navy-950 sm:text-3xl">Why districts look for an alternative</h2>
            <p>
              The big names are built on scale. ESS says it works with more than 1,200 districts and education
              organizations, Kelly Education with more than 1,000 school districts, Edustaff with 600+ school partners.
              Swing Education runs a marketplace. Scale keeps a large pool of subs busy. It also means your district draws
              on the same pool as the districts around you, and on a hard morning the sub picks the school.
            </p>
            <p>
              FocusedEDU is built the other way round. You send the roles that are open; we recruit, screen and set
              up interviews; you make the call. Subs, certified special education teachers, paras and 1:1 aides, and
              speech, occupational and physical therapists come from the same team. And when a person proves out, converting
              them to your own staff is free after 800 hours worked.
            </p>
            <p>
              {linkifyPaths(
                "At [Odyssey Public Charter School](/case-studies/odyssey-charter-school) in Wilmington, Delaware, we stepped in where the agencies already under contract could not fill the school's roles. Since 2021 we have filled 120+ roles there, with a 95% day-to-day substitute fill rate, 40%+ better than the previous provider. Eight school leaders in New Jersey, Pennsylvania, Delaware and Colorado have recommended Focused Staffing Group in [signed letters](/references).",
              )}
            </p>
          </div>

          <div className="mx-auto mt-12 max-w-3xl rounded-2xl border border-cloud bg-mist p-6 text-lg leading-relaxed text-slate-ink">
            <p>
              {linkifyPaths(
                "Where is it hardest to find subs, paras and special education staff? Our [2026 state ranking](/resources/state-ranking-substitute-paraprofessional-special-education-2026) scores all 50 states and DC on six federal measures, with the method and a CSV of every input.",
              )}
            </p>
          </div>

          <h2 className="mx-auto mt-16 max-w-3xl text-2xl font-semibold text-navy-950 sm:text-3xl">The head-to-heads</h2>
          <div className="mx-auto mt-6 grid max-w-3xl gap-4 sm:grid-cols-2">
            {comparePages.map((p) => (
              <Link
                key={p.slug}
                href={`${COMPARE_BASE}/${p.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-cloud bg-white p-6 transition hover:-translate-y-0.5 hover:border-teal-500/40"
              >
                <span className="text-lg font-semibold text-navy-950">{`FocusedEDU vs ${p.competitor}`}</span>
                <span className="mt-2 flex-1 text-sm leading-relaxed text-slate-ink">{p.metaDescription}</span>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700">
                  Read the comparison
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                </span>
              </Link>
            ))}
          </div>

          <div className="mx-auto mt-16 max-w-3xl space-y-5 text-lg leading-relaxed text-slate-ink">
            <h2 className="text-2xl font-semibold text-navy-950 sm:text-3xl">For New Jersey districts</h2>
            <p>
              {linkifyPaths(
                "New Jersey is a FocusedEDU home market. Bridgeton Public Schools, The Barack Obama Green Charter Schools in Plainfield and Hope Community Charter School in Camden have each recommended Focused Staffing Group in signed letters. Lennita Porter-Linen, Director of HR Recruitment and Retention at Bridgeton: \"I recommend Focused Staffing Group without reservation.\" New Jersey's substitute rules, including the 20-day limit in one classroom, are on [New Jersey substitute teacher staffing](/substitute-teacher-staffing-new-jersey); the wider picture is on [New Jersey education staffing](/new-jersey-education-staffing). ESS, Kelly Education, Edustaff, Swing Education and Scoot Education are side by side with FocusedEDU in [New Jersey substitute teacher staffing agencies compared](/compare/new-jersey-substitute-teacher-agencies).",
              )}
            </p>
            <h2 className="pt-6 text-2xl font-semibold text-navy-950 sm:text-3xl">For Indiana school corporations</h2>
            <p>
              {linkifyPaths(
                "FocusedEDU recruits, clears and places day-to-day, long-term and special education substitutes, substitute paraprofessionals and related-service providers for Indiana school corporations and charter schools, each holding the Indiana Department of Education Substitute Permit. Swing Education's own list of states does not include Indiana. The permit and background-check rules are on [Indiana substitute teacher staffing](/substitute-teacher-staffing-indiana). Kelly Education, ESS, Edustaff, Parallel Education Division, Dedicated School Staffing and Sub Teacher Source are side by side with FocusedEDU in [Indiana substitute teacher staffing agencies compared](/compare/indiana-substitute-teacher-agencies).",
              )}
            </p>
            <p>
              {linkifyPaths(
                "Other states: [Pennsylvania](/substitute-teacher-staffing-pennsylvania), [Delaware](/substitute-teacher-staffing-delaware), [New York](/substitute-teacher-staffing-new-york), [Maryland](/substitute-teacher-staffing-maryland), [Washington, DC](/substitute-teacher-staffing-washington-dc), or every state on [our services page](/services).",
              )}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-mist py-12">
        <div className="container-x mx-auto max-w-3xl text-sm leading-relaxed text-slate-ink">
          <h2 className="text-xl font-semibold text-navy-950">Sources, with the date each was read</h2>
          <p className="mt-2">
            Every fact about another agency on this page comes from that agency&apos;s own website. Their figures are their own claims. See something out of date? Email hello@focused-staffing.com and we will correct it.
          </p>
          <ul className="mt-4 space-y-2">
            {[
              ...comparePages.map((p) => ({ name: p.competitor, date: COMPARE_CHECKED, sources: p.sources })),
              { name: "Scoot Education", date: SCOOT_CHECKED, sources: scootSources },
              { name: "Soliant", date: FIT_CHECKED, sources: soliantSources },
              { name: "Sunbelt Staffing", date: FIT_CHECKED, sources: sunbeltSources },
            ].map((g) => (
              <li key={g.name}>
                <span className="font-medium text-navy-950">{`${g.name}, read ${g.date}: `}</span>
                {g.sources.map((s, i) => (
                  <span key={s.url}>
                    {i > 0 && " · "}
                    <a href={s.url} rel="nofollow noopener" target="_blank" className="text-teal-700 underline underline-offset-2">
                      {s.label}
                    </a>
                  </span>
                ))}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FAQ eyebrow="FAQ" title="Choosing a substitute staffing agency" items={compareHub.faqs} />

      <CtaBand
        title="Want a pool of your own?"
        body="Tell us the roles that are open. We recruit, screen and set up interviews, and you make the call."
        primary={edu.cta.primary}
        secondary={{ label: "Send a staffing request", href: "/request-staff" }}
        note="30 minutes. Bring your open roles."
      />
    </>
  );
}
