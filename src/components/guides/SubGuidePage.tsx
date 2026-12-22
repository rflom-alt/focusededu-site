import Link from "@/components/AppLink";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { FAQ } from "@/components/sections/FAQ";
import { JsonLd } from "@/components/seo/JsonLd";
import { linkifyPaths } from "@/components/seo/LinkifyPaths";
import { edu } from "@/lib/content";
import {
  CHECKED,
  CHECKED_LABEL,
  HUB_SLUG,
  subGuideHub,
  subGuides,
  type SubGuide,
} from "@/lib/sub-guides";

const SITE = "https://www.focusedu-staffing.com";
const PHOTO = "/photography/classroom-lesson.jpg";
const plain = (t: string) => t.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: plain(f.a) },
    })),
  };
}

function crumbs(items: [string, string][]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: `${SITE}${path}`,
    })),
  };
}

/** The candidate call to action, shared by every guide. */
function WorkWithUs({ state }: { state?: string }) {
  return (
    <div className="mt-14 rounded-2xl border border-teal-500/30 bg-teal-500/[0.05] p-7 lg:p-8">
      <h2 id="substitute-with-focusededu" className="scroll-mt-24 text-2xl font-semibold text-navy-950 sm:text-3xl">
        {state ? `Substitute with FocusedEDU in ${state}` : "Substitute with FocusedEDU"}
      </h2>
      <p className="mt-4 text-lg leading-relaxed text-slate-ink">
        FocusedEDU places substitutes with partner schools as independent contractors. Subs are paid weekly, every
        Friday, by direct deposit, Cash App or check, and pick up and swap shifts in a mobile app. Our team walks you through
        each clearance and credential step for the state you work in. Long-term subs who prove out in a building can
        be hired onto the school&apos;s own staff.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button href={edu.submitResume} variant="primary" size="lg">
          Join our talent network
        </Button>
        <Button href="/jobs" variant="ghost" size="lg" className="border border-cloud">
          See open school jobs
        </Button>
      </div>
      <p className="mt-4 text-sm text-slate-ink">
        Openings change week to week. More on working with us on our{" "}
        <Link href="/candidates" className="font-medium text-teal-700 underline underline-offset-2">
          page for job seekers
        </Link>
        .
      </p>
    </div>
  );
}

