import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

/** Any address the site does not have: one way on for a school, one for a job seeker. */
export default function NotFound() {
  return (
    <PageHero
      eyebrow="Page not found"
      title="We can't find that page."
      subtitle="Looking for staff for your school? Start with our services. Looking for a school job? See the roles open now."
    >
      <Button href="/services" variant="primary" size="lg">
        Staffing for schools
      </Button>
      <Button
        href="/jobs"
        variant="ghost"
        size="lg"
        className="border border-white/25 hover:bg-white/5"
      >
        Open school jobs
      </Button>
    </PageHero>
  );
}
