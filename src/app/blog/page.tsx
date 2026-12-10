import type { Metadata } from "next";
import { posts } from "@/lib/posts";
import { edu } from "@/lib/content";
import { PageHero } from "@/components/ui/PageHero";
import { BlogExplorer } from "@/components/blog/BlogExplorer";
import { CtaBand } from "@/components/sections/CtaBand";
import { CompareLinks } from "@/components/compare/CompareLinks";
import Link from "@/components/AppLink";
import { ArrowRight } from "lucide-react";
import { RANKING_PATH, RANKING_TITLE } from "@/lib/support-staff-ranking";

import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
export const metadata: Metadata = {
  alternates: { canonical: "/blog" },
  title: "K-12 Staffing Insights & Resources",
  description:
    "Articles on K-12 hiring, retention, compliance, interview prep, and building stronger school teams — from the FocusedEDU team.",
};

const CATEGORY_ORDER = ["For schools", "For educators", "Industry news", "Case studies"];

const cards = posts.map((p) => ({
  title: p.title,
  date: p.date,
  excerpt: p.excerpt,
  img: p.img,
  href: `/blog/${p.slug}`,
  category: p.category,
}));

const categories = CATEGORY_ORDER.filter((c) => cards.some((p) => p.category === c));

export default function BlogIndexPage() {
  return (
    <>
      <BreadcrumbJsonLd trail={[["Blog", "/blog"]]} />
      <PageHero
        eyebrow="Blog"
        title="Insight for schools & educators."
        subtitle="Practical articles on hiring, retention, compliance, interview prep, and building stronger school teams."
      />
      <BlogExplorer posts={cards} categories={categories} />
      <section className="bg-white py-16">
        <div className="container-x mx-auto max-w-3xl">
          <Link
            href={RANKING_PATH}
            className="group mb-8 block rounded-2xl border border-teal-500/30 bg-teal-500/[0.05] p-7 transition hover:border-teal-500/60"
          >
            <span className="text-xs font-semibold uppercase tracking-wide text-teal-700">New research · 2026 state ranking</span>
            <span className="mt-2 block text-xl font-semibold text-navy-950 sm:text-2xl">{RANKING_TITLE}</span>
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700">
              See the ranking
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </span>
          </Link>
          <CompareLinks />
        </div>
      </section>
      <CtaBand
        title="Ready to build a stronger team?"
        body="See how a dedicated, exclusive talent pipeline changes the way your school hires."
        primary={edu.cta.primary}
        secondary={{ label: "Browse the job board", href: edu.jobBoard }}
        note="Free 30-minute call · No cost · No obligation"
      />
    </>
  );
}
