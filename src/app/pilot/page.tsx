import type { Metadata } from "next";
import Link from "@/components/AppLink";
import { edu } from "@/lib/content";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/seo/JsonLd";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";

// The pilot (2026-12-22): step 4 of FocusedEDU's offer ladder (fsg-console clients/ladder.json), between the staffing
// call and the full agreement. The letter itself is the "pilot-role" template in Mission Control, Documents, Signing.
// If a term changes there, change it here.

const TITLE = "A 30-Day School Staffing Pilot: One Role, One Page";
const DESCRIPTION = "Start with one school role, or one building's substitute coverage, for thirty working days. One-page letter, your standard rate, and a review call on day 25.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/pilot" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/pilot", type: "website", images: ["/opengraph-image"] },
};

const TERMS: [string, string][] = [
  ["What it covers", "One named role, such as a special education teacher or a paraprofessional. Or day-to-day substitute coverage for one building."],
  ["How long", "Thirty working days, about six school weeks, counted from the first day the person works. Days your school is closed do not count."],
  ["The rate", "The same hourly rate you would pay under a full agreement, written in the letter. There is no charge for the pilot itself."],
  ["The paper", "One page, signed online, in place of the full agreement. The full agreement comes only if you continue."],
  ["The end", "It ends by itself on day 30. Nothing renews."],
];

const RESULTS: [string, string][] = [
  ["The person starts on time", "Within the number of days we agree in the letter, counted from the day you choose them."],
  ["They are still there on day 30", "The same person, or a replacement you accepted, is in the room on the last day."],
  ["Hours are approved on time every week", "So your business office pays an invoice it has already checked."],
];

const DAYS: [string, string, string][] = [
  ["Before day 1", "The letter and the person", "We agree the three results and sign one page. You meet the people we put forward and choose one. We confirm every clearance the role needs."],
  ["Day 1", "The person starts", "They know your site rules and who to ask for at the door. We check in with you both during the first week."],
  ["Every week", "Hours approved, invoice sent", "Hours are recorded online. Your approver checks them once a week, and the invoice matches what was approved."],
  ["Day 25", "The review call", "Thirty minutes. We read back the three results and you choose: continue, add roles, or stop."],
  ["Day 30", "The pilot ends", "It ends by itself. If you chose to continue, the full agreement takes over and the person stays. If you chose to stop, there is nothing to cancel."],
];

const OURS = [
  "Recruit and screen for the role, and put forward people for you to meet.",
  "Confirm the certificates and clearances your state and your school ask for before the first day.",
  "Check in during the first week, and offer a replacement if the match is not right.",
  "Bring the three results to the call on day 25, good or bad.",
];

const YOURS = [
  "Choose the role, or the building.",
  "Meet the candidates and pick one.",
  "Name one person to approve hours each week.",
  "Tell us your site rules and who greets the person on the first day.",
];

const FAQS = [
  { q: "Can a district start with one role before signing a full agreement?", a: "Yes. The pilot covers one role, or one building's substitute coverage, for thirty working days under a one-page letter. The full agreement comes only if you continue." },
  { q: "What does the pilot cost?", a: "You pay the hourly rate for the hours worked, the same rate as under a full agreement. There is no setup charge and no charge for the pilot." },
  { q: "What if the person is not the right match?", a: "Tell us and we offer a replacement. The thirty days pick up where they stopped." },
  { q: "Can we hire the person ourselves?", a: "Yes. Hiring someone onto your own staff is free after 800 hours worked. The letter says what applies before then." },
  { q: "Does the pilot turn into a contract if we do nothing?", a: "No. It ends on day 30 unless you choose to continue." },
  { q: "Which roles can we start with?", a: "Substitutes, special education teachers, paraprofessionals, therapists and other school roles. If you are not sure which to pick, start with the one that has been open longest." },
];

