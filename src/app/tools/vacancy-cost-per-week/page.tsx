import type { Metadata } from "next";
import Link from "@/components/AppLink";
import { PageHero } from "@/components/ui/PageHero";
import { VacancyTool } from "@/components/tools/VacancyTool";
import { Crumbs, DirectAnswer, Faq, LastChecked, NextStep, NoScriptNote, Section, Siblings, Sources, ToolSchema, type Qa, type Source } from "@/components/tools/ToolPage";

const PATH = "/tools/vacancy-cost-per-week";
const NAME = "What a vacancy costs a school each week";
const DESCRIPTION =
  "What does an open teaching or special education seat cost your school each week? Type the role and how you cover it. See class periods, staff hours and IEP minutes, with sources.";

export const metadata: Metadata = {
  title: "What a Teacher Vacancy Costs a School Each Week: Free Calculator",
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: NAME, description: DESCRIPTION, url: PATH, type: "website" },
};

const FAQS: Qa[] = [
  {
    q: "What does an open teaching seat cost a school each week?",
    a: "First it costs time. A teacher with five periods a day leaves 25 class periods a week for someone else to cover. If other teachers give up 45-minute planning periods, that is almost 19 hours of their week. Then it costs money: substitute pay, coverage pay, or the hours of the staff who step in.",
  },
  {
    q: "Are IEP minutes owed when a special education seat is empty?",
    a: "Federal law says a school must give special education and related services as each IEP says (34 CFR 300.323). The IEP lists how often and how long each service is given (34 CFR 300.320). Staff who give the service must meet the state's rules for it (34 CFR 300.156). When minutes are missed, the IEP team decides whether to make them up.",
  },
  {
    q: "How long can one substitute stay in the same seat?",
    a: "It depends on the state. In Pennsylvania a day-to-day permit covers up to 20 days for one teacher. In New Jersey a substitute credential holder may serve 20 days in one classroom, or 40 with an extension. In New York a substitute with no certificate who is not working toward one may work 40 days in one school a year.",
  },
  {
    q: "Why does the tool leave most dollar fields empty?",
    a: "Pay differs from one contract to the next, so a made-up number would mislead you. The tool uses only figures you type, plus one published range for substitute pay: $98 to $148 a day across 124 large districts (NCTQ, 2019).",
  },
  {
    q: "Our principal and office staff end up covering classes. What does that take from them?",
    a: "Choose \"An administrator or office staff member covers\" and type the periods and their length. A teacher with five 45-minute periods a day leaves about 19 hours a week for someone else to cover. Add that person's hourly cost if you want it in dollars too.",
  },
  {
    q: "We need cover for an 8 to 12 week leave. Is a day-to-day substitute enough?",
    a: "Often not. Most states limit how long one day-to-day substitute can stay in one seat. In Pennsylvania it is 20 days on a day-to-day permit, so a 12-week leave needs a long-term substitute permit. In New Jersey it is 20 days in one classroom, or 40 with an extension.",
  },
  {
    q: "Does the tool send my numbers anywhere?",
    a: "No. The sums run in your browser. Your numbers go to our team only if you ask for the fuller version and send the form.",
  },
];

const SOURCES: Source[] = [
  {
    name: "34 CFR 300.323, when IEPs must be in effect",
    url: "https://www.ecfr.gov/current/title-34/section-300.323",
    what: "Services must be made available to the child as the IEP says. Read 28 November 2026.",
  },
  {
    name: "34 CFR 300.320, what an IEP contains",
    url: "https://www.ecfr.gov/current/title-34/section-300.320",
    what: "An IEP states how often, where and for how long each service is given. Read 28 November 2026.",
  },
  {
    name: "34 CFR 300.156, personnel qualifications",
    url: "https://www.ecfr.gov/current/title-34/section-300.156",
    what: "Staff who give special education and related services must meet the state's qualifications. Read 28 November 2026.",
  },
  {
    name: "Pennsylvania Department of Education, CSPG 13 (emergency permits)",
    url: "https://www.pa.gov/agencies/education/programs-and-services/educators/certification/certification-staffing/staffing-guidelines/cspg-13-emergency-permits",
    what: "The 20-day limit on a day-to-day substitute permit. Read 28 November 2026.",
  },
  {
    name: "New Jersey Department of Education, substitute service limits memo (October 2023)",
    url: "https://www.nj.gov/education/broadcasts/2023/oct/11/SubstituteCertificationServiceLimits.pdf",
    what: "20 days in one classroom, 40 with an extension. Read 28 November 2026.",
  },
  {
    name: "New York State Education Department, Substitute Teaching",
    url: "https://www.highered.nysed.gov/tcert/certificate/substituteteaching.html",
    what: "The 40-day and 90-day limits for substitutes with no certificate. Read 28 November 2026.",
  },
  {
    name: "NCTQ, Ensuring strong and stable substitute teacher pools (7 November 2019)",
    url: "https://www.nctq.org/research-insights/ensuring-strong-and-stable-substitute-teacher-pools/",
    what: "Average substitute pay across 124 large districts ranged from $98 to $148 a day. The one preset dollar figure in the tool.",
  },
  {
    name: "K-12 Dive on the NCES School Pulse Panel, May 2022 survey (7 July 2022)",
    url: "https://www.k12dive.com/news/schools-report-continued-increase-in-chronic-absenteeism-behavioral-issues/626767/",
    what: "When no substitute was found, 74% of public schools had administrators cover classes, 71% used non-teaching staff and 68% used teachers on their planning periods.",
  },
];

