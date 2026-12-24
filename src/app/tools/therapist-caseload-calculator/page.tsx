import type { Metadata } from "next";
import Link from "@/components/AppLink";
import { PageHero } from "@/components/ui/PageHero";
import { CaseloadTool } from "@/components/tools/CaseloadTool";
import { Crumbs, DirectAnswer, Faq, LastChecked, NextStep, NoScriptNote, Section, Siblings, Sources, ToolSchema, type Qa, type Source } from "@/components/tools/ToolPage";
import { STATE_RULES, citesOf } from "@/lib/tools/caseload";

const PATH = "/tools/therapist-caseload-calculator";
const NAME = "How many therapists does your caseload need?";
const DESCRIPTION =
  "Turn weekly IEP minutes into the full-time speech, OT, PT, counseling or psychology staff you need, the gap you have now and your state's caseload limit.";

export const metadata: Metadata = {
  title: "How Many Therapists Does Your Caseload Need? Calculator",
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: NAME, description: DESCRIPTION, url: PATH, type: "website" },
};

const FAQS: Qa[] = [
  {
    q: "How do I work out how many speech-language pathologists my district needs?",
    a: "Add up the weekly individual minutes in the IEPs. Add the group minutes divided by the students in a group. That is the provider time you need. Divide it by the hours one provider has left for services after evaluations, paperwork, meetings and travel. The answer is the number of full-time providers.",
  },
  {
    q: "Why are group minutes divided by the group size?",
    a: "One provider sees the whole group at once. Three students with 30 group minutes each have 90 minutes in their IEPs, but the session takes the provider 30 minutes.",
  },
  {
    q: "What is the caseload limit for a school speech-language pathologist?",
    a: "It depends on the state. The limit is 65 in Pennsylvania (itinerant support), New York and Kentucky (five-day week), 60 in Illinois, Michigan and South Carolina, 68 in Virginia (itinerant), 50 in Nevada, which allows 10% more without approval, and 80 school-age students with disabilities in Ohio. The special education regulations of New Jersey and Maryland set no number.",
  },
  {
    q: "Is there a limit for occupational or physical therapists?",
    a: "Ohio sets one: 50 school-age or 40 preschool students with disabilities for each. The rules we read in the other states on this page give no caseload number for occupational or physical therapy.",
  },
  {
    q: "Does a national group recommend a caseload number?",
    a: "Not for speech. The American Speech-Language-Hearing Association says it does not recommend a specific caseload number and asks schools to plan by workload. For school psychology, the National Association of School Psychologists recommends one psychologist for every 500 students enrolled. That ratio counts all students, not only those with IEPs.",
  },
  {
    q: "We are under the state limit. Can we still be short?",
    a: "Yes. A limit counts students, not minutes. Forty students with long individual sessions can take more hours than sixty students seen in groups. Compare both numbers and plan for the larger one.",
  },
  {
    q: "What if our IEPs list minutes by the month?",
    a: "Divide the monthly minutes by the school weeks in that month, then add them up. Do the same for any service written by the quarter.",
  },
  {
    q: "Does the tool send my numbers anywhere?",
    a: "No. The sums run in your browser, and nothing you type is sent or stored.",
  },
];

const SOURCES: Source[] = [
  ...STATE_RULES.flatMap((s) => citesOf(s).map((c) => ({ name: `${s.name}: ${c.source}`, url: c.url, what: "Read 24 December 2026." }))),
  {
    name: "34 CFR 300.323, when IEPs must be in effect",
    url: "https://www.ecfr.gov/current/title-34/section-300.323",
    what: "Services must be made available to the child as the IEP says. Read 24 December 2026.",
  },
  {
    name: "34 CFR 300.320, what an IEP contains",
    url: "https://www.ecfr.gov/current/title-34/section-300.320",
    what: "An IEP states how often, where and for how long each service is given. Read 24 December 2026.",
  },
  {
    name: "American Speech-Language-Hearing Association, Caseload and Workload",
    url: "https://www.asha.org/practice-portal/professional-issues/caseload-and-workload/",
    what: "No recommended caseload number, and why it favors workload. Read 24 December 2026.",
  },
  {
    name: "National Association of School Psychologists, shortages dashboard",
    url: "https://www.nasponline.org/about-school-psychology/shortages-dashboard-and-workforce-information",
    what: "The recommended ratio of 500 students to one school psychologist. Read 24 December 2026.",
  },
];

