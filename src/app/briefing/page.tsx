import type { Metadata } from "next";
import { ToolLinks } from "@/components/tools/ToolLinks";
import Link from "@/components/AppLink";
import { JsonLd } from "@/components/seo/JsonLd";
import { BriefingSignup } from "@/components/briefing/BriefingSignup";
import { IssueBody } from "@/components/briefing/IssueBody";
import { BRIEFING_NAME, BRIEFING_PATH, ISSUES, latestIssue } from "@/lib/briefing";

const BASE = "https://www.focusedu-staffing.com";
const DESCRIPTION =
  "A short weekly email for school HR leaders and principals. Every Tuesday: three items, each a fact with its source and one thing to do this week. A rule that changed, a date to plan around, and a number from a published source.";

export const metadata: Metadata = {
  title: "The Tuesday Brief: Three Things for School HR Each Week",
  description: DESCRIPTION,
  alternates: { canonical: BRIEFING_PATH },
  openGraph: { title: BRIEFING_NAME, description: DESCRIPTION, url: BRIEFING_PATH, type: "website" },
};

const PARTS = [
  ["The rule", "A state clearance, permit or substitute rule that changed, in plain words, with the law or the state page it comes from."],
  ["The date", "A date on the school hiring calendar: a deadline, a filing date, a job fair, a report that is due."],
  ["The number", "One figure from a published source, such as a state report or a federal survey, with what it means for your openings."],
];

export default function BriefingPage() {
  const issue = latestIssue();
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWorkSeries",
          "@id": BASE + BRIEFING_PATH + "#series",
          name: BRIEFING_NAME,
          url: BASE + BRIEFING_PATH,
          description: DESCRIPTION,
          inLanguage: "en-US",
          audience: { "@type": "Audience", audienceType: "School HR directors, principals and special education directors" },
          publisher: { "@id": BASE + "/#organization" },
          author: { "@type": "Person", name: "Robert Flom", url: BASE + "/about/robert-flom" },
          hasPart: ISSUES.map((i) => ({ "@type": "Article", headline: i.title, url: `${BASE}${BRIEFING_PATH}/${i.slug}`, datePublished: i.published })),
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: BASE },
            { "@type": "ListItem", position: 2, name: "Tools for school leaders", item: BASE + "/tools" },
            { "@type": "ListItem", position: 3, name: BRIEFING_NAME, item: BASE + BRIEFING_PATH },
          ],
        }}
      />

      <section className="relative overflow-hidden bg-navy-950 pt-36 pb-16 lg:pt-44 lg:pb-24">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 right-0 size-[42rem] rounded-full opacity-25 blur-3xl"
          style={{ background: "radial-gradient(circle, var(--color-teal-600), transparent 62%)" }}
        />
        <div className="container-x relative z-10 grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:items-start">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-teal-300">Every Tuesday, for school HR and principals</p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.08] text-white sm:text-5xl lg:text-6xl">
              The Tuesday Brief
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85 sm:text-xl">
              Three things to know each week, in two minutes. Each one is a fact, its source, and one thing to do this week.
            </p>
            <ul className="mt-6 space-y-2 text-white/85">
              <li>A rule that changed</li>
              <li>A date to plan around</li>
              <li>A number from a published source</li>
            </ul>
            <p className="mt-6 text-white/75">
              Read this week&rsquo;s issue below, or <Link href={`${BRIEFING_PATH}/${issue.slug}`} className="font-semibold text-teal-300 underline underline-offset-2">open it on its own page</Link>.
            </p>
          </div>
          <div id="sign-up" className="scroll-mt-28">
            <h2 className="mb-4 font-display text-2xl font-semibold text-white">Get it by email</h2>
            <BriefingSignup place="briefing-top" dark />
          </div>
        </div>
      </section>

      <section aria-labelledby="format-h" className="bg-white py-14 lg:py-20">
        <div className="container-x">
          <div className="mx-auto max-w-3xl">
            <h2 id="format-h" className="font-display text-3xl font-semibold text-navy-950">What each issue holds</h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-ink">
              The same three parts, in the same order, every Tuesday. No sales pitch inside. Each item links to the law, the agency page or the report it comes from, so you can check it or forward it.
            </p>
            <dl className="mt-8 grid gap-5 sm:grid-cols-3">
              {PARTS.map(([t, d]) => (
                <div key={t} className="rounded-2xl border border-cloud bg-mist p-6">
                  <dt className="font-display text-xl font-semibold text-navy-950">{t}</dt>
                  <dd className="mt-2 leading-relaxed text-slate-ink">{d}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section aria-labelledby="issue-h" className="bg-mist py-14 lg:py-20">
        <div className="container-x">
          <div className="mx-auto max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-teal-700">
              Issue {issue.number} &middot; {issue.date}
            </p>
            <h2 id="issue-h" className="mt-2 font-display text-3xl font-semibold leading-tight text-navy-950">{issue.title}</h2>
            <div className="mt-8">
              <IssueBody issue={issue} level={3} />
            </div>
            <p className="mt-6 text-sm text-slate-ink">Every link in this issue was opened and checked on {issue.checked}.</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="who-h" className="bg-white py-14 lg:py-20">
        <div className="container-x">
          <div className="mx-auto max-w-3xl">
            <h2 id="who-h" className="font-display text-3xl font-semibold text-navy-950">Who writes it</h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-ink">
              <Link href="/about/robert-flom" className="font-semibold text-teal-700 underline underline-offset-2">Robert Flom</Link>, a former K-12 teacher and the founder of FocusedEDU, writes it with our team. We staff schools in Pennsylvania, New Jersey, Delaware, Maryland, New York and Washington, DC. The questions school leaders ask us on calls each week are where the items come from: how long a substitute can stay in one seat, what a long-term leave needs, which clearances must be on file before day one.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-slate-ink">
              Every fact comes from a primary source, such as a state law, a state education department page, the IRS or a published report. We open every link the week the issue goes out.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="archive-h" className="bg-mist py-14 lg:py-20">
        <div className="container-x">
          <div className="mx-auto max-w-3xl">
            <h2 id="archive-h" className="font-display text-3xl font-semibold text-navy-950">Every issue</h2>
            <ul className="mt-6 divide-y divide-cloud border-y border-cloud">
              {ISSUES.map((i) => (
                <li key={i.slug} className="py-5">
                  <Link href={`${BRIEFING_PATH}/${i.slug}`} className="group block">
                    <span className="block text-sm font-semibold text-slate-ink">Issue {i.number} &middot; {i.date}</span>
                    <span className="mt-1 block font-display text-xl font-semibold text-navy-950 group-hover:text-teal-700">{i.title}</span>
                    <span className="mt-1 block text-slate-ink">{i.summary}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <ToolLinks heading="Tools that go with the brief" tone="white" />

      <section aria-labelledby="bottom-h" className="bg-navy-950 py-14 text-white lg:py-20">
        <div className="container-x">
          <div className="mx-auto max-w-3xl">
            <h2 id="bottom-h" className="font-display text-3xl font-semibold">Get next Tuesday&rsquo;s issue</h2>
            <p className="mt-3 text-lg text-white/80">Three items, two minutes, every Tuesday morning.</p>
            <div className="mt-6">
              <BriefingSignup place="briefing-bottom" dark />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
