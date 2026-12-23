import type { Metadata } from "next";
import { edu } from "@/lib/content";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import Link from "@/components/AppLink";
import { ScrubHighlight } from "@/components/motion/ScrubHighlight";
import { Steps } from "@/components/sections/Steps";
import { FeatureGrid, type Feature } from "@/components/sections/FeatureGrid";
import { FAQ, type QA } from "@/components/sections/FAQ";
import { VideoTestimonials } from "@/components/sections/VideoTestimonials";
import { CtaBand } from "@/components/sections/CtaBand";
import type { Step } from "@/lib/content";

import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
export const metadata: Metadata = {
  alternates: { canonical: "/candidates" },
  title: "K-12 Education Jobs for Job Seekers",
  description:
    "Substitute teacher and K-12 school jobs: pick your shifts on your phone in FSG Go, get paid weekly, every Friday, and join FocusedEDU's talent network.",
};

const journey: Step[] = [
  {
    n: "01",
    title: "Sign up",
    body: "We make it easy to securely submit your documents and complete onboarding tasks from anywhere.",
  },
  {
    n: "02",
    title: "A recruiter reviews your profile",
    body: "Our recruiters review every profile. When your experience and location line up with an open role, one of them reaches out to set up an interview.",
  },
  {
    n: "03",
    title: "Open FSG Go on your phone",
    body: "Request the open shifts you want, mark the days you are not available and confirm your week. It runs in your phone's browser, with nothing to download.",
  },
  {
    n: "04",
    title: "Get paid",
    body: "We pay weekly, every Friday, by direct deposit, Cash App, or check.",
  },
];

const perks: Feature[] = [
  {
    icon: "HeartPulse",
    title: "Health insurance",
    body: "Find the best health plan at the lowest price and enroll fast through our partner, Stride Health.",
  },
  {
    icon: "Heart",
    title: "Trusted caregivers",
    body: "Enjoy 20% off a premium Care.com membership — an offer reserved for FSG professionals.",
  },
  {
    icon: "BookOpen",
    title: "Professional development",
    body: "Keep growing your craft with a 15% discount on all Lumify products via an exclusive code.",
  },
];

const faqs: QA[] = [
  {
    q: "What positions are available?",
    a: "We staff certified and uncertified teachers and therapists, paraprofessionals, food service, and custodial roles across K-12 schools.",
  },
  {
    q: "What are the requirements to join?",
    a: "Requirements include passing a skills quiz, background checks, a TB test, and vaccination documentation — the exact set depends on the role and the school.",
  },
  {
    q: "How often will I get paid?",
    a: "Our pay period runs Monday through Sunday, with scheduled paydays every Friday, via direct deposit, Cash App, or check.",
  },
  {
    q: "How long do engagements last?",
    a: "Engagement lengths vary — from summer engagements to long-term placements, with many opportunities to convert into a permanent role.",
  },
];

export default function CandidatesPage() {
  return (
    <>
      <BreadcrumbJsonLd trail={[["For Job Seekers", "/candidates"]]} />
      <PageHero
        eyebrow="For Educators & Job Seekers"
        title="Join your dream team."
        subtitle="We make it easy to work with vetted schools all over the U.S. — when and where you want. Do what you love and be valued where you work."
        photo="/photography/educator-portrait.jpg"
        photoAlt="A confident educator at her classroom desk"
      >
        <Button href={edu.jobBoard} variant="primary" size="lg">
          View open roles
        </Button>
        <Button
          href={edu.submitResume}
          variant="ghost"
          size="lg"
          className="border border-white/25 hover:bg-white/5"
        >
          Submit your résumé
        </Button>
      </PageHero>

      {/* Promise — pinned, scroll-scrubbed word reveal */}
      <ScrubHighlight
        eyebrow="Our promise"
        text="Our mission is to help you achieve yours. Build the career you deserve — do what you love, and be valued where you work."
        accent={["achieve", "deserve", "love", "valued"]}
        dark={false}
      />

      <Steps
        id="how"
        eyebrow="How it works"
        title="From sign-up to payday in four steps."
        intro="A simple, supported path into your next role — most of it from your phone."
        steps={journey}
        ctaLabel="View open roles"
        ctaHref={edu.jobBoard}
        ctaSecondaryLabel="Submit your résumé"
        ctaSecondaryHref={edu.submitResume}
      />

      <FeatureGrid
        eyebrow="Professional perks"
        title="Exclusive offers from premium partners."
        intro="Being part of the FocusedEDU network comes with perks beyond the placement."
        items={perks}
        columns={3}
        ctaLabel="View open roles"
        ctaHref={edu.jobBoard}
        ctaSecondaryLabel="Submit your résumé"
        ctaSecondaryHref={edu.submitResume}
      />

      <VideoTestimonials
        ctaLabel="View open roles"
        ctaHref={edu.jobBoard}
        ctaSecondaryLabel="Submit your résumé"
        ctaSecondaryHref={edu.submitResume}
      />

      <section className="bg-mist py-14">
        <div className="container-x max-w-3xl">
          <h2 className="text-2xl font-semibold text-navy-950 sm:text-3xl">New to substitute teaching?</h2>
          <p className="mt-3 text-lg leading-relaxed text-slate-ink">
            Each state sets its own rules. Our guide to{" "}
            <Link href="/how-to-become-a-substitute-teacher" className="font-semibold text-teal-700 underline underline-offset-4">
              how to become a substitute teacher
            </Link>{" "}
            lists the license, minimum education, background checks and where to apply, state by state, from each
            state&apos;s own pages.
          </p>
          <h2 className="mt-10 text-2xl font-semibold text-navy-950 sm:text-3xl">Already placed with us?</h2>
          <p className="mt-3 text-lg leading-relaxed text-slate-ink">
            <a href="https://www.focused-staffing.com/candidates/fsg-go" className="font-semibold text-teal-700 underline underline-offset-4">
              FSG Go for contractors
            </a>{" "}
            has the sign-in link and shows how to confirm your week and see your pay.
          </p>
        </div>
      </section>

      <FAQ title="Questions, answered." items={faqs} />

      <CtaBand
        title="Your next role is waiting."
        body="Browse open positions and apply in minutes — flexible schedules, weekly pay, and a team that has your back."
        primary={{ label: "View open roles", href: edu.jobBoard }}
        secondary={{ label: "Have questions? Talk to us", href: "/our-impact#connect" }}
        note="Flexible schedules · Weekly pay · Apply in minutes"
      />
    </>
  );
}
