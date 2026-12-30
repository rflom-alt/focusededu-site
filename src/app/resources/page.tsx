import { latestIssueWording } from "@/lib/briefing";
import type { Metadata } from "next";
import Link from "@/components/AppLink";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { LocationLinks, BuyerCta } from "@/components/sections/BuyerJourney";
import { edu } from "@/lib/content";
import { leadershipLinks } from "@/lib/guides";
import { guideSite } from "@/lib/guides/site";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
export const metadata: Metadata = {
  title: "School Staffing Guides & Resources",
  description:
    "Practical guides to staffing roles, costs, vendor selection, and onboarding from FocusedEDU. Separate resources for hiring teams and professionals.",
  alternates: { canonical: "/resources" },
  openGraph: {
    title: "School Staffing Guides & Resources",
    description:
      "Practical guides to staffing roles, costs, vendor selection, and onboarding from FocusedEDU. Separate resources for hiring teams and professionals.",
    url: "/resources",
    type: "website",
    // Declaring openGraph replaces the inherited object, which drops the
    // root file-based image unless it is named here.
    images: ["/opengraph-image"],
  },
};
const guides = [
  [
    "School staffing costs",
    "See which details shape a staffing quote.",
    "/education-staffing-agency-cost",
  ],
  [
    "Special education staffing",
    "Plan around the role, the setting, the caseload and what the job requires.",
    "/special-education-staffing",
  ],
  [
    "Choosing a staffing vendor",
    "Questions to ask when you look at a school staffing partner.",
    "/school-district-staffing-vendor",
  ],
  [
    "School references",
    "Read signed letters from school leaders.",
    "/references",
  ],
  [
    "School partnerships",
    "Read the case studies from our school partners.",
    "/case-studies",
  ],
  [
    "Workforce research",
    "Read the K\u201312 staffing workforce report and its sources.",
    "/resources/2026-k12-staffing-report",
  ],
  [
    "2026 state ranking",
    "Where schools struggle most to fill substitute, paraprofessional and special education roles, all 50 states and DC.",
    "/resources/state-ranking-substitute-paraprofessional-special-education-2026",
  ],
];
export default function ResourcesPage() {
  return (
    <>
      <BreadcrumbJsonLd trail={[["Resources", "/resources"]]} />
      <PageHero
        eyebrow="Staffing resources"
        title="Make your next staffing decision with better information."
        subtitle="See the questions to ask, the details to have ready, and the ways you can staff your team."
      >
        <Button href="#leadership">Leadership guides</Button>
        <Button href="#hiring-teams" variant="ghost">
          For hiring teams
        </Button>
        <Button href="#professionals" variant="ghost">
          For professionals
        </Button>
      </PageHero>
      <section id="leadership" className="scroll-mt-24 bg-white py-16">
        <div className="container-x">
          <h2 className="max-w-3xl text-3xl font-semibold text-navy-950">
            {guideSite.hubHeading}
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-slate-ink">{guideSite.hubSub}</p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {leadershipLinks.map((g) => (
              <Link
                key={g.title}
                href={g.href}
                className="rounded-2xl border border-cloud bg-mist p-7 transition hover:border-teal-600"
              >
                <h3 className="text-xl font-semibold text-navy-950">{g.title}</h3>
                <p className="mt-3 text-slate-ink">{g.body}</p>
                <span className="mt-5 block font-semibold text-teal-700">
                  Read the guide →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section id="tuesday-brief" className="scroll-mt-24 bg-white py-16">
        <div className="container-x">
          <Link href="/briefing" className="block rounded-2xl bg-navy-950 p-8 text-white transition hover:bg-navy-900 sm:p-10">
            <span className="block text-sm font-bold uppercase tracking-[0.16em] text-teal-300">Every Tuesday</span>
            <h2 className="mt-2 text-3xl font-semibold">The Tuesday Brief</h2>
            <p className="mt-3 max-w-2xl text-lg text-white/85">Three things for school HR and principals each week: a rule that changed, a date to plan around and a number from a published source. Each with its source and one thing to do.</p>
            <span className="mt-5 block font-semibold text-teal-300">{latestIssueWording().read} →</span>
          </Link>
        </div>
      </section>
      <section id="free-tools" className="scroll-mt-24 bg-mist py-16">
        <div className="container-x">
          <h2 className="text-3xl font-semibold text-navy-950">Free tools</h2>
          <p className="mt-4 max-w-2xl text-lg text-slate-ink">Type your own numbers and get an answer on the page, with the arithmetic and the sources shown. All of them, with The Tuesday Brief, are on <Link href="/tools" className="font-semibold text-teal-700 underline underline-offset-2">tools for school leaders</Link>.</p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {[
              ["What a vacancy costs a school each week", "Class periods, staff hours and IEP minutes an open seat takes each week, with the federal and state rules.", "/tools/vacancy-cost-per-week"],
              ["Substitute coverage grader", "A grade from A to F for one month of your substitute numbers, and the two changes that lift it most.", "/tools/substitute-coverage-grader"],
              ["Substitute teacher request form and tracker", "A request form and a teacher absence form to print, email or text, and an Excel tracker that works out your fill rate.", "/tools/substitute-teacher-request-form"],
              ["How many therapists does your caseload need?", "Weekly IEP minutes turned into full-time speech, OT, PT, counseling or psychology providers, with state caseload limits.", "/tools/therapist-caseload-calculator"],
            ].map(([title, body, href]) => (
              <Link key={href} href={href} className="rounded-2xl border border-cloud bg-white p-7 transition hover:border-teal-600">
                <h3 className="text-xl font-semibold text-navy-950">{title}</h3>
                <p className="mt-3 text-slate-ink">{body}</p>
                <span className="mt-5 block font-semibold text-teal-700">Use the tool →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section id="hiring-teams" className="bg-mist py-16">
        <div className="container-x">
          <h2 className="text-3xl font-semibold text-navy-950">
            Guides for hiring teams
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {guides.map(([title, body, href]) => (
              <Link
                key={title}
                href={href}
                className="rounded-2xl border border-cloud bg-white p-7 hover:border-teal-600"
              >
                <h3 className="text-xl font-semibold text-navy-950">{title}</h3>
                <p className="mt-3 text-slate-ink">{body}</p>
                <span className="mt-5 block font-semibold text-teal-700">
                  Read the guide →
                </span>
              </Link>
            ))}
          </div>
          <Link
            href="/blog"
            className="mt-8 inline-flex font-semibold text-teal-700 underline underline-offset-4"
          >
            Browse all articles
          </Link>
        </div>
      </section>
      <LocationLinks />
      <section id="professionals" className="bg-white py-16">
        <div className="container-x">
          <h2 className="text-3xl font-semibold text-navy-950">
            Your next role starts here.
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-slate-ink">
            See open jobs, join our talent network, or learn how to apply.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href={edu.jobBoard}>View open roles</Button>
            <Button href={edu.submitResume} variant="outline">
              Join the talent network
            </Button>
            <Button href="/candidates" variant="outline">
              How to apply
            </Button>
          </div>
        </div>
      </section>
      <BuyerCta />
    </>
  );
}
