import type { Metadata } from "next";
import Link from "@/components/AppLink";
import { ArrowRight, Check, FileText, Quote } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { edu } from "@/lib/content";

/**
 * /start: the home page reimagined from first principles, for A/B testing against "/" (use case 37).
 * Test address only: noindex, not in the sitemap, not linked from navigation.
 *
 * The idea: a school leader's day is broken by one empty room, so the page is built around their
 * morning, not around us. It opens on their words from real sales calls, answers the three things
 * that go wrong (no cover, no-shows, roles nobody can find), then lets eight schools speak with their
 * names and signed letters, and asks for one thing: a 30-minute call.
 * Quotes are word for word from the signed letters (fsg-console clients/proof.json).
 */
export const metadata: Metadata = {
  title: { absolute: "Every class covered | FocusedEDU" },
  description:
    "Subs, special ed teachers, paras and therapists for K-12 schools. You meet them and choose. Eight schools signed their names to say it works.",
  alternates: { canonical: "/start" },
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
};

const PAINS = [
  {
    said: "The principal and office staff end up covering classes.",
    who: "What a Delaware school told us in October",
    fix: "We keep checked subs ready for your building. You text or email the request. A sub comes, not your principal.",
  },
  {
    said: "Candidates do not show up, and the pipeline runs dry.",
    who: "What a school hiring special ed teachers told us",
    fix: "We screen for the things that make people stay, like behavior skills and time in past jobs. You meet each person before they start.",
  },
  {
    said: "Full-time OTs are very hard to find.",
    who: "What a school system covering two leaves told us",
    fix: "We search for therapists across the country, not just down the road. Speech, OT, PT, school nurses and more.",
  },
];

const LETTERS: { org: string; place: string; who: string; quote?: string; file: string }[] = [
  { org: "Bridgeton Public Schools", place: "New Jersey", who: "Lennita Porter-Linen, Director of HR Recruitment and Retention", quote: "I recommend Focused Staffing Group without reservation.", file: "bridgeton-public-schools" },
  { org: "Odyssey Charter School", place: "Delaware", who: "Elias Pappas, CEO/Executive Director", quote: "We wholeheartedly endorse Focused Staffing Group.", file: "odyssey-charter-school" },
  { org: "Renaissance Academy Charter School", place: "Pennsylvania", who: "Zavia Herring, Director of Human Resources", quote: "They have always been quick to respond to our staffing needs, often providing suitable candidates at short notice.", file: "renaissance-academy" },
  { org: "Hope Community Charter School", place: "New Jersey", who: "Tracy H. Foedisch, Hiring & Support Manager", quote: "Each one of these professionals is a pleasure to work with.", file: "hope-community-charter-school" },
  { org: "The Barack Obama Green Charter Schools", place: "New Jersey", who: "Erin D. Murphy-Richardson, Superintendent", file: "barack-obama-green-charter-schools" },
  { org: "Serviam Girls Academy", place: "Delaware", who: "Dr. Heather Brooks, Principal", file: "serviam-girls-academy" },
  { org: "Delta School", place: "Pennsylvania", who: "Dr. David Weathington, CEO", file: "delta-school" },
  { org: "Lotus School for Excellence", place: "Colorado", who: "Kelly Hamm, HR Director", file: "lotus-school-for-excellence" },
];

const STEPS = [
  { t: "A 30-minute call.", b: "Tell us the role, the hours and the license. We tell you what we can do and when." },
  { t: "We find and check people.", b: "We search, screen, check licenses and run background checks." },
  { t: "You meet them and choose.", b: "Only people who fit reach you. You interview. You pick." },
  { t: "They start. We stay close.", b: "We plan the first day with your team and check in after." },
];

const PROMISES = [
  { t: "You choose who works in your building.", b: "No one starts until you say yes." },
  { t: "Try before you hire.", b: "Want to keep someone for good? Converting a worker to your own staff is free after 800 hours worked." },
  { t: "You make the call.", b: "We recruit, screen and set up interviews. You meet the candidates and choose." },
];

