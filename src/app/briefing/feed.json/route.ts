import { BRIEFING_NAME, BRIEFING_PATH, BRIEFING_UPDATED, ISSUES } from "@/lib/briefing";

/**
 * The Tuesday Brief as data: the newest issues, exactly as the pages print them (src/lib/briefing.ts).
 * Mission Control reads this each week and hands the newest issue to the CRM, which emails it to the
 * people who signed up once an administrator approves it there. Nothing here is private: it is the
 * same text as /briefing/<issue>.
 *
 * Built per request, like the sitemap and llms.txt: a cached copy of a route like this stayed frozen
 * on Vercel for days (src/app/sitemap.ts).
 */
export const dynamic = "force-dynamic";

const SITE_URL = "https://www.focusedu-staffing.com";

export function GET() {
  return Response.json(
    {
      name: BRIEFING_NAME,
      page: `${SITE_URL}${BRIEFING_PATH}`,
      updated: BRIEFING_UPDATED,
      issues: ISSUES.slice(0, 8).map((i) => ({ ...i, url: `${SITE_URL}${BRIEFING_PATH}/${i.slug}` })),
    },
    { headers: { "Cache-Control": "public, max-age=0, must-revalidate", "X-Robots-Tag": "noindex" } },
  );
}
