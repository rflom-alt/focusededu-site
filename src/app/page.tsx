import type { Metadata } from "next";
import { ToolLinks } from "@/components/tools/ToolLinks";
import { edu } from "@/lib/content";
import { Hero } from "@/components/sections/Hero";
import { Community } from "@/components/sections/Community";
import { StatBand } from "@/components/sections/StatBand";
import { Differentiators } from "@/components/sections/Differentiators";
import { RegionScarcity } from "@/components/sections/RegionScarcity";
import { Testimonials } from "@/components/sections/Testimonials";
import {
  RoleRoutes,
  HiringProcess,
  StaffingOptions,
  BuyerFaq,
  LocationLinks,
  BuyerCta,
} from "@/components/sections/BuyerJourney";

// The title leads with the two phrases schools actually search — "K-12 staffing"
// and "substitute teachers" — and keeps the full brand name for entity matching.
const TITLE = "K-12 Staffing & Substitute Teachers | FocusedEDU Staffing Group";
const DESCRIPTION =
  "K-12 staffing agency for substitute teachers, special education teachers, and paraprofessionals — PA, NJ, DE, MD, DC, NY, and school districts nationwide. Temp-to-perm at no cost.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/",
    type: "website",
  },
};

export default function Home() {
  return (
    <>
      {/* Proof sits in the first screen (a named signed letter) and straight after it (the numbers). */}
      <Hero hero={edu.hero} cta={edu.cta} />
      <StatBand stats={edu.stats} />
      <RoleRoutes />
      <Testimonials testimonials={edu.testimonials} />
      <Differentiators items={edu.differentiators} />
      <HiringProcess />
      <StaffingOptions />
      <RegionScarcity />
      <ToolLinks heading="Work out your staffing numbers first" />
      <BuyerFaq />
      <Community
        community={edu.community}
        cta={{ label: "See our community work", href: "/our-impact" }}
      />
      <LocationLinks />
      <BuyerCta />
    </>
  );
}
