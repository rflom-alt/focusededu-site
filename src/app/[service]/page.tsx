import type { Metadata } from "next";
import Link from "@/components/AppLink";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Quote } from "lucide-react";
import { servicePages, getServicePage } from "@/lib/service-pages";
import { edu } from "@/lib/content";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { FAQ } from "@/components/sections/FAQ";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { linkifyPaths } from "@/components/seo/LinkifyPaths";
import { ToolLinks, stateOf } from "@/components/tools/ToolLinks";
import { CASELOAD_LINK_SLUGS } from "@/lib/tools/registry";
import { getOpenSchoolJobs, stateCode } from "@/app/jobs/jobs-feed";
import { CompareLinks } from "@/components/compare/CompareLinks";
import { stateCompareFor } from "@/lib/compare-state-pages";
import { COMPARE_LINK_HUBS, COMPARE_LINK_STATES } from "@/lib/compare-pages";
import { RANKING, RANKING_PATH, rankingRowFor } from "@/lib/support-staff-ranking";
import { answerLead, getSubGuide, subGuideForState, subGuides, subGuideHub, HUB_SLUG } from "@/lib/sub-guides";
import { SubGuideView, SubGuideHubView } from "@/components/guides/SubGuidePage";

type Params = { params: Promise<{ service: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    ...servicePages.map((p) => ({ service: p.slug })),
    // Candidate-facing "how to become a substitute teacher" guides (src/lib/sub-guides.ts) share this top-level route.
    { service: HUB_SLUG },
    ...subGuides.map((g) => ({ service: g.slug })),
  ];
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { service } = await params;
  const guide = service === HUB_SLUG ? subGuideHub : getSubGuide(service);
  if (guide) {
    return {
      title: { absolute: `${guide.metaTitle} | FocusedEDU` },
      description: guide.metaDescription,
      alternates: { canonical: `/${service}` },
      openGraph: { title: guide.metaTitle, description: guide.metaDescription, type: "article", images: ["/photography/classroom-lesson.jpg"] },
    };
  }
  const page = getServicePage(service);
  if (!page) return { title: "Staffing Services" };
  return {
    // Metro pages carry the brand in the title themselves ("… | FocusedEDU"); the layout template would add it twice.
    title: page.titleAbsolute ? { absolute: page.metaTitle } : page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: `/${page.slug}` },
    openGraph: {
      title: page.metaTitle,
      description: page.metaDescription,
      type: "website",
      images: [page.photo],
    },
  };
}

