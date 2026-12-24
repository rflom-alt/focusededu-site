import type { Metadata } from "next";
import { ToolLinks } from "@/components/tools/ToolLinks";
import { notFound } from "next/navigation";
import Link from "@/components/AppLink";
import { JsonLd } from "@/components/seo/JsonLd";
import { BriefingSignup } from "@/components/briefing/BriefingSignup";
import { IssueBody } from "@/components/briefing/IssueBody";
import { BRIEFING_NAME, BRIEFING_PATH, BRIEFING_UPDATED, ISSUES, issueBySlug } from "@/lib/briefing";

const BASE = "https://www.focusedu-staffing.com";

export const dynamicParams = false;
export function generateStaticParams() {
  return ISSUES.map((i) => ({ issue: i.slug }));
}

type Props = { params: Promise<{ issue: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const issue = issueBySlug((await params).issue);
  if (!issue) return {};
  const path = `${BRIEFING_PATH}/${issue.slug}`;
  return {
    title: `${BRIEFING_NAME}, issue ${issue.number}: ${issue.title}`,
    description: issue.metaDescription ?? issue.summary,
    alternates: { canonical: path },
    openGraph: { title: `${BRIEFING_NAME}: ${issue.title}`, description: issue.summary, url: path, type: "article", publishedTime: issue.published, modifiedTime: BRIEFING_UPDATED },
  };
}

export default async function IssuePage({ params }: Props) {
  const issue = issueBySlug((await params).issue);
  if (!issue) notFound();
  const url = `${BASE}${BRIEFING_PATH}/${issue.slug}`;
  const idx = ISSUES.indexOf(issue);
  const older = ISSUES[idx + 1];
  const newer = idx > 0 ? ISSUES[idx - 1] : undefined;
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: issue.title,
          description: issue.summary,
          url,
          // The day the issue went on the site; the slug is the Tuesday it is dated for.
          datePublished: issue.published,
          dateModified: BRIEFING_UPDATED,
          image: `${url}/opengraph-image`,
          author: { "@type": "Person", name: "Robert Flom", url: BASE + "/about/robert-flom" },
          publisher: { "@id": BASE + "/#organization" },
          isPartOf: { "@id": BASE + BRIEFING_PATH + "#series" },
          citation: issue.items.flatMap((i) => i.sources.map((s) => s.url)),
          inLanguage: "en-US",
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: BASE },
            { "@type": "ListItem", position: 2, name: BRIEFING_NAME, item: BASE + BRIEFING_PATH },
            { "@type": "ListItem", position: 3, name: `Issue ${issue.number}`, item: url },
          ],
        }}
      />
      <section className="relative overflow-hidden bg-navy-950 pt-36 pb-14 lg:pt-44 lg:pb-20">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 right-0 size-[42rem] rounded-full opacity-25 blur-3xl"
          style={{ background: "radial-gradient(circle, var(--color-teal-600), transparent 62%)" }}
        />
        <div className="container-x relative z-10 max-w-4xl">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-teal-300">
            <Link href={BRIEFING_PATH} className="underline underline-offset-2">{BRIEFING_NAME}</Link> &middot; Issue {issue.number} &middot; {issue.date}
          </p>
          <h1 className="mt-4 font-display text-3xl font-semibold leading-[1.12] text-white sm:text-4xl lg:text-5xl">{issue.title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/85">{issue.summary}</p>
          <p className="mt-4 text-white/70">By Robert Flom, founder of FocusedEDU and a former K-12 teacher.</p>
        </div>
      </section>

      <section aria-label="This issue" className="bg-mist py-12 lg:py-16">
        <div className="container-x">
          <div className="mx-auto max-w-3xl">
            <IssueBody issue={issue} level={2} />
            <p className="mt-6 text-sm text-slate-ink">Every link in this issue was opened and checked on {issue.checked}.</p>
            <nav aria-label="Other issues" className="mt-8 flex flex-wrap gap-4 text-base font-semibold">
              {newer && <Link href={`${BRIEFING_PATH}/${newer.slug}`} className="text-teal-700 underline underline-offset-2">Newer: issue {newer.number}</Link>}
              {older && <Link href={`${BRIEFING_PATH}/${older.slug}`} className="text-teal-700 underline underline-offset-2">Older: issue {older.number}</Link>}
              <Link href={`${BRIEFING_PATH}#archive-h`} className="text-teal-700 underline underline-offset-2">Every issue</Link>
            </nav>
          </div>
        </div>
      </section>

      <ToolLinks heading="Put this issue's items to work" tone="white" />

      <section aria-labelledby="sign-h" className="bg-navy-950 py-14 text-white lg:py-20">
        <div className="container-x">
          <div className="mx-auto max-w-3xl">
            <h2 id="sign-h" className="font-display text-3xl font-semibold">Get the next one on Tuesday</h2>
            <p className="mt-3 text-lg text-white/80">Three items, each a fact, its source and one thing to do. Two minutes to read.</p>
            <div className="mt-6">
              <BriefingSignup place={`issue-${issue.slug}`} dark />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
