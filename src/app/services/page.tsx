import type { Metadata } from "next";
import { ToolLinks } from "@/components/tools/ToolLinks";
import Link from "@/components/AppLink";
import { ArrowRight } from "lucide-react";
import { servicePages, type ServicePage } from "@/lib/service-pages";
import { servicesIndexCards } from "@/lib/services-index-cards";
import { edu } from "@/lib/content";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";
import { CompareLinks } from "@/components/compare/CompareLinks";

import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
export const metadata: Metadata = {
  title: "Education Staffing Services",
  description:
    "FocusedEDU staffing for K-12 schools nationwide — substitutes, special education, paraprofessionals, related services, and behavioral health. PA, NJ, DE, MD, DC, and NY first; state pages for the other 45.",
  alternates: { canonical: "/services" },
};

function Card({ p, level = 3 }: { p: ServicePage; level?: 3 | 4 }) {
  const Heading = level === 4 ? "h4" : "h3";
  return (
    <Link
      href={`/${p.slug}`}
      className="group flex h-full flex-col rounded-2xl border border-cloud bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-teal-500/40 hover:shadow-[0_30px_60px_-30px_rgba(6,10,31,0.18)]"
    >
      <Heading className="text-lg font-semibold leading-snug text-navy-950">{p.h1}</Heading>
      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-ink">
        {servicesIndexCards[p.slug] ?? p.hero}
      </p>
      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700">
        Learn more
        <ArrowRight
          className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
          aria-hidden
        />
      </span>
    </Link>
  );
}

export default function ServicesIndexPage() {
  const byLocation = servicePages.filter((p) => p.eyebrow.includes("·"));
  const byService = servicePages.filter((p) => !p.eyebrow.includes("·"));
  const startsWith = (prefix: string) => byLocation.filter((p) => p.slug.startsWith(prefix));
  const subs = startsWith("substitute-teacher-staffing-");
  const sped = startsWith("special-education-staffing-");
  const paras = startsWith("paraprofessional-staffing-");
  const grouped = new Set([...subs, ...sped, ...paras]);
  const locationGroups = [
    {
      title: "States and cities",
      intro: "Pages for our home markets, plus Colorado and North Carolina.",
      pages: byLocation.filter((p) => !grouped.has(p)),
    },
    {
      title: "Substitute teachers by state",
      intro:
        "In every state below, we recruit, clear, and place day-to-day, long-term, and special ed subs, substitute paras, and related-service providers. Each card names who we serve there and the state rules we handle.",
      pages: subs,
    },
    { title: "Special education by state", intro: "Special ed teams for our home markets.", pages: sped },
    { title: "Paraprofessionals by state", intro: "Paras and aides for our home markets.", pages: paras },
  ];

  return (
    <>
      <BreadcrumbJsonLd trail={[["Services", "/services"]]} />
      <PageHero
        eyebrow="Staffing services"
        title="Education staffing, by role and region."
        subtitle="Dedicated staffing, built around compliance, for the hard-to-fill K-12 roles that keep classes running. We work nationwide. Our home markets are Pennsylvania, New Jersey, Delaware, Maryland, Washington, DC, and New York, and sourced state pages cover districts across the country."
      >
        <Button href={edu.cta.primary.href} variant="primary" size="lg">
          Book a discovery call
        </Button>
      </PageHero>

      <section className="bg-white py-20 lg:py-28">
        <div className="container-x">
          <p className="mb-12 max-w-3xl text-lg leading-relaxed text-slate-ink">
            Education staffing means an agency recruits, screens, clears and places the people a school cannot hire
            fast enough on its own: substitutes, special education teachers, paraprofessionals, therapists and support
            staff. FocusedEDU does it for districts and charter schools nationwide; see how it works on our{" "}
            <Link href="/k12-education-staffing" className="font-semibold text-teal-700 underline underline-offset-4">
              K-12 education staffing agency
            </Link>{" "}
            page.
          </p>
          <h2 className="text-2xl font-semibold text-navy-950 sm:text-3xl">By service</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {byService.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 0.05}>
                <Card p={p} />
              </Reveal>
            ))}
          </div>

          <h2 className="mt-20 text-2xl font-semibold text-navy-950 sm:text-3xl">By location</h2>
          {locationGroups.map((g) => (
            <div key={g.title} className="mt-12">
              <h3 className="text-xl font-semibold text-navy-950">{g.title}</h3>
              <p className="mt-2 max-w-3xl text-slate-ink">{g.intro}</p>
              <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {g.pages.map((p, i) => (
                  <Reveal key={p.slug} delay={(i % 3) * 0.05}>
                    <Card p={p} level={4} />
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white pb-20 lg:pb-24">
        <div className="container-x mx-auto max-w-3xl">
          <CompareLinks />
        </div>
      </section>

      <ToolLinks tone="mist" />

      <CtaBand
        title="Need staffing support for hard-to-fill roles?"
        body="Talk with Focused Staffing Group about the roles you need now and next."
        primary={edu.cta.primary}
        secondary={edu.cta.secondary}
        note="Free 30-minute call · No cost · No obligation"
      />
    </>
  );
}