export default async function ServicePageRoute({ params }: Params) {
  const { service } = await params;
  if (service === HUB_SLUG) return <SubGuideHubView />;
  const subGuide = getSubGuide(service);
  if (subGuide) {
    // The guide lists the board's live school jobs in its own state (same six-hour feed as /jobs and the metro pages).
    const code = stateCode(subGuide.state);
    const stateJobs = code ? (await getOpenSchoolJobs()).filter((j) => j.region === code) : [];
    return <SubGuideView guide={subGuide} stateJobs={stateJobs} />;
  }
  const page = getServicePage(service);
  if (!page) notFound();
  // State substitute pages point would-be substitutes to the candidate guide for their state.
  const candidateGuide = page.slug.startsWith("substitute-teacher-staffing-")
    ? subGuideForState(stateOf(page.areaServed))
    : undefined;
  const jobSeeker = page.jobSeeker ?? (candidateGuide ? answerLead(candidateGuide) : undefined);

  // Metro pages show the board's live postings for their area. The feed is cached for six hours, so only
  // these pages are re-rendered on that clock; every other service page stays static.
  const places = page.jobPlaces?.places ?? [];
  const localJobs = places.length
    ? (await getOpenSchoolJobs()).filter((j) =>
        places.some((pl) => pl.region === j.region && pl.city.toLowerCase() === j.city.toLowerCase()),
      )
    : [];

  // Answers may carry [label](url) links for the rendered page; structured data
  // gets the plain sentence.
  const plain = (t: string) => t.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: plain(f.a) },
    })),
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `https://www.focusedu-staffing.com/${page.slug}#service`,
    name: `${page.h1} — FocusedEDU`,
    description: page.hero,
    url: `https://www.focusedu-staffing.com/${page.slug}`,
    image: `https://www.focusedu-staffing.com${page.photo}`,
    serviceType: page.h1,
    provider: { "@id": "https://www.focusedu-staffing.com/#organization" },
    ...(page.areaServed?.length
      ? {
          areaServed: page.areaServed.map((a) => ({
            "@type": a.type === "City" ? "City" : a.type === "Country" ? "Country" : "State",
            name: a.name,
          })),
        }
      : {}),
  };

  // A state page sits directly under its national hub (Home › Special Education
  // Staffing › Pennsylvania), so the hub is the crumb search engines attach it to.
  // Hubs and other top-level pages sit under Services.
  const crumbs = [
    { name: "Home", item: "https://www.focusedu-staffing.com/" },
    page.parent
      ? { name: page.parent.label, item: `https://www.focusedu-staffing.com/${page.parent.slug}` }
      : { name: "Services", item: "https://www.focusedu-staffing.com/services" },
    { name: page.h1, item: `https://www.focusedu-staffing.com/${page.slug}` },
  ];

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: c.item,
    })),
  };

  return (
    <>
      <JsonLd data={faqSchema} />
      <JsonLd data={serviceSchema} />
      <JsonLd data={breadcrumbSchema} />

      <PageHero
        eyebrow={page.eyebrow}
        title={page.h1}
        subtitle={page.hero}
        photo={page.photo}
        photoAlt={page.photoAlt ?? page.h1}
      >
        <div className="flex w-full flex-col gap-3">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button href={edu.cta.primary.href} variant="primary" size="lg">
              Book a staffing call
            </Button>
            <Button
              href="/request-staff"
              variant="ghost"
              size="lg"
              className="border border-white/25 hover:bg-white/5"
            >
              Request staff
            </Button>
          </div>
          {jobSeeker && (
            <Link
              href={candidateGuide ? `/${candidateGuide.slug}` : "#want-to-substitute"}
              className="self-start py-2 text-sm font-medium text-white/85 underline underline-offset-4 hover:text-white"
            >
              {`Want to substitute? How to become a substitute teacher in ${stateOf(page.areaServed)}`}
            </Link>
          )}
        </div>
      </PageHero>

      {/* Proof band — real, attested numbers */}
      {page.stats && page.stats.length > 0 && (
        <section className="bg-navy-950 py-14 lg:py-16">
          <div className="container-x">
            <dl
              className={`grid grid-cols-2 gap-y-10 ${page.stats.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}
            >
              {page.stats.map((s) => (
                <div key={s.label} className="border-l border-white/15 pl-5">
                  <dt className="font-display text-4xl font-semibold tracking-tight text-teal-400 lg:text-5xl">
                    {s.value}
                  </dt>
                  <dd className="mt-2 text-sm leading-snug text-white/70">
                    {s.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}

      <section className="bg-white py-20 lg:py-28">
        <div className="container-x mx-auto max-w-3xl">
          {/* Job seekers land on these pages too: their answer and their guide come first, in a few lines. */}
          {jobSeeker && (
            <aside
              aria-labelledby="want-to-substitute"
              className="mb-14 rounded-2xl border border-teal-500/30 bg-teal-500/[0.05] p-6 lg:p-7"
            >
              <h2 id="want-to-substitute" className="text-lg font-semibold text-navy-950 sm:text-xl">
                {`Looking to substitute in ${stateOf(page.areaServed)} yourself?`}
              </h2>
              <p className="mt-2 leading-relaxed text-slate-ink">{linkifyPaths(jobSeeker)}</p>
              {candidateGuide && (
                <p className="mt-3">
                  <Link
                    href={`/${candidateGuide.slug}`}
                    className="font-semibold text-teal-700 underline underline-offset-2 transition-colors hover:text-navy-950"
                  >
                    {`How to become a substitute teacher in ${candidateGuide.state}, step by step`}
                  </Link>
                </p>
              )}
            </aside>
          )}
          {page.roles && page.roles.length > 0 && (
            <Reveal>
              <div className="mb-14">
                <h2 className="text-2xl font-semibold text-navy-950 sm:text-3xl">
                  Roles we help fill
                </h2>
                <ul className="mt-6 flex flex-wrap gap-2.5">
                  {page.roles.map((r) => (
                    <li
                      key={r}
                      className="rounded-full border border-cloud bg-mist px-4 py-2 text-sm font-medium text-navy-900"
                    >
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          )}
          <div className="space-y-12">
            {page.sections.map((s, i) => (
              <Reveal key={s.heading} delay={i * 0.05}>
                <div>
                  <h2 className="text-2xl font-semibold text-navy-950 sm:text-3xl">
                    {s.heading}
                  </h2>
                  {s.body.split("\n\n").map((para, j) => (
                    <p
                      key={j}
                      className="mt-4 text-lg leading-relaxed text-slate-ink"
                    >
                      {linkifyPaths(para)}
                    </p>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>

          {page.stateLinks && (
            <Reveal>
              <div className="mt-14 rounded-2xl border border-cloud bg-mist p-7 lg:p-8">
                <h2 className="text-2xl font-semibold text-navy-950 sm:text-3xl">
                  {page.stateLinks.heading}
                </h2>
                <p className="mt-3 text-lg leading-relaxed text-slate-ink">
                  {page.stateLinks.intro}
                </p>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {page.stateLinks.links.map((l) => (
                    <li key={l.slug}>
                      <Link
                        href={`/${l.slug}`}
                        className="group flex items-center justify-between gap-3 rounded-xl border border-cloud bg-white px-5 py-4 font-medium text-navy-950 transition hover:border-teal-500/40"
                      >
                        <span>{`${page.stateLinks?.linkPrefix ?? "Substitute teachers in"} ${l.label}`}</span>
                        <ArrowRight
                          className="size-4 shrink-0 text-teal-600 transition-transform group-hover:translate-x-0.5"
                          aria-hidden
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          )}

          {page.metroLinks && (
            <Reveal>
              <div className="mt-14 rounded-2xl border border-cloud bg-mist p-7 lg:p-8">
                <h2 className="text-2xl font-semibold text-navy-950 sm:text-3xl">
                  {page.metroLinks.heading}
                </h2>
                <p className="mt-3 text-lg leading-relaxed text-slate-ink">
                  {page.metroLinks.intro}
                </p>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {page.metroLinks.links.map((l, i) => (
                    // Index keys on purpose: keys are written into the page's inline data, and a key that
                    // looks like a path gets crawled as one.
                    <li key={`metro${i}`}>
                      <Link
                        href={`/${l.slug}`}
                        className="group flex items-center justify-between gap-3 rounded-xl border border-cloud bg-white px-5 py-4 font-medium text-navy-950 transition hover:border-teal-500/40"
                      >
                        <span>{`${page.metroLinks?.linkPrefix ?? "School staffing in"} ${l.label}`}</span>
                        <ArrowRight
                          className="size-4 shrink-0 text-teal-600 transition-transform group-hover:translate-x-0.5"
                          aria-hidden
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          )}

          {page.jobPlaces && localJobs.length > 0 && (
            <Reveal>
              <div className="mt-14 rounded-2xl border border-cloud bg-mist p-7 lg:p-8">
                <h2 className="text-2xl font-semibold text-navy-950 sm:text-3xl">
                  {`Current openings in ${page.jobPlaces.label}`}
                </h2>
                <p className="mt-3 text-lg leading-relaxed text-slate-ink">
                  These school roles are open on our job board now. A role leaves this list when it is filled.
                </p>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {localJobs.map((j, i) => (
                    <li key={`opening${i}`}>
                      <Link
                        href={`/jobs/${j.slug}`}
                        className="group flex items-center justify-between gap-3 rounded-xl border border-cloud bg-white px-5 py-4 font-medium text-navy-950 transition hover:border-teal-500/40"
                      >
                        <span>{`${j.title}, ${j.city}, ${j.region}`}</span>
                        <ArrowRight
                          className="size-4 shrink-0 text-teal-600 transition-transform group-hover:translate-x-0.5"
                          aria-hidden
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-slate-ink">
                  <Link href="/jobs" className="font-medium text-teal-700 underline underline-offset-2">
                    See every current opening
                  </Link>
                  .
                </p>
              </div>
            </Reveal>
          )}

          {candidateGuide && (
            <Reveal>
              <Link
                href={`/${candidateGuide.slug}`}
                className="group mt-14 block rounded-2xl border border-teal-500/30 bg-teal-500/[0.05] p-7 transition hover:border-teal-500/60"
              >
                <span className="block text-xl font-semibold text-navy-950 sm:text-2xl">
                  {`Want to become a substitute in ${candidateGuide.state}?`}
                </span>
                <span className="mt-2 block leading-relaxed text-slate-ink">
                  {`Our step-by-step guide covers ${candidateGuide.state}'s requirements, background checks and where to apply, from the state's own pages.`}
                </span>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700">
                  {`How to become a substitute teacher in ${candidateGuide.state}`}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                </span>
              </Link>
            </Reveal>
          )}

          {page.richHtml && (
            <Reveal>
              <div
                className="article-prose mt-14"
                dangerouslySetInnerHTML={{ __html: page.richHtml }}
              />
            </Reveal>
          )}

          {/* What we verify — concrete vetting checklist */}
          {page.verify && page.verify.length > 0 && (
            <Reveal>
              <div className="mt-14 rounded-2xl border border-cloud bg-mist p-7 lg:p-8">
                <h2
                  id="documents-before-day-one"
                  className="scroll-mt-24 text-xl font-semibold text-navy-950 sm:text-2xl"
                >
                  Documentation we coordinate for an approved start
                </h2>
                <p className="mt-3 text-slate-ink">
                  The exact list depends on the role, the state, and your
                  school’s own rules.
                </p>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {page.verify.map((v) => (
                    <li
                      key={v}
                      className="flex items-start gap-3 text-navy-900"
                    >
                      <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-teal-500/15">
                        <Check
                          className="size-3.5 text-teal-600"
                          strokeWidth={2.5}
                        />
                      </span>
                      <span className="text-sm leading-relaxed">{v}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          )}

          {/* Real client quote */}
          {page.quote && (
            <Reveal>
              <figure className="mt-14 border-l-2 border-teal-500 pl-6">
                <Quote
                  className="size-7 text-teal-500"
                  strokeWidth={1.5}
                  aria-hidden
                />
                <blockquote className="mt-3 text-lg leading-relaxed text-navy-900">
                  “{page.quote.text}”
                </blockquote>
                <figcaption className="mt-4 text-sm font-semibold text-slate-ink">
                  {page.quote.name} · {page.quote.role}
                </figcaption>
              </figure>
            </Reveal>
          )}
        </div>
      </section>

      {/* How an engagement works — concrete steps */}
      {page.steps && page.steps.length > 0 && (
        <section className="bg-mist py-20 lg:py-24">
          <div className="container-x">
            <h2 className="text-2xl font-semibold text-navy-950 sm:text-3xl">
              How an engagement works
            </h2>
            <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-cloud bg-cloud sm:grid-cols-2 lg:grid-cols-4">
              {page.steps.map((st) => (
                <div key={st.n} className="flex h-full flex-col bg-white p-7">
                  <span className="font-display text-4xl font-semibold text-teal-500/25">
                    {st.n}
                  </span>
                  <h3 className="mt-4 font-semibold text-navy-950">
                    {st.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-ink">
                    {st.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {(() => {
        // "Comparing agencies?" block: the alternatives hub and the four head-to-heads (src/lib/compare-pages.ts),
        // on the national hubs and on state and metro pages in the states listed there.
        const st = stateOf(page.areaServed);
        if (!COMPARE_LINK_HUBS.includes(page.slug) && !(st && COMPARE_LINK_STATES.includes(st))) return null;
        return (
          <section className="bg-white pb-6">
            <div className="container-x mx-auto max-w-3xl">
              <CompareLinks
                lead={stateCompareFor(st ?? undefined)?.href}
                heading={st ? `Comparing staffing agencies in ${st}?` : undefined}
                intro={
                  st
                    ? `How FocusedEDU compares with ESS, Kelly Education, Edustaff and Swing Education for ${st} schools, with every fact about them taken from their own websites.`
                    : undefined
                }
              />
            </div>
          </section>
        );
      })()}

      {(() => {
        // 2026 state ranking (src/lib/support-staff-ranking.ts): on substitute, paraprofessional and special education
        // pages in the ten states under the most pressure.
        if (!/^(substitute-teacher-staffing|paraprofessional-staffing|special-education-staffing)-/.test(page.slug)) return null;
        const r = rankingRowFor(stateOf(page.areaServed));
        if (!r || r.rank > 10) return null;
        const place = r.state === "District of Columbia" ? "Washington, DC" : r.state;
        return (
          <section className="bg-white pb-6">
            <div className="container-x mx-auto max-w-3xl">
              <Link
                href={RANKING_PATH}
                className="group block rounded-2xl border border-teal-500/30 bg-teal-500/[0.05] p-7 transition hover:border-teal-500/60"
              >
                <span className="text-xs font-semibold uppercase tracking-wide text-teal-700">2026 state ranking</span>
                <span className="mt-2 block text-xl font-semibold text-navy-950 sm:text-2xl">
                  {`${place} ranks No. ${r.rank} of ${RANKING.length} for pressure to fill substitute, paraprofessional and special education roles`}
                </span>
                <span className="mt-2 block leading-relaxed text-slate-ink">
                  Our ranking of all 50 states and DC from federal special education and pay data, with the method and every input.
                </span>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700">
                  See the ranking
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                </span>
              </Link>
            </div>
          </section>
        );
      })()}

      <ToolLinks state={stateOf(page.areaServed)} tone="white" caseload={CASELOAD_LINK_SLUGS.includes(page.slug)} />

      <FAQ eyebrow="FAQ" title="Common questions." items={page.faqs} />

      {/* Related services — internal linking for users + crawlers */}
      <section className="bg-mist py-20 lg:py-24">
        <div className="container-x">
          <h2 className="text-2xl font-semibold text-navy-950 sm:text-3xl">
            Related staffing services
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {page.related.map((r) => (
              <Link
                key={r.slug}
                href={r.href ?? `/${r.slug}`}
                className="group flex items-center justify-between gap-3 rounded-2xl border border-cloud bg-white p-5 transition hover:-translate-y-0.5 hover:border-teal-500/40 hover:shadow-[0_20px_40px_-24px_rgba(6,10,31,0.18)]"
              >
                <span className="font-medium text-navy-950">{r.label}</span>
                <ArrowRight
                  className="size-4 shrink-0 text-teal-600 transition-transform group-hover:translate-x-0.5"
                  aria-hidden
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Need staffing support for hard-to-fill roles?"
        body="Talk with Focused Staffing Group about the roles you need now and next. Or plan ahead, and build a stronger pipeline before an opening turns into an emergency."
        primary={edu.cta.primary}
        secondary={{ label: "Send a staffing request", href: "/request-staff" }}
        note="Responsive · Compliance-minded · Focused on hard-to-fill roles"
      />
    </>
  );
}
