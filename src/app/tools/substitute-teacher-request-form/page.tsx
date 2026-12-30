import type { Metadata } from "next";
import Image from "next/image";
import { Download } from "lucide-react";
import Link from "@/components/AppLink";
import { Visual } from "@/components/platform/Visual";
import { RequestFormTool } from "@/components/tools/RequestFormTool";
import { Crumbs, Faq, NextStep, Section, Siblings, ToolSchema, type Qa } from "@/components/tools/ToolPage";
import { getPlatformProduct } from "@/lib/platform";
import { GRADER, REQUEST_FORM } from "@/lib/tools/registry";

// The form on the page, the same form in Word, and a tracker in Excel (2026-12-30). The files come from
// scripts/substitute-forms/build.py. The FSG Go section repeats only what /platform/fsg-go says.

const PATH = REQUEST_FORM.path;
const NAME = "Substitute teacher request form";
const DESCRIPTION =
  "Fill in a substitute teacher request form or a teacher absence form here, then print it or copy it as an email or text. Word forms and an Excel tracker too.";

export const metadata: Metadata = {
  title: "Substitute Teacher Request Form and Tracker (Word, Excel)",
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: "Substitute teacher request form and tracker", description: DESCRIPTION, url: PATH, type: "website" },
};

const FILES = {
  request: { href: "/downloads/substitute-teacher-request-form.docx", label: "Request form (Word)" },
  tracker: { href: "/downloads/substitute-teacher-tracker.xlsx", label: "Tracker (Excel)" },
  absence: { href: "/downloads/teacher-absence-form.docx", label: "Teacher absence form (Word)" },
};

const FRONTLINE = "https://www.frontlineeducation.com/blog/what-does-sherlock-holmes-have-to-say-about-absence-management/";

const FAQS: Qa[] = [
  {
    q: "What should a substitute teacher request include?",
    a: "The date, start and end times, school, room, grade and subject, who to report to, where the lesson plans are, any duties, and a phone number for the answer. Leave out the reason for the absence, student names and health details.",
  },
  {
    q: "What is the difference between a teacher absence form and a substitute request form?",
    a: "The absence form goes from the teacher to the office: when they will be out, the type of absence, and what needs covering. The request form goes from the office to the substitute or the agency: where to be, when, and what to teach.",
  },
  {
    q: "How does the tracker work out the fill rate?",
    a: "It divides the days filled by a substitute by the days that needed one. A half day counts as 0.5, so a morning and an afternoon that are both filled make one day needed and one day filled. A day your own staff covered counts as needed but not filled. Cancelled days and days still open are left out.",
  },
  {
    q: "Does the tracker work in Google Sheets?",
    a: "Yes. Open a blank Google Sheet, choose File, then Import, then Upload, and pick the Excel file. Choose Replace spreadsheet. The dropdowns and formulas come with it.",
  },
  {
    q: "Is anything I type sent or saved?",
    a: "No. The form works inside your browser. Close or reload the page and what you typed is gone, so print or copy it first.",
  },
];

const file = "inline-flex min-h-11 items-center gap-1.5 rounded-full border px-3 py-2 text-[0.8rem] font-semibold transition sm:gap-2 sm:px-5 sm:text-sm";

function TrackerShot({ src, width, height, alt, caption, sizes, className, wide }: { src: string; width: number; height: number; alt: string; caption: string; sizes: string; className?: string; wide?: boolean }) {
  return (
    <figure className={`min-w-0 ${className ?? ""}`}>
      {/* On a phone the picture scrolls sideways inside its frame, so the text stays readable. */}
      <div tabIndex={0} role="group" aria-label={caption} className="overflow-x-auto rounded-2xl border border-cloud bg-white p-2">
        <Image src={src} alt={alt} width={width} height={height} sizes={sizes} className={`h-auto w-full lg:min-w-0 ${wide ? "min-w-[60rem]" : "min-w-[40rem]"}`} />
      </div>
      <figcaption className="mt-3 text-base text-slate-ink">{caption}</figcaption>
    </figure>
  );
}