export default function PilotPage() {
  return (
    <>
      <BreadcrumbJsonLd trail={[["The thirty-day pilot", "/pilot"]]} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
      <PageHero eyebrow="The FocusedEDU pilot" title="One role. Thirty working days." subtitle={"Start with one open role, or day-to-day coverage for one building. We write down what a good result is before it starts. On day 25 you decide whether to go on."}>
        <Button href="/book-a-call">Book a staffing call</Button>
        <Button href="/request-staff" variant="ghost" className="border border-white/25">
          Send us the role
        </Button>
      </PageHero>

      <section aria-labelledby="terms-h" className="bg-white py-16 lg:py-20">
        <div className="container-x">
          <h2 id="terms-h" className="max-w-2xl text-3xl font-semibold text-navy-950 sm:text-4xl">
            The whole pilot, on one page
          </h2>
          <dl className="mt-10 divide-y divide-cloud border-y border-cloud">
            {TERMS.map(([k, v]) => (
              <div key={k} className="grid gap-2 py-6 md:grid-cols-[14rem_1fr] md:gap-8">
                <dt className="font-display text-xl font-semibold text-navy-950">{k}</dt>
                <dd className="max-w-2xl text-lg leading-relaxed text-slate-ink">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="results-h" className="bg-mist py-16 lg:py-20">
        <div className="container-x">
          <h2 id="results-h" className="max-w-2xl text-3xl font-semibold text-navy-950 sm:text-4xl">
            What a good result is, written down first
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-ink">
            These three lines go in the letter before anyone starts, with your numbers in them. On day 25 we read them back together.
          </p>
          <ol className="mt-10 grid gap-5 md:grid-cols-3">
            {RESULTS.map(([h, p], i) => (
              <li key={h} className="rounded-2xl border border-cloud bg-white p-7">
                <span aria-hidden className="font-display text-2xl font-semibold text-teal-700">{i + 1}</span>
                <h3 className="mt-3 text-xl font-semibold text-navy-950">{h}</h3>
                <p className="mt-3 text-base leading-relaxed text-slate-ink">{p}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="days-h" className="bg-white py-16 lg:py-20">
        <div className="container-x">
          <h2 id="days-h" className="max-w-2xl text-3xl font-semibold text-navy-950 sm:text-4xl">
            How the thirty days run
          </h2>
          <ol className="mt-10 space-y-8">
            {DAYS.map(([when, h, p]) => (
              <li key={when} className="grid gap-2 md:grid-cols-[14rem_1fr] md:gap-8">
                <p className="text-base font-semibold text-teal-700">{when}</p>
                <div className="max-w-2xl">
                  <h3 className="text-xl font-semibold text-navy-950">{h}</h3>
                  <p className="mt-2 text-lg leading-relaxed text-slate-ink">{p}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="sides-h" className="bg-mist py-16 lg:py-20">
        <div className="container-x">
          <h2 id="sides-h" className="max-w-2xl text-3xl font-semibold text-navy-950 sm:text-4xl">
            Who does what
          </h2>
          <div className="mt-10 grid gap-10 md:grid-cols-2">
            {([["What we do", OURS], ["What you do", YOURS]] as [string, string[]][]).map(([h, items]) => (
              <div key={h}>
                <h3 className="text-xl font-semibold text-navy-950">{h}</h3>
                <ul className="mt-5 space-y-4 text-lg leading-relaxed text-slate-ink">
                  {items.map((x) => (
                    <li key={x} className="border-t border-cloud pt-4">{x}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="faq-h" className="bg-white py-16 lg:py-20">
        <div className="container-x">
          <h2 id="faq-h" className="max-w-2xl text-3xl font-semibold text-navy-950 sm:text-4xl">
            Questions about the pilot
          </h2>
          <dl className="mt-10 grid gap-x-12 gap-y-9 md:grid-cols-2">
            {FAQS.map((f) => (
              <div key={f.q}>
                <dt className="text-xl font-semibold text-navy-950">{f.q}</dt>
                <dd className="mt-3 text-lg leading-relaxed text-slate-ink">{f.a}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-10 max-w-2xl text-lg leading-relaxed text-slate-ink">
            Still working out the need? <Link href="/tools/vacancy-cost-per-week" className="font-semibold text-teal-700 underline underline-offset-2">See what an open seat costs your school each week</Link>.
          </p>
        </div>
      </section>

      <section className="bg-navy-950 py-16 lg:py-20">
        <div className="container-x">
          <h2 className="max-w-2xl text-3xl font-semibold text-white sm:text-4xl">Which role would you start with?</h2>
          <p className="mt-5 max-w-2xl text-lg text-white/75">
            Tell us on a 30-minute call, and we send you the one-page letter with your role and dates in it.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/book-a-call">Book a staffing call</Button>
            <Button href="/request-staff" variant="ghost" className="border border-white/25">
              Send us the role
            </Button>
          </div>
          <p className="mt-6 text-base text-white/75">
            Or call{" "}
            <a href={edu.contact.phoneHref} className="font-semibold text-white underline underline-offset-4">
              {edu.contact.phone}
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