export default function VacancyCostPage() {
  return (
    <>
      <ToolSchema path={PATH} name={NAME} description={DESCRIPTION} faqs={FAQS} />
      <PageHero
        eyebrow="Free tool for school leaders"
        title="What a vacancy costs a school each week"
        subtitle="Type the open role, how long it has been open and how you cover it today. See the class periods, staff hours and IEP minutes it takes each week. Dollars come last, and only from numbers you type or a published source."
      />
      <Crumbs name={NAME} />
      <DirectAnswer question="What does an open teaching seat cost a school each week?">
        First it costs time: a teacher with five periods a day leaves 25 class periods a week for someone else to cover, which is almost 19 hours if teachers give up 45-minute planning periods. A special education seat also puts each IEP&rsquo;s service minutes at risk, and most states cap how many days one substitute may stay in the seat.
      </DirectAnswer>
      <section className="bg-mist py-12 lg:py-16">
        <div className="container-x">
          <NoScriptNote />
          <VacancyTool />
        </div>
      </section>

      <Section id="how-h" title="How the tool works it out">
        <p>A school week here is five school days. Every line uses only the numbers you type.</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            <strong>Class periods covered a week</strong>{" "}= periods a day × 5. If other teachers or an administrator cover them, <strong>staff hours</strong>{" "}= periods a week × minutes in a period ÷ 60.
          </li>
          <li>
            <strong>Substitute days</strong>{" "}= 5 a week. Days so far = 5 × weeks open. The tool checks that total against your state&rsquo;s limit for one substitute in one seat.
          </li>
          <li>
            <strong>IEP minutes at risk</strong>{" "}= the service minutes a week in the IEPs this person serves. So far = minutes a week × weeks open.
          </li>
          <li>
            <strong>Student-days</strong>{" "}= students × 5 × weeks open.
          </li>
          <li>
            <strong>Dollars a week.</strong>{" "}Substitute pay = your daily pay × 5. If you leave it empty, the tool shows $490 to $740, which is 5 days at the published range of $98 to $148. Coverage pay = periods a week × your pay per period. Staff time = staff hours × their hourly cost.
          </li>
        </ul>
      </Section>

      <Section id="example-h" title="A worked example" tint>
        <p>
          A special education teacher&rsquo;s seat in Pennsylvania has been open 6 weeks. Other teachers give up planning periods to cover it. The teacher taught 5 periods a day of 45 minutes. The seat serves 12 students, with 1,500 IEP minutes a week. The contract pays $30 for each covered period.
        </p>
        <ul className="list-disc space-y-2 pl-6">
          <li>5 periods × 5 days = <strong>25 class periods a week</strong>{" "}covered by other teachers.</li>
          <li>25 × 45 minutes ÷ 60 = <strong>18.75 hours a week</strong>{" "}of their planning time. Over 6 weeks that is 112.5 hours.</li>
          <li>1,500 minutes a week × 6 weeks = <strong>9,000 IEP minutes (150 hours)</strong>{" "}at risk so far.</li>
          <li>12 students × 5 days × 6 weeks = <strong>360 student-days</strong>{" "}without their special education teacher.</li>
          <li>25 periods × $30 = <strong>$750 a week</strong>{" "}in coverage pay, or $4,500 so far.</li>
        </ul>
        <p>
          If a day-to-day substitute covered the seat instead, it would have used 30 substitute days. In Pennsylvania that is past the 20-day limit for a day-to-day permit, so the school would need a long-term substitute permit.
        </p>
      </Section>

      <Section id="rules-h" title="The rules behind the answer">
        <p>
          <strong>Federal.</strong>{" "}A school must give special education and related services as each IEP says. The IEP lists how often and how long each one is given. The staff who give them must meet the state&rsquo;s rules for that service. When minutes are missed, the IEP team decides whether to make them up.
        </p>
        <p>
          <strong>State.</strong>{" "}States limit how long one substitute can stay in one seat. Pennsylvania: 20 days on a day-to-day permit. New Jersey: 20 days in one classroom, or 40 with an extension. New York: 40 days a year in one school for a substitute with no certificate, or up to 90 with the superintendent&rsquo;s sign-off.
        </p>
        <p>
          <strong>What schools do.</strong>{" "}When no substitute is found, most schools pull other staff. In a May 2022 federal survey, 74% of public schools had administrators cover classes, and 68% used teachers on their planning periods.
        </p>
      </Section>

      <Section id="src-h" title="Where every figure comes from" tint>
        <Sources items={SOURCES} />
        <LastChecked date="28 November 2026" />
      </Section>

      <Section id="faq-h" title="Questions school leaders ask">
        <Faq items={FAQS} />
        <p>
          Grading your whole substitute program? Try the{" "}
          <Link href="/tools/substitute-coverage-grader">substitute coverage grader</Link>.
        </p>
      </Section>

      <Siblings current={PATH} />
      <NextStep line="Every week a seat stays open costs your staff time. Tell us the role and we send a plan to fill it." />
    </>
  );
}