export default function RequestFormPage() {
  const go = getPlatformProduct("fsg-go")!;
  return (
    <>
      <ToolSchema path={PATH} name={NAME} description={DESCRIPTION} faqs={FAQS} />
      <section className="bg-navy-950 pb-28 pt-28 text-white lg:pb-32 lg:pt-32">
        <div className="container-x">
          <h1 className="max-w-4xl text-balance text-4xl font-semibold leading-[1.05] sm:text-5xl">{NAME}</h1>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-white/80">
            Fill it in here, then print it or copy it as an email or a text. Nothing you type is sent or saved.
          </p>
          <ul className="mt-5 flex flex-wrap gap-2 sm:gap-2.5" aria-label="Files to download">
            {Object.values(FILES).map((f) => (
              <li key={f.href}>
                <a href={f.href} download className={`${file} border-white/30 hover:border-teal-300`}>
                  <Download className="size-4 text-teal-300" strokeWidth={2} aria-hidden /> {f.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section aria-label="The form" className="flow-root bg-white pb-4">
        <div className="container-x relative -mt-20 lg:-mt-24">
          <noscript>
            <p className="mb-6 rounded-2xl bg-gold-300 px-5 py-4 text-navy-950">Filling in the form on this page needs JavaScript. The Word forms above work without it.</p>
          </noscript>
          <RequestFormTool />
        </div>
      </section>
      <Crumbs name={NAME} />

      <section aria-labelledby="tracker-h" className="bg-mist py-14 lg:py-20">
        <div className="container-x">
          <div className="max-w-3xl">
            <h2 id="tracker-h" className="font-display text-3xl font-semibold leading-tight text-navy-950">Substitute teacher tracker for Excel and Google Sheets</h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-ink">
              Log one row for each person out, each day. If two people split the day, log each half on its own row. The formulas do the counting, and a half day counts as 0.5. An instructions tab shows example rows.
            </p>
            <a href={FILES.tracker.href} download className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-teal-500 px-6 font-semibold text-navy-950 transition hover:bg-teal-400">
              <Download className="size-5" strokeWidth={2} aria-hidden /> Download the tracker
            </a>
          </div>
          <TrackerShot
            src="/tools/substitute-tracker-request-log.webp"
            width={1700}
            height={396}
            sizes="(min-width: 1280px) 75rem, 60rem"
            alt="The Request log tab: one row for each absence with date, building, who is out, position, room, length of day, date requested, status and substitute."
            caption="The request log. Building, position, length of day, status and substitute are dropdowns."
            className="mt-10"
            wide
          />
          <div className="mt-8 grid items-center gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-12">
            <TrackerShot
              src="/tools/substitute-tracker-fill-rate.webp"
              width={1770}
              height={1150}
              sizes="(min-width: 1024px) 45rem, 40rem"
              alt="The Fill rate tab: days that needed a sub, filled, covered by staff and not covered for each month, with the fill rate and a chart."
              caption="The fill rate tab. Both pictures use made-up rows. Yours starts empty."
            />
            <div className="text-lg leading-relaxed text-slate-ink">
              <h3 className="font-display text-xl font-semibold text-navy-950">What it works out for you</h3>
              <ul className="mt-4 list-disc space-y-2.5 pl-5 marker:text-teal-600">
                <li>Fill rate by month and by building</li>
                <li>Requests that went out the day before or the same day</li>
                <li>Rows to fix, like a past day still marked open</li>
                <li>Days each substitute has worked this year</li>
                <li>Permits and clearances that end within 30 days</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Section id="nobody-h" title="When nobody accepts the day">
        <ol className="list-decimal space-y-3 pl-6 marker:font-semibold marker:text-teal-700">
          <li><strong>Split it.</strong> Offer the morning and the afternoon as two requests, and log them as two rows. Some substitutes can only take half a day.</li>
          <li><strong>Ask wider.</strong> Send the same message to your building substitutes and your agency at once, with a time to answer by.</li>
          <li><strong>Cover it by period.</strong> Share the periods among several people so no one loses a whole day of planning. Cover special education rooms first.</li>
          <li><strong>Log it as covered by staff.</strong> If you mark it filled, your fill rate hides the days your own teachers gave up.</li>
        </ol>
        <p>
          Asking early helps most. In{" "}
          <a href={FRONTLINE} target="_blank" rel="noopener noreferrer">Frontline Education&rsquo;s 2016 data</a>, absences entered more than three days ahead were filled over 90% of the time. With a day or less, it was 74% or lower.
        </p>
        <p>
          Have a month of numbers? <Link href={GRADER.path}>Grade your substitute coverage</Link> from A to F.
        </p>
      </Section>

      <section aria-labelledby="go-h" className="bg-mist py-14 lg:py-20">
        <div className="container-x grid items-center gap-10 lg:grid-cols-[minmax(0,0.62fr)_minmax(0,1.1fr)] lg:gap-10">
          <div>
            <h2 id="go-h" className="font-display text-3xl font-semibold leading-tight text-navy-950">When you have outgrown the form</h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-ink">
              Schools that staff with FocusedEDU request substitutes in FSG Go, which comes with every engagement.
            </p>
            <ul className="mt-5 list-disc space-y-2.5 pl-5 text-lg leading-relaxed text-slate-ink marker:text-teal-600">
              <li>Request by building, position, room and who is being covered: one day, a run of school days, or your usual list pasted in.</li>
              <li>See who is coming each day, and what is still open, on one calendar.</li>
              <li>Approve the week&rsquo;s hours from one emailed link, with no password.</li>
            </ul>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link href="/book-a-call" className="inline-flex h-12 items-center rounded-full bg-teal-500 px-6 font-semibold text-navy-950 transition hover:bg-teal-400">Book a staffing call</Link>
              <Link href="/platform/fsg-go" className="font-semibold text-teal-700 underline underline-offset-2">See how FSG Go works</Link>
            </div>
          </div>
          <Visual visual={go.screen!.visual} wide />
        </div>
      </section>

      <Section id="faq-h" title="Questions about the forms and the tracker">
        <Faq items={FAQS} />
      </Section>

      <Siblings current={PATH} />
      <NextStep line="Short on substitutes? Tell us the roles, and we send a plan to fill them, day-to-day or long-term." />
    </>
  );
}