export default function CaseloadPage() {
  return (
    <>
      <ToolSchema path={PATH} name={NAME} description={DESCRIPTION} faqs={FAQS} />
      <PageHero
        eyebrow="Free tool for special education directors"
        title={NAME}
        subtitle="Divide the weekly service hours in your IEPs by the hours one provider has left for services. The answer is the full-time providers you need."
      >
        <a href="#tool" className="mt-8 inline-flex h-12 items-center rounded-full bg-teal-500 px-6 font-semibold text-navy-950 hover:bg-teal-400">
          Work out your number
        </a>
      </PageHero>
      <Crumbs name={NAME} />
      <DirectAnswer question="How many therapists does a school caseload need?">
        Add up the weekly individual minutes. Add the group minutes divided by the students in a group. Then divide by the time one provider has for services. For example, 50 service hours a week and 22.5 open hours for each provider means 2.22 full-time providers.
      </DirectAnswer>
      <section className="bg-mist py-12 lg:py-16">
        <div className="container-x">
          <NoScriptNote />
          <CaseloadTool />
        </div>
      </section>

      <Section id="how-h" title="How the tool works it out">
        <p>Work out one service at a time. Speech minutes and occupational therapy minutes need different providers, so run the tool once for each. The result uses only the numbers you type. The numbers it opens with are an example, not a standard.</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <strong>Service hours a week</strong>{" "}= (individual minutes + group minutes ÷ students in a group) ÷ 60.
          </li>
          <li>
            <strong>Open hours for one provider</strong>{" "}= hours in the week, less the share for evaluations, paperwork, meetings and travel.
          </li>
          <li>
            <strong>Providers needed</strong>{" "}= service hours ÷ open hours for one provider.
          </li>
          <li>
            <strong>Hours not covered</strong>{" "}= service hours, less the open hours of the providers you have now.
          </li>
          <li>
            <strong>State limit check</strong>{" "}= students on the caseload ÷ the state&rsquo;s limit, rounded up.
          </li>
        </ul>
        <p>Not sure of the share for other work? Ask your providers to log one normal week, then use that number.</p>
      </Section>

      <Section id="example-h" title="A worked example" tint>
        <p>
          A Pennsylvania district has 90 students in itinerant speech and language support. Their IEPs add up to 1,800 individual minutes and 3,600 group minutes a week, in groups of three. A provider&rsquo;s week is 37.5 hours, and 40% goes to other work. The district has 1.5 providers.
        </p>
        <ul className="list-disc space-y-2 pl-6">
          <li>1,800 + (3,600 ÷ 3) = 3,000 minutes, which is <strong>50 service hours a week</strong>.</li>
          <li>37.5 hours less 40% = <strong>22.5 open hours</strong>{" "}for each provider.</li>
          <li>50 ÷ 22.5 = <strong>2.22 full-time providers needed</strong>. The district is 0.72 short.</li>
          <li>1.5 providers cover 33.75 hours, so <strong>16.25 hours a week are not covered</strong>.</li>
          <li>At 65 students each, 90 students need <strong>at least 2 speech-language pathologists</strong>, if each works full time.</li>
        </ul>
      </Section>

      <Section id="states-h" title="Caseload limits by state">
        <p>These are the states whose rules we have read. A limit is the most students allowed, not a target.</p>
        <ul className="divide-y divide-cloud border-y border-cloud">
          {STATE_RULES.map((s) => (
            <li key={s.key} className="py-4">
              <h3 className="font-semibold text-navy-950">{s.name}</h3>
              <p className="mt-1">
                {s.rule}{" "}
                {citesOf(s).map((c, i) => (
                  <span key={c.url}>
                    {i > 0 && " and "}
                    <a href={c.url} target="_blank" rel="noopener noreferrer">
                      {c.source}
                    </a>
                  </span>
                ))}
              </p>
            </li>
          ))}
        </ul>
        <p>
          Federal law sets no number here. It says each IEP must state how often and how long a service is given, and that the service must be made available as the IEP says.
        </p>
      </Section>

      <Section id="src-h" title="Where every rule comes from" tint>
        <Sources items={SOURCES} />
        <LastChecked date="24 December 2026" />
      </Section>

      <Section id="faq-h" title="Questions special education directors ask">
        <Faq items={FAQS} />
        <p>
          Is one seat already open? See <Link href="/tools/vacancy-cost-per-week">what a vacancy costs a school each week</Link>.
        </p>
      </Section>

      <Siblings current={PATH} />
      <NextStep line="Short on speech, OT, PT or school psychology hours? See how we staff related services." to={{ href: "/related-services-staffing", label: "Related services staffing" }} />
    </>
  );
}
