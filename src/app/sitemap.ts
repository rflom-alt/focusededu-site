import type { MetadataRoute } from "next";
import { posts } from "@/lib/posts";
import { guides } from "@/lib/guides";
import { caseStudies } from "@/lib/case-studies";
import { servicePages } from "@/lib/service-pages";
import { subGuides, HUB_SLUG, HUB_CHECKED, checkedOn } from "@/lib/sub-guides";
import { comparePages, COMPARE_BASE, COMPARE_UPDATED, COMPARE_HUB_UPDATED, COMPARE_LINK_HUBS, COMPARE_LINK_STATES } from "@/lib/compare-pages";
import { stateComparePages, STATE_COMPARE_UPDATED } from "@/lib/compare-state-pages";
import { stateOf } from "@/components/tools/ToolLinks";
import { CASELOAD, CASELOAD_DAY, CASELOAD_LINK_SLUGS, REQUEST_FORM, REQUEST_FORM_DAY } from "@/lib/tools/registry";
import { RANKING_PATH, RANKING_PUBLISHED } from "@/lib/support-staff-ranking";
import { BRIEFING_PATH, BRIEFING_UPDATED, ISSUES } from "@/lib/briefing";
import { getOpenSchoolJobsFresh } from "@/app/jobs/jobs-feed";
import {
  CROSS_DOMAIN_CANONICAL_POSTS,
  CROSS_DOMAIN_CANONICAL_ROUTES,
} from "@/lib/cross-domain-canonicals";

const BASE = "https://www.focusedu-staffing.com";

// Job listings come from the live job board, so the sitemap is built per request.
// With `revalidate` here Vercel kept serving one copy for days (it listed roles
// filled 4 days earlier, which Google reported as 404s in a sitemap).
export const dynamic = "force-dynamic";

/** Case studies carry no date of their own; this is when their copy last changed. */
const CASE_STUDIES_UPDATED = "2026-07-21";

/** /jobs and its detail pages launched on this date. */
const JOBS_LAUNCHED = "2026-10-18";

/**
 * `post.updated` is a DISPLAY date ("Jun 26, 2026"); `post.iso` is sortable.
 * Feeding the display string straight into `lastModified` emits
 * `<lastmod>Jun 26, 2026</lastmod>`, which is not the W3C Datetime the sitemap
 * protocol requires — crawlers discard it. Normalise to YYYY-MM-DD, and fall
 * back to the ISO field whenever the display string will not parse.
 */
