import type { Metadata } from "next";
import Link from "@/components/AppLink";
import { edu } from "@/lib/content";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { StaffingRequest } from "@/components/sections/StaffingRequest";
import { ProofStrip } from "@/components/sections/ProofStrip";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
export const metadata: Metadata = {
  title: "Request School Staff",
  description:
    "Share your open role, location, and schedule with FocusedEDU, then book a 30-minute Google Meet with our staffing team.",
  alternates: { canonical: "/request-staff" },
  openGraph: {
    title: "Request School Staff",
    description:
      "Share your open role, location, and schedule with FocusedEDU, then book a 30-minute Google Meet with our staffing team.",
    url: "/request-staff",
    type: "website",
    // Declaring openGraph replaces the inherited object, which drops the
    // root file-based image unless it is named here.
    images: ["/opengraph-image"],
  },
};
export default function RequestStaffPage() {
  return (
    <>
      <BreadcrumbJsonLd trail={[["Send a staffing request", "/request-staff"]]} />
      <PageHero
        eyebrow="For hiring teams"
        title="Tell us where you need support."
        subtitle="Start with the role, location, and schedule. We can discuss the remaining requirements together."
      >
        <Button href="#request-form">Start your request</Button>
      </PageHero>
      <section className="bg-mist py-10 lg:py-16">
        {/* Phones get the form straight after the hero, then the intro, then the proof. From lg the proof sits under the intro, beside the form. */}
        <div className="container-x grid items-start gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:grid-rows-[auto_1fr]">
          <div className="order-2 lg:order-none lg:col-start-1 lg:row-start-1">
            <h2 className="text-2xl font-semibold text-navy-950">
              A direct line to our team.
            </h2>
            <p className="mt-4 leading-relaxed text-slate-ink">
              We will review your opening with you, clarify the requirements,
              and discuss the staffing model before moving into a search. Send
              the form and you&apos;ll pick a time on our calendar right away.
            </p>
            <a
              href={"mailto:" + edu.contact.email}
              className="mt-6 block break-words font-semibold text-teal-700 underline"
            >
              {edu.contact.email}
            </a>
            <a
              href={edu.contact.phoneHref}
              className="mt-3 block font-semibold text-teal-700"
            >
              {edu.contact.phone}
            </a>
            <p className="mt-8 leading-relaxed text-slate-ink">
              Want the numbers for the request?{" "}
              <Link href="/tools/vacancy-cost-per-week" className="font-semibold text-teal-700 underline">
                Work out what the open seat costs your school each week
              </Link>
              , or{" "}
              <Link href="/tools/substitute-coverage-grader" className="font-semibold text-teal-700 underline">
                grade last month&apos;s substitute coverage
              </Link>
              .
            </p>
            <p className="mt-8 text-slate-ink">
              Applying for work?{" "}
              <Link
                href="/candidates"
                className="font-semibold text-teal-700 underline"
              >
                Use our candidate page
              </Link>
              .
            </p>
          </div>
          <div id="request-form" className="order-1 min-w-0 lg:order-none lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <StaffingRequest />
          </div>
          <ProofStrip className="order-3 lg:order-none lg:col-start-1 lg:row-start-2" />
        </div>
      </section>
    </>
  );
}
