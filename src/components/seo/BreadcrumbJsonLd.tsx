import { JsonLd } from "./JsonLd";

const SITE = "https://www.focusedu-staffing.com";

/**
 * BreadcrumbList for a hub page (2026-12-10, technical search pass): Home, then the page's place in the site as the
 * header and footer show it (nav labels), so the trail matches what a visitor sees. Paths are site-relative.
 */
export function BreadcrumbJsonLd({ trail }: { trail: [name: string, path: string][] }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [["Home", "/"] as [string, string], ...trail].map(([name, path], i) => ({
          "@type": "ListItem",
          position: i + 1,
          name,
          item: path === "/" ? SITE : SITE + path,
        })),
      }}
    />
  );
}
