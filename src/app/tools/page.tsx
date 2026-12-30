import type { Metadata } from "next";
import Link from "@/components/AppLink";
import { PageHero } from "@/components/ui/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { NextStep } from "@/components/tools/ToolPage";
import { BRIEF, CASELOAD, GRADER, REQUEST_FORM, TOOLS, TOOLS_HUB, VACANCY } from "@/lib/tools/registry";

// The hub for the school leader's tools and The Tuesday Brief (2026-11-28). Every tool links here in its breadcrumb.

const BASE = "https://www.focusedu-staffing.com";
const DESCRIPTION =
  "Free tools for school leaders: what an open seat costs, a substitute request form and tracker, a fill rate grade, how many therapists a caseload needs, and The Tuesday Brief.";

export const metadata: Metadata = {
  title: "Free Staffing Tools for School Leaders and District HR",
  description: DESCRIPTION,
  alternates: { canonical: TOOLS_HUB.path },
  openGraph: { title: TOOLS_HUB.name, description: DESCRIPTION, url: TOOLS_HUB.path, type: "website" },
};

export default function ToolsHub() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "@id": BASE + TOOLS_HUB.path,
          name: TOOLS_HUB.name,
          url: BASE + TOOLS_HUB.path,
          description: DESCRIPTION,
          publisher: { "@id": BASE + "/#organization" },
          mainEntity: {
            "@type": "ItemList",
            itemListElement: TOOLS.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, url: BASE + t.path })),
          },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: BASE },
            { "@type": "ListItem", position: 2, name: TOOLS_HUB.name, item: BASE + TOOLS_HUB.path },
          ],
        }}
      />
      <PageHero
        eyebrow="Free for school leaders"
        title="Tools for school leaders"
        subtitle="Type your own details and get an answer, or a form ready to send, on the page. Nothing you type is sent anywhere."
      />
      <nav aria-label="Breadcrumb" className="bg-white">
        <ol className="container-x flex flex-wrap items-center gap-2 py-4 text-sm text-slate-ink [&_a]:font-medium [&_a]:text-teal-700 [&_a]:underline [&_a]:underline-offset-2">
          <li>
            <Link href="/">Home</Link>
          </li>
          <li aria-hidden="true">›</li>
          <li aria-current="page">{TOOLS_HUB.name}</li>
        </ol>
      </nav>
      <section aria-labelledby="tools-h" className="bg-white pb-16 pt-4">
        <div className="container-x">
          <h2 id="tools-h" className="sr-only">
            The tools
          </h2>
          <ul className="grid gap-5 md:grid-cols-2">
            {TOOLS.map((t) => (
              <li key={t.path}>
                <Link href={t.path} className="block h-full rounded-2xl border border-cloud bg-mist p-7 transition hover:border-teal-600">
                  <span className="block text-xs font-bold uppercase tracking-[0.14em] text-teal-700">{t.kind === "tool" ? "Tool" : "Every Tuesday"}</span>
                  <span className="mt-2 block font-display text-xl font-semibold text-navy-950 underline underline-offset-2">{t.name}</span>
                  <span className="mt-3 block text-base text-slate-ink">{t.line}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mx-auto mt-12 max-w-3xl space-y-4 text-lg leading-relaxed text-slate-ink [&_a]:font-semibold [&_a]:text-teal-700 [&_a]:underline [&_a]:underline-offset-2">
            <h2 className="font-display text-2xl font-semibold text-navy-950">Which one to use</h2>
            <p>
              One seat has been open for weeks? Use <Link href={VACANCY.path}>what a vacancy costs a school each week</Link>. It counts the class periods, staff hours and IEP minutes the gap takes, and checks your state&rsquo;s substitute limit.
            </p>
            <p>
              Absences going unfilled? Use the <Link href={GRADER.path}>substitute coverage grader</Link> on last month&rsquo;s numbers. It grades your fill rate, how early requests go out and how deep your list is.
            </p>
            <p>
              Need cover for a day? Use the <Link href={REQUEST_FORM.path}>substitute teacher request form</Link>. Print it, or copy it as an email or text. A teacher absence form and an Excel tracker come with it.
            </p>
            <p>
              Not sure you have enough speech, OT, PT, counseling or psychology staff for the IEPs you hold? Use <Link href={CASELOAD.path}>how many therapists does your caseload need</Link>. It turns weekly service minutes into full-time providers and shows your state&rsquo;s caseload limit.
            </p>
            <p>
              Want the rule changes and dates without the searching? Read <Link href={BRIEF.path}>The Tuesday Brief</Link>. More guides are on the <Link href="/resources">resources page</Link>.
            </p>
          </div>
        </div>
      </section>
      <NextStep line="Know the roles you need? Tell us, and we send a plan to fill them." />
    </>
  );
}
