import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "@/components/AppLink";
import { Check } from "lucide-react";
import { edu } from "@/lib/content";
import {
  comparePages,
  getComparePage,
  COMPARE_BASE,
  COMPARE_CHECKED,
  COMPARE_UPDATED,
} from "@/lib/compare-pages";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { FAQ } from "@/components/sections/FAQ";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { linkifyPaths } from "@/components/seo/LinkifyPaths";
import { CompareLinks } from "@/components/compare/CompareLinks";

type Params = { params: Promise<{ slug: string }> };

const SITE = "https://www.focusedu-staffing.com";

export const dynamicParams = false;

export function generateStaticParams() {
  return comparePages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const page = getComparePage(slug);
  if (!page) return { title: "Compare" };
  const url = `${COMPARE_BASE}/${page.slug}`;
  // The layout appends " · FocusedEDU"; a title that would pass 60 characters goes out whole without it.
  const title = page.metaTitle.length + 13 > 60 ? { absolute: page.metaTitle } : page.metaTitle;
  return {
    title,
    description: page.metaDescription,
    alternates: { canonical: url },
    openGraph: { title: page.metaTitle, description: page.metaDescription, url, type: "article" },
  };
}

const plain = (t: string) => t.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

export default async function ComparePageRoute({ params }: Params) {
  const { slug } = await params;
  const page = getComparePage(slug);
  if (!page) notFound();
  const url = `${SITE}${COMPARE_BASE}/${page.slug}`;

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
    dateModified: COMPARE_UPDATED,
    datePublished: COMPARE_UPDATED,
    author: { "@id": `${SITE}/#organization` },
    publisher: { "@id": `${SITE}/#organization` },
    about: [
      { "@type": "Organization", name: "FocusedEDU", url: SITE },
      { "@type": "Organization", name: page.competitor, url: page.sources[0].url },
    ],
    citation: page.sources.map((s) => s.url),
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name: "Compare", item: `${SITE}${COMPARE_BASE}` },
      { "@type": "ListItem", position: 3, name: page.h1, item: url },
    ],
  };

  return (
    <>
      <JsonLd data={faqSchema} />
      <JsonLd data={articleSchema} />
      <JsonLd data={breadcrumbSchema} />

      <PageHero eyebrow={`Compare · ${page.competitor}`} title={page.h1} subtitle={page.answer}>
        <Button href={edu.cta.primary.href} variant="primary" size="lg">
          Book a staffing call
        </Button>
        <Button href="/request-staff" variant="ghost" size="lg" className="border border-white/25 hover:bg-white/5">
          Send a staffing request
        </Button>
      </PageHero>

      <section className="bg-white py-16 lg:py-24">
        <div className="container-x mx-auto max-w-5xl">
          <nav aria-label="Breadcrumb" className="text-sm text-slate-ink">
            <Link href="/" className="underline underline-offset-2">Home</Link>
            {" › "}
            <Link href={COMPARE_BASE} className="underline underline-offset-2">Compare</Link>
            {" › "}
            <span>{page.h1}</span>
          </nav>

          <h2 className="mt-8 text-2xl font-semibold text-navy-950 sm:text-3xl">
            {`FocusedEDU and ${page.competitor}, side by side`}
          </h2>
          <p className="mt-3 text-slate-ink">
            {`Facts about ${page.competitor} come from its own website, listed under Sources below and read on ${COMPARE_CHECKED}. Facts about FocusedEDU come from our case studies and signed client letters.`}
          </p>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-cloud">
            <table className="w-full min-w-[640px] border-collapse text-sm sm:text-base">
              <caption className="sr-only">{`FocusedEDU vs ${page.competitor}`}</caption>
              <thead>
                <tr className="bg-mist">
                  <th scope="col" className="w-[22%] p-4 text-left font-semibold text-navy-950">Question</th>
                  <th scope="col" className="border-l border-cloud p-4 text-left font-semibold text-navy-950">FocusedEDU</th>
                  <th scope="col" className="border-l border-cloud p-4 text-left font-semibold text-navy-950">
                    {`${page.competitor} (from its own site)`}
                  </th>
                </tr>
              </thead>
              <tbody>
                {page.rows.map((r, i) => (
                  <tr key={`row${i}`} className="border-t border-cloud align-top">
                    <th scope="row" className="p-4 text-left font-medium text-navy-900">{r.label}</th>
                    <td className="border-l border-cloud bg-teal-500/[0.04] p-4 leading-relaxed text-navy-950">{r.us}</td>
                    <td className="border-l border-cloud p-4 leading-relaxed text-slate-ink">{r.them}</td>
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

            {page.sections.map((s) => (
              <div key={s.heading} className="mt-14">
                <h2 className="text-2xl font-semibold text-navy-950 sm:text-3xl">{s.heading}</h2>
                {s.body.map((para, j) => (
                  <p key={j} className="mt-4 text-lg leading-relaxed text-slate-ink">{linkifyPaths(para)}</p>
                ))}
              </div>
            ))}

            <div className="mt-14">
              <h2 className="text-2xl font-semibold text-navy-950 sm:text-3xl">{page.aboutThem.heading}</h2>
              {page.aboutThem.body.map((para, j) => (
                <p key={j} className="mt-4 text-lg leading-relaxed text-slate-ink">{linkifyPaths(para)}</p>
              ))}
            </div>

            <div className="mt-14 rounded-2xl border border-cloud bg-mist p-7">
              <h2 className="text-xl font-semibold text-navy-950">Sources</h2>
              <p className="mt-2 text-sm text-slate-ink">
                {`${page.competitor}'s pages, read on ${COMPARE_CHECKED}. Its figures are its own. ${page.competitor} is a trademark of its owner. See something out of date? Email hello@focused-staffing.com and we will correct it.`}
              </p>
              <ul className="mt-4 space-y-2 text-sm">
                {page.sources.map((s) => (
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
                <li>
                  FocusedEDU: <Link href="/case-studies" className="font-medium text-teal-700 underline underline-offset-2">case studies</Link>
                  {" and "}
                  <Link href="/references" className="font-medium text-teal-700 underline underline-offset-2">signed client letters</Link>
                </li>
              </ul>
            </div>

            {page.reading.length > 0 && (
              <p className="mt-8 text-slate-ink">
                Longer reads:{" "}
                {page.reading.map((r, i) => (
                  <span key={r.href}>
                    {i > 0 && " · "}
                    <Link href={r.href} className="font-medium text-teal-700 underline underline-offset-2">{r.label}</Link>
                  </span>
                ))}
              </p>
            )}
          </div>
        </div>
      </section>

      <FAQ eyebrow="FAQ" title={`FocusedEDU vs ${page.competitor}: common questions`} items={page.faqs} />

      <section className="bg-white pb-8">
        <div className="container-x mx-auto max-w-3xl">
          <CompareLinks
            heading="Other comparisons"
            intro="Every fact about another agency on these pages comes from that agency's own website, with the pages listed."
            exclude={`${COMPARE_BASE}/${page.slug}`}
          />
        </div>
      </section>

      <CtaBand
        title="Need people recruited for your schools?"
        body="Tell us the roles that are open. We recruit, screen and set up interviews, and you make the call."
        primary={edu.cta.primary}
        secondary={{ label: "Send a staffing request", href: "/request-staff" }}
        note="30 minutes. Bring your open roles."
      />
    </>
  );
}