export default function StartPage() {
  return (
    <>
      {/* 1. The reader's morning, in their words. One action. */}
      <section className="relative overflow-hidden bg-navy-950 pt-28 pb-14 lg:pt-36 lg:pb-20">
        <div
          aria-hidden
          className="pointer-events-none absolute top-24 -right-56 hidden size-[40rem] sm:block rounded-full border border-white/[0.06]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute top-40 -right-36 hidden size-[28rem] sm:block rounded-full border border-white/[0.08]"
        />
        <div className="container-x relative">
          <div className="max-w-4xl">
          <Eyebrow tone="light">For school and district leaders</Eyebrow>
          <h1 className="mt-5 text-balance text-4xl font-semibold leading-[1.05] text-white sm:text-6xl">
            Every class covered. Your principal back in their office.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80">
            FocusedEDU finds subs, special ed teachers, paras and therapists for <span className="whitespace-nowrap">K-12</span> schools. You meet each
            one and choose. Eight schools have signed their names to say it works.
          </p>
          <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-5">
            <Button href="/book-a-call" data-reader-path="start-leader-call">
              Book a 30-minute call
            </Button>
            <a href="#letters" className="text-sm font-semibold text-white underline underline-offset-4">
              Read the eight letters first
            </a>
          </div>
          <nav aria-label="Not a school leader?" className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/70">
            <span>Not a school leader?</span>
            <Link href="/candidates" data-reader-path="start-educator" className="font-semibold text-white underline underline-offset-4">
              Find school work near you
            </Link>
            <a href="https://www.focused-staffing.com/for-organizations" data-reader-path="start-not-school" className="font-semibold text-white underline underline-offset-4">
              Staff a care program
            </a>
          </nav>
          </div>
        </div>
      </section>

      {/* 2. What goes wrong, in buyers' words from sales call recaps (paraphrased, so no quote marks), and what we do about each. */}
      <section className="bg-white py-16 lg:py-24">
        <div className="container-x">
          <Eyebrow>What school leaders tell us</Eyebrow>
          <h2 className="mt-4 max-w-3xl text-3xl font-semibold text-navy-950 sm:text-4xl">
            Three things that break a school day. What we do about each.
          </h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {PAINS.map((p) => (
              <div key={p.who} className="flex flex-col rounded-2xl border border-cloud bg-mist p-6 lg:p-7">
                <p className="text-xl font-semibold leading-snug text-navy-950">{p.said}</p>
                <p className="mt-2 text-sm text-slate-ink">{p.who}.</p>
                <p className="mt-5 border-t border-cloud pt-5 leading-relaxed text-navy-900">{p.fix}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Proof: eight named, signed letters. */}
      <section id="letters" className="scroll-mt-24 bg-navy-950 py-16 lg:py-24">
        <div className="container-x">
          <Eyebrow tone="light">Signed, on school letterhead</Eyebrow>
          <h2 className="mt-4 max-w-3xl text-3xl font-semibold text-white sm:text-4xl">
            Eight schools put their names to it.
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-white/75">
            Each letter is signed by the person who runs hiring or the school. Open any of them.
          </p>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {LETTERS.map((l) => (
              <li key={l.org} className="flex flex-col rounded-2xl border border-white/15 bg-white/[0.04] p-5">
                {l.quote ? (
                  <>
                    <Quote className="size-5 text-teal-400" aria-hidden />
                    <blockquote className="mt-3 flex-1 font-semibold leading-snug text-white">
                      &ldquo;{l.quote}&rdquo;
                    </blockquote>
                  </>
                ) : (
                  <FileText className="size-5 text-teal-400" aria-hidden />
                )}
                <p className={`${l.quote ? "mt-4" : "mt-3 flex-1"} text-sm leading-snug text-white/70`}>
                  <span className="block font-semibold text-white">{l.org}</span>
                  {l.place}. {l.who}.
                </p>
                <a
                  href={`/letters/${l.file}.pdf`}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-300 underline underline-offset-4"
                >
                  Open the letter from {l.org}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. Numbers, with what each one means. */}
      <section className="bg-mist py-16 lg:py-20">
        <div className="container-x">
          <h2 className="text-3xl font-semibold text-navy-950 sm:text-4xl">What partners measured.</h2>
          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
            {edu.stats.map((s) => (
              <div key={s.label} className="border-l-2 border-teal-500 pl-5">
                <dt className="font-display text-4xl font-semibold text-navy-950 lg:text-5xl">{s.value}</dt>
                <dd className="mt-2 text-sm leading-snug text-slate-ink">{s.label}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-10 max-w-3xl text-sm text-slate-ink">
            Each figure comes from a FocusedEDU school partner. Vacancy rate is open roles out of all roles.
            Fill rate is sub requests filled out of all sub requests.
          </p>
        </div>
      </section>

      {/* 5. How it works, and what it costs you in risk. */}
      <section className="bg-white py-16 lg:py-24">
        <div className="container-x grid gap-14 lg:grid-cols-2">
          <div>
            <Eyebrow>How it works</Eyebrow>
            <h2 className="mt-4 text-3xl font-semibold text-navy-950 sm:text-4xl">From open role to first day.</h2>
            <ol className="mt-8 space-y-6">
              {STEPS.map((s, i) => (
                <li key={s.t} className="flex gap-4">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-navy-950 text-sm font-semibold text-teal-300">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold text-navy-950">{s.t}</h3>
                    <p className="mt-1 leading-relaxed text-slate-ink">{s.b}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <Eyebrow>No risk to you</Eyebrow>
            <h2 className="mt-4 text-3xl font-semibold text-navy-950 sm:text-4xl">Three promises.</h2>
            <ul className="mt-8 space-y-4">
              {PROMISES.map((p) => (
                <li key={p.t} className="flex gap-4 rounded-2xl border border-cloud bg-mist p-5">
                  <Check className="mt-0.5 size-5 shrink-0 text-teal-600" aria-hidden />
                  <div>
                    <h3 className="font-semibold text-navy-950">{p.t}</h3>
                    <p className="mt-1 leading-relaxed text-slate-ink">{p.b}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 6. One action. */}
      <section className="bg-navy-950 py-16 lg:py-24">
        <div className="container-x max-w-3xl text-center">
          <h2 className="text-balance text-3xl font-semibold text-white sm:text-5xl">
            Which role is empty right now?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-white/75">
            Tell us on a 30-minute call. You will leave with a plan and a date.
          </p>
          <div className="mt-8 flex justify-center">
            <Button href="/book-a-call" data-reader-path="start-leader-call-end">
              Book a 30-minute call
            </Button>
          </div>
          <p className="mt-6 text-sm text-white/65">
            Rather write it down?{" "}
            <Link href="/request-staff" className="font-semibold text-white underline underline-offset-4">
              Send a staffing request
            </Link>
            <ArrowRight className="ml-1 inline size-3.5" aria-hidden />
          </p>
        </div>
      </section>
    </>
  );
}
