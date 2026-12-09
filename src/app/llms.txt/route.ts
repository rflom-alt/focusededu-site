import { buildLlmsTxt } from "@/lib/llms";

/**
 * Built per request, like the sitemap: it lists the open jobs read from the job board, and a cached copy of a
 * route like this stayed frozen on Vercel for days (src/app/sitemap.ts).
 */
export const dynamic = "force-dynamic";

export async function GET() {
  return new Response(await buildLlmsTxt(), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
}