function Sources({ sources }: { sources: { label: string; url: string }[] }) {
  return (
    <div className="mt-14 border-t border-cloud pt-8">
      <h2 className="text-xl font-semibold text-navy-950">Sources</h2>
      <p className="mt-2 text-sm text-slate-ink">
        {`Every requirement above comes from these official pages, read on ${CHECKED_LABEL}. States change their rules; confirm with the agency or the hiring district before you apply.`}
      </p>
      <ul className="mt-4 space-y-2 text-sm">
        {sources.map((s, i) => (
          <li key={`src${i}`}>
            <a href={s.url} rel="noopener" target="_blank" className="text-teal-700 underline underline-offset-2">
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SubGuideView({ guide }: { guide: SubGuide }) {
  const url = `${SITE}/${guide.slug}`;
  const title = `How to Become a Substitute Teacher in ${guide.state}`;
  const howTo = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: title,
    description: plain(guide.answer),
    url,
    step: guide.steps.map((st, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: st.title,
      text: plain(st.body),
      url: `${url}#step-${i + 1}`,
    })),
  };
  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description: guide.metaDescription,
    url,
    dateModified: CHECKED,
    author: { "@type": "Organization", name: "FocusedEDU Staffing Group", url: SITE },
    publisher: { "@id": `${SITE}/#organization` },
    about: { "@type": "Place", name: guide.state },
  };
  const others = subGuides.filter((x) => x.slug !== guide.slug);

  return (
    <>
      <JsonLd data={faqSchema(guide.faqs)} />
      <JsonLd data={howTo} />
      <JsonLd data={article} />
      <JsonLd
        data={crumbs([
          ["Home", "/"],
          ["How to Become a Substitute Teacher", `/${HUB_SLUG}`],
          [guide.state, `/${guide.slug}`],
        ])}
      />

      <PageHero
        eyebrow={`For substitutes · ${guide.state}`}
        title={title}
        subtitle={`Requirements, background checks and the application steps, from ${guide.state}'s own education agency and rules. Last checked ${CHECKED_LABEL}.`}
        photo={PHOTO}
        photoAlt={`A substitute teacher leading a class in ${guide.state}`}
      >
        <Button href={edu.submitResume} variant="primary" size="lg">
          Apply to substitute
        </Button>
        <Button href="/jobs" variant="ghost" size="lg" className="border border-white/25 hover:bg-white/5">
          See open jobs
        </Button>
      </PageHero>

      <section className="bg-white py-16 lg:py-24">
        <div className="container-x mx-auto max-w-3xl">
          <h2 className="text-2xl font-semibold text-navy-950 sm:text-3xl">The short answer</h2>
          <p className="mt-4 text-lg leading-relaxed text-slate-ink">{linkifyPaths(guide.answer)}</p>

          <h2 className="mt-14 text-2xl font-semibold text-navy-950 sm:text-3xl">
            {`${guide.state} substitute teacher requirements at a glance`}
          </h2>
          <div className="mt-6 overflow-hidden rounded-2xl border border-cloud">
            <table className="w-full text-left text-sm sm:text-base">
              <tbody className="divide-y divide-cloud">
                {guide.glance.map((r, i) => (
                  <tr key={`row${i}`} className="align-top">
                    <th scope="row" className="w-1/3 bg-mist px-4 py-3 font-semibold text-navy-950">
                      {r.label}
                    </th>
                    <td className="px-4 py-3 leading-relaxed text-slate-ink">{linkifyPaths(r.value)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className="mt-14 text-2xl font-semibold text-navy-950 sm:text-3xl">
            {`How to become a substitute teacher in ${guide.state}, step by step`}
          </h2>
          <ol className="mt-6 space-y-6">
            {guide.steps.map((st, i) => (
              <li key={`step${i}`} id={`step-${i + 1}`} className="flex scroll-mt-24 gap-4">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-teal-500/15 font-semibold text-teal-700">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-navy-950">{st.title}</h3>
                  <p className="mt-1 leading-relaxed text-slate-ink">{linkifyPaths(st.body)}</p>
                </div>
              </li>
            ))}
          </ol>

          {guide.sections.map((sec) => (
            <div key={sec.heading} className="mt-14">
              <h2 className="text-2xl font-semibold text-navy-950 sm:text-3xl">{sec.heading}</h2>
              <p className="mt-4 text-lg leading-relaxed text-slate-ink">{linkifyPaths(sec.body)}</p>
            </div>
          ))}

          <WorkWithUs state={guide.state} />

          <p className="mt-10 text-slate-ink">
            Run a school in {guide.state}? See{" "}
            <Link href={`/${guide.staffingSlug}`} className="font-medium text-teal-700 underline underline-offset-2">
              {`substitute teacher staffing in ${guide.state}`}
            </Link>
            .
          </p>

          <Sources sources={guide.sources} />
        </div>
      </section>

      <FAQ eyebrow="FAQ" title={`Becoming a substitute in ${guide.state}: common questions.`} items={guide.faqs} />

      <section className="bg-mist py-16 lg:py-20">
        <div className="container-x">
          <h2 className="text-2xl font-semibold text-navy-950 sm:text-3xl">Other states</h2>
          <p className="mt-3 text-slate-ink">
            <Link href={`/${HUB_SLUG}`} className="font-medium text-teal-700 underline underline-offset-2">
              Substitute teacher requirements by state
            </Link>{" "}
            compares all of them.
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((o) => (
              <li key={o.slug}>
                <Link
                  href={`/${o.slug}`}
                  className="group flex items-center justify-between gap-3 rounded-xl border border-cloud bg-white px-5 py-4 font-medium text-navy-950 transition hover:border-teal-500/40"
                >
                  <span>{`Become a substitute in ${o.state}`}</span>
                  <ArrowRight className="size-4 shrink-0 text-teal-600" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

export function SubGuideHubView() {
  const faqs = [
    {
      q: "What do you need to become a substitute teacher?",
      a: "It depends on the state. Most require at least a high school diploma, some college credit or a bachelor's degree, plus a fingerprint background check. Some states license substitutes directly; others leave qualifications to each district.",
    },
    {
      q: "Can you be a substitute teacher without a degree?",
      a: "In many states, yes. Indiana, Alabama, Arkansas and Florida set a high school diploma as the state minimum; Kansas and Kentucky have emergency routes for people without a degree; and Oregon's District Substitute license has no degree minimum. Districts can set a higher bar.",
    },
    {
      q: "Can you substitute through an agency?",
      a: "Yes, where the district uses one. You still meet the state's requirements. FocusedEDU places substitutes with partner schools as independent contractors and pays weekly every Friday.",
    },
  ];
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd
        data={crumbs([
          ["Home", "/"],
          ["How to Become a Substitute Teacher", `/${HUB_SLUG}`],
        ])}
      />
      <PageHero
        eyebrow="For substitutes"
        title={subGuideHub.h1}
        subtitle={`State-by-state requirements, from each state's own education agency and rules. Last checked ${CHECKED_LABEL}.`}
        photo={PHOTO}
        photoAlt="A substitute teacher at the front of a classroom"
      >
        <Button href={edu.submitResume} variant="primary" size="lg">
          Apply to substitute
        </Button>
        <Button href="/jobs" variant="ghost" size="lg" className="border border-white/25 hover:bg-white/5">
          See open jobs
        </Button>
      </PageHero>

      <section className="bg-white py-16 lg:py-24">
        <div className="container-x mx-auto max-w-4xl">
          <h2 className="text-2xl font-semibold text-navy-950 sm:text-3xl">The short answer</h2>
          <p className="mt-4 text-lg leading-relaxed text-slate-ink">{subGuideHub.answer}</p>

          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {subGuideHub.groups.map((gr) => (
              <div key={gr.heading} className="rounded-2xl border border-cloud bg-mist p-6">
                <h3 className="font-semibold text-navy-950">{gr.heading}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-ink">{gr.body}</p>
              </div>
            ))}
          </div>

          <h2 className="mt-14 text-2xl font-semibold text-navy-950 sm:text-3xl">Substitute teacher requirements by state</h2>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-cloud">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead className="bg-mist text-navy-950">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">State</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Credential</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Minimum education</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cloud">
                {subGuides.map((x) => (
                  <tr key={x.slug} className="align-top">
                    <th scope="row" className="px-4 py-3 font-semibold">
                      <Link href={`/${x.slug}`} className="text-teal-700 underline underline-offset-2">
                        {x.state}
                      </Link>
                    </th>
                    <td className="px-4 py-3 text-slate-ink">{x.credential}</td>
                    <td className="px-4 py-3 text-slate-ink">{x.minEducation}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <WorkWithUs />

          <p className="mt-10 text-slate-ink">
            Hiring substitutes for a school? See{" "}
            <Link href="/substitute-teacher-staffing" className="font-medium text-teal-700 underline underline-offset-2">
              substitute teacher staffing for K-12 schools
            </Link>
            .
          </p>
        </div>
      </section>

      <FAQ eyebrow="FAQ" title="Becoming a substitute teacher: common questions." items={faqs} />
    </>
  );
}