function lastmod(updated: string | undefined, iso: string): string {
  for (const candidate of [updated, iso]) {
    if (!candidate) continue;
    const t = Date.parse(candidate);
    if (!Number.isNaN(t)) return new Date(t).toISOString().slice(0, 10);
  }
  // Every post must advertise a real date; fail the build rather than emit an
  // empty or invalid <lastmod>.
  throw new Error(`sitemap: post has no parseable date (updated=${updated}, iso=${iso})`);
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  /**
   * Every static route carries an explicit last-modified date (YYYY-MM-DD).
   * Set by hand on purpose: Vercel shallow-clones the repo, so git history is not
   * available at build time, and a date stamped at build would claim every page
   * changed on every deploy. Bump the date whenever the page's content changes.
   */
  const STATIC_ROUTES: { path: string; updated: string }[] = [
    { path: "", updated: "2026-12-22" },
    { path: "/for-schools", updated: "2026-11-23" },
    { path: "/candidates", updated: "2026-12-23" },
    // Candidate guides: how to become a substitute teacher, by state (src/lib/sub-guides.ts).
    { path: `/${HUB_SLUG}`, updated: HUB_CHECKED.iso },
    ...subGuides.map((g) => ({ path: `/${g.slug}`, updated: checkedOn(g).iso })),
    { path: "/about", updated: "2026-10-29" },
    { path: "/about/robert-flom", updated: "2026-09-07" },
    { path: "/our-impact", updated: "2026-10-18" },
    { path: "/resources", updated: REQUEST_FORM_DAY },
    { path: "/tools", updated: REQUEST_FORM_DAY },
    { path: "/tools/vacancy-cost-per-week", updated: "2026-11-28" },
    { path: "/tools/substitute-coverage-grader", updated: "2026-12-30" },
    { path: REQUEST_FORM.path, updated: REQUEST_FORM_DAY },
    { path: CASELOAD.path, updated: CASELOAD_DAY },
    // The Tuesday Brief (src/lib/briefing.ts): its page and every issue.
    { path: BRIEFING_PATH, updated: BRIEFING_UPDATED },
    ...ISSUES.map((i) => ({ path: `${BRIEFING_PATH}/${i.slug}`, updated: i.published })),
    { path: "/case-studies", updated: "2026-07-21" },
    { path: "/references", updated: "2026-08-12" },
    { path: "/services", updated: "2026-12-23" },
    { path: "/platform", updated: "2026-12-10" },
    { path: "/platform/fsg-match", updated: "2026-11-13" },
    { path: "/platform/verifai", updated: "2026-12-10" },
    { path: "/platform/fsg-go", updated: "2026-12-30" },
    { path: "/book-a-call", updated: "2026-12-22" },
    { path: "/request-staff", updated: "2026-12-22" },
    { path: "/pilot", updated: "2026-12-22" },
    { path: "/jobs", updated: "2026-12-23" },
    { path: "/blog", updated: "2026-12-10" },
    { path: "/resources/2026-k12-staffing-report", updated: "2026-09-29" },
    { path: RANKING_PATH, updated: RANKING_PUBLISHED },
    // FocusedEDU vs ESS / Kelly Education / Edustaff / Swing Education, and the alternatives hub (src/lib/compare-pages.ts).
    { path: COMPARE_BASE, updated: COMPARE_HUB_UPDATED },
    ...comparePages.map((p) => ({ path: `${COMPARE_BASE}/${p.slug}`, updated: COMPARE_UPDATED })),
    // Indiana and New Jersey substitute agencies compared (src/lib/compare-state-pages.ts).
    ...stateComparePages.map((p) => ({ path: `${COMPARE_BASE}/${p.slug}`, updated: STATE_COMPARE_UPDATED })),
    { path: "/privacy", updated: "2026-10-13" },
    { path: "/terms", updated: "2026-10-15" },
    { path: "/cookies", updated: "2026-07-21" },
  ];

  // If the board is down, publish the sitemap without job URLs rather than failing it.
  const openJobs = await getOpenSchoolJobsFresh().catch(() => []);
  const newestPosting = openJobs.map((j) => j.datePosted.slice(0, 10)).sort().at(-1) ?? "";

  const staticRoutes = STATIC_ROUTES
    // A sitemap must only advertise canonical URLs. Routes that canonicalise
    // to the parent domain are deliberately withheld (Decision 8).
    .filter((r) => !(r.path in CROSS_DOMAIN_CANONICAL_ROUTES))
    .map((r) => ({
      url: `${BASE}${r.path}`,
      // /jobs changes whenever a role is posted: its date is the newest posting's when that is later.
      lastModified: r.path === "/jobs" ? [r.updated, newestPosting].sort().at(-1)! : r.updated,
      changeFrequency: "weekly" as const,
      priority: r.path === "" ? 1 : 0.7,
    }));

  const blog = posts
    .filter((p) => !(p.slug in CROSS_DOMAIN_CANONICAL_POSTS))
    .map((p) => ({
      url: `${BASE}/blog/${p.slug}`,
      lastModified: lastmod(p.updated, p.iso),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }));

  const cases = caseStudies.map((c) => ({
    url: `${BASE}/case-studies/${c.slug}`,
    lastModified: CASE_STUDIES_UPDATED,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  // 2026-11-28: every service and state page gained the "Work out your numbers" block (tools, state substitute
  // limit), so none is older than that day.
  const TOOL_LINKS_DAY = "2026-11-28";
  // 2026-12-10: the national hubs and the state and metro pages in COMPARE_LINK_STATES gained the
  // "Comparing staffing agencies?" block; 2026-12-17 it gained the Indiana and New Jersey comparisons.
  const comparedOn = (p: (typeof servicePages)[number]) => {
    const st = stateOf(p.areaServed);
    return COMPARE_LINK_HUBS.includes(p.slug) || (st !== null && COMPARE_LINK_STATES.includes(st));
  };
  // 2026-12-24: every state and metro substitute page opens with the short answer for people who want to substitute.
  const JOB_SEEKER_DAY = "2026-12-24";
  const services = servicePages.map((p) => ({
    url: `${BASE}/${p.slug}`,
    lastModified: [p.updated, TOOL_LINKS_DAY, p.slug.startsWith("substitute-teacher-staffing-") ? JOB_SEEKER_DAY : "", comparedOn(p) ? COMPARE_HUB_UPDATED : "", CASELOAD_LINK_SLUGS.includes(p.slug) ? CASELOAD_DAY : ""].sort().at(-1)!,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  // A detail page is never older than the day /jobs launched, and a role
  // posted after that carries its own posting date.
  const jobs = openJobs.map((j) => {
    const posted = j.datePosted.slice(0, 10);
    return {
      url: `${BASE}/jobs/${j.slug}`,
      lastModified: posted > JOBS_LAUNCHED ? posted : JOBS_LAUNCHED,
      changeFrequency: "daily" as const,
      priority: 0.6,
    };
  });

  // The leadership guides (src/lib/guides): each carries its own date.
  const guidePages = guides.map((g) => ({
    url: `${BASE}/resources/${g.data.slug}`,
    lastModified: g.updated,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...guidePages, ...services, ...cases, ...blog, ...jobs];
}
