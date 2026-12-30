import type { Metadata } from "next";
import Link from "@/components/AppLink";
import { PageHero } from "@/components/ui/PageHero";
import { GraderTool } from "@/components/tools/GraderTool";
import { Crumbs, DirectAnswer, Faq, LastChecked, NextStep, NoScriptNote, Section, Siblings, Sources, ToolSchema, type Qa, type Source } from "@/components/tools/ToolPage";
import { REQUEST_FORM } from "@/lib/tools/registry";
import { SOURCES as S } from "@/lib/tools/grader";

const PATH = "/tools/substitute-coverage-grader";
const NAME = "Substitute coverage grader";
const DESCRIPTION =
  "Is your substitute fill rate good? Type one month of your numbers and get a grade from A to F against national figures, and the two changes that lift it most.";

export const metadata: Metadata = {
  title: "Substitute Fill Rate Grader for Schools: Grade Your Coverage",
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: NAME, description: DESCRIPTION, url: PATH, type: "website" },
};

const FAQS: Qa[] = [
  {
    q: "What is a good substitute fill rate?",
    a: "Frontline Education reported a national average fill rate of 82% in the 2017-18 school year. This grader gives a C from 82%, a B from 90% and an A from 95%.",
  },
  {
    q: "Does sending sub requests earlier really help?",
    a: "Yes. In Frontline Education's data from more than 4,800 school groups, requests entered a day or less ahead were filled 74% of the time or less. Requests sent more than three days ahead were filled more than 90% of the time.",
  },
  {
    q: "How many substitutes should be on our list?",
    a: "Enough to cover your absences with room to spare. In 2022-23, about 64% of listed subs worked at least one day, and the average sub worked 41 days. Over a nine-month year, that is about 2.9 days a month for each sub on a list. This grader gives an A when your list can cover a quarter more days than you need.",
  },
  {
    q: "Why do so many listed substitutes never work?",
    a: "Many sign up and then take few jobs or none. Frontline found that fewer than 30% of available subs fill even one absence in a given month now, down from about 40% before the pandemic.",
  },
  {
    q: "We only have five or six absences a month. Is the grader still useful?",
    a: "Yes, but read it with care. With so few absences, one unfilled day moves your fill rate a lot. Grade two or three months and look at the trend. Small schools often lean on the principal and office staff, so the list depth and late request letters usually matter most.",
  },
  {
    q: "Our substitute provider is missing days. How do we show it?",
    a: "Grade one month of your own numbers: absences that needed a sub, how many were filled, and how many requests went out late. A fill rate below 82%, the national average Frontline Education reported, earns a D or F here. That gives you a number to bring to your provider.",
  },
  {
    q: "Does the grader send my numbers anywhere?",
    a: "No. The sums run in your browser. Your numbers go to our team only if you ask for the fuller version and send the form.",
  },
];

const SOURCES: Source[] = [
  { name: S.fill.name, url: S.fill.url, what: "A national average fill rate of 82% in 2017-18, and 49% of subs who did not work at all that year. Read 28 November 2026." },
  { name: S.lead.name, url: S.lead.url, what: "Requests entered a day or less ahead filled at 74% or lower; more than three days ahead, over 90%. The page is not dated. Read 28 November 2026." },
  { name: S.active.name, url: S.active.url, what: "In 2022-23 about 64% of listed subs worked at least one day and the average sub worked 41 days. Fewer than 30% fill an absence in a given month, against about 40% before the pandemic. Read 28 November 2026." },
  {
    name: "K-12 Dive on the NCES School Pulse Panel, May 2022 survey (7 July 2022)",
    url: "https://www.k12dive.com/news/schools-report-continued-increase-in-chronic-absenteeism-behavioral-issues/626767/",
    what: "When no substitute was found, 74% of public schools had administrators cover classes, 71% used non-teaching staff and 68% used teachers on their planning periods.",
  },
  { name: "NCES School Pulse Panel", url: S.cover.url, what: "The federal survey of public schools behind the figures above." },
];

const BAND_ROWS = [
  ["Fill rate", "95% or more", "90%", "82%", "74%", "below 74%"],
  ["Requests sent a day or less ahead", "20% or fewer", "35%", "50%", "65%", "more than 65%"],
  ["List depth (days your list can give ÷ days you need)", "1.25 or more", "1.10", "1.00", "0.80", "below 0.80"],
  ["Listed subs who worked this month", "40% or more", "30%", "20%", "10%", "below 10%"],
];

export default function CoverageGraderPage() {
  return (
    <>
      <ToolSchema path={PATH} name={NAME} description={DESCRIPTION} faqs={FAQS} />
      <PageHero
        eyebrow="Free tool for schools and districts"
        title="Substitute coverage grader"
        subtitle="Type one month of your own numbers. Get a grade from A to F, what each number means next to national figures, and the two changes that would lift your grade most."
      />
      <Crumbs name={NAME} />
      <DirectAnswer question="What is a good substitute fill rate?">
        Frontline Education reported a national average fill rate of 82% in the 2017-18 school year, so this grader gives a C from 82%, a B from 90% and an A from 95%. Requests sent a day or less ahead fill at 74% or lower, so when you ask matters as much as how many subs are on your list.
      </DirectAnswer>
      <section className="bg-mist py-12 lg:py-16">
        <div className="container-x">
          <NoScriptNote />
          <GraderTool />
        </div>
      </section>

      <Section id="how-h" title="How the grade is worked out">
        <p>The grader looks at four numbers. Each one gets a letter. The letters are worth 4 points for an A down to 0 for an F.</p>
        <ul className="list-disc space-y-2 pl-6">
          <li><strong>Fill rate</strong>{" "}= absences filled ÷ absences that needed a sub.</li>
          <li><strong>Late requests</strong>{" "}= requests sent the day before or the same day ÷ absences.</li>
          <li>
            <strong>List depth</strong>{" "}= (subs on your list × 2.9) ÷ absences. The 2.9 comes from national data: about 64% of listed subs work, and those who work average 41 days a year. 0.64 × 41 = 26 days a year, or about 2.9 days a month over nine months.
          </li>
          <li><strong>Subs who worked</strong>{" "}(if you give it) = subs who worked at least one day ÷ subs on your list.</li>
        </ul>
        <p>
          Your grade is the weighted average of the letters. Fill rate counts 40%, late requests 25%, list depth 25% and subs who worked 10%. If you leave the last number out, the other three share the weight. An average of 3.5 or more is an A, 2.5 a B, 1.5 a C and 0.5 a D.
        </p>
        <p>
          The two changes are the levers a school controls: when requests go out, how deep the list is, and how many listed subs work. For each, the grader finds the smallest change that earns an A on that measure, and shows how many points it adds.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[36rem] text-left text-base">
            <caption className="mb-2 text-left text-sm">The floor for each letter. The bands are ours; the figures they rest on are cited below.</caption>
            <thead className="border-b border-cloud text-sm">
              <tr>
                <th scope="col" className="py-2 pr-3">Measure</th>
                <th scope="col" className="py-2 pr-3">A</th>
                <th scope="col" className="py-2 pr-3">B</th>
                <th scope="col" className="py-2 pr-3">C</th>
                <th scope="col" className="py-2 pr-3">D</th>
                <th scope="col" className="py-2 pr-3">F</th>
              </tr>
            </thead>
            <tbody>
              {BAND_ROWS.map(([m, ...cells]) => (
                <tr key={m} className="border-b border-cloud/70">
                  <th scope="row" className="py-2 pr-3 font-semibold text-navy-950">{m}</th>
                  {cells.map((c, i) => (
                    <td key={i} className="py-2 pr-3">{c}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section id="example-h" title="A worked example" tint>
        <p>
          A district had 220 absences that needed a sub last month. 176 were filled. 90 requests went out the day before or the same day. It has 70 subs on its list, and 25 worked at least one day.
        </p>
        <ul className="list-disc space-y-2 pl-6">
          <li>Fill rate: 176 ÷ 220 = <strong>80%</strong>. That is below the national 82%, so a <strong>D</strong>.</li>
          <li>Late requests: 90 ÷ 220 = <strong>41%</strong>, a <strong>C</strong>.</li>
          <li>List depth: 70 × 2.9 = 203 days, and 203 ÷ 220 = <strong>0.92</strong>, a <strong>D</strong>.</li>
          <li>Subs who worked: 25 ÷ 70 = <strong>36%</strong>, a <strong>B</strong>.</li>
          <li>Grade: (1 × 40 + 2 × 25 + 1 × 25 + 3 × 10) ÷ 100 = <strong>1.45, a D</strong>.</li>
        </ul>
        <p>
          The two biggest changes: grow the list from 70 to 95 subs (+0.75 points), and send 46 more requests at least two days ahead (+0.50). Together they lift the grade to 2.70, a B. The 44 unfilled absences were covered some other way. Nationally, that most often means administrators and teachers on their planning periods.
        </p>
      </Section>

      <Section id="src-h" title="Where every figure comes from">
        <Sources items={SOURCES} />
        <LastChecked date="28 November 2026" />
      </Section>

      <Section id="faq-h" title="Questions about substitute coverage" tint>
        <Faq items={FAQS} />
        <p>
          One seat open for weeks? See{" "}
          <Link href="/tools/vacancy-cost-per-week">what a vacancy costs a school each week</Link>.
        </p>
        <p>
          Don&rsquo;t have a month of numbers yet? The <Link href={REQUEST_FORM.path}>substitute teacher tracker</Link> counts them for you as you log each day.
        </p>
      </Section>

      <Siblings current={PATH} />
      <NextStep line="Short on subs this month? Tell us the roles and we send a plan to fill them, day-to-day or long-term." />
    </>
  );
}
