import type { NextConfig } from "next";

// Defense-in-depth security headers. The site is static (no DB / no server-side
// code at request time), so these are belt-and-suspenders against clickjacking,
// MIME sniffing, and protocol downgrade.
const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
  {
    key: "Content-Security-Policy-Report-Only",
    value: [
      "default-src 'self'",
      "base-uri 'self'",
      "object-src 'none'",
      "frame-ancestors 'self'",
      "img-src 'self' data: https:",
      "font-src 'self' data:",
      "style-src 'self' 'unsafe-inline'",
      "script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com https://www.googletagmanager.com https://www.google-analytics.com",
      "connect-src 'self' https://crm.focused-staffing.com https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://api.indexnow.org",
      "frame-src 'self' https://crm.focused-staffing.com https://challenges.cloudflare.com https://www.youtube.com https://www.youtube-nocookie.com",
      "media-src 'self'",
    ].join("; "),
  },
];

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 604800,
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders },
      // The guides' printable and editable files are handed over by the form on
      // each guide. Keep them out of search so the guide page is what ranks.
      { source: "/downloads/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex" }] }];
  },
  // Legacy URLs from the WordPress migration that carried the numeric post ID
  // as the slug. Permanent so any accumulated link equity transfers.
  async redirects() {
    return [
      {
        source: "/blog/1388",
        destination: "/blog/american-education-on-the-brink-136000-teaching-jobs-at-risk",
        permanent: true,
      },
      // Retired: a digital-nomad travel guide that had nothing to do with K-12
      // staffing. Indexed since 2023, so send the URL somewhere useful.
      {
        source: "/blog/the-top-cities-to-work-remote-from-a-guide",
        destination: "/blog",
        permanent: true,
      },
      // Retired: third AutoSEO article on the same teacher-shortage topic. Was
      // live briefly on 2026-08-12 and submitted to IndexNow, so point the URL
      // at the guide we kept rather than letting it 404.
      {
        source: "/blog/how-to-solve-teacher-shortages-strategic-district-solutions-for-2026",
        destination: "/blog/teacher-shortage-solutions-for-schools-2026-strategic-guide",
        permanent: true,
      },
      // Consolidated 2026-08-17. AutoSEO produced several articles per topic
      // that targeted the same search intent under different titles — not
      // duplicate text (body similarity ~1%), but two URLs bidding for one
      // query, which splits ranking signals. The surviving URL in each pair is
      // the longer or better-linked one, and absorbed the other's unique FAQs.
      {
        source: "/blog/bcba-staffing-for-schools-the-2026-strategic-district-resource",
        destination: "/blog/bcba-staffing-for-schools-a-strategic-guide-for-2026",
        permanent: true,
      },
      {
        source: "/blog/how-to-solve-teacher-shortages-in-schools-a-2026-district-guide",
        destination: "/blog/teacher-shortage-solutions-for-schools-2026-strategic-guide",
        permanent: true,
      },
      {
        source: "/blog/strategic-long-term-substitute-teacher-placement-a-2026-district-guide",
        destination:
          "/blog/mastering-long-term-substitute-teacher-placement-a-strategic-guide-for-k-12-districts",
        permanent: true,
      },
      // Consolidated 2026-12-23: four long articles aimed at the same searches as the service pages. The service
      // page is the one that should answer "special education / paraprofessional / K-12 staffing agency".
      {
        source: "/blog/paraprofessional-staffing-for-k-12-securing-specialized-support-for-student-success",
        destination: "/paraprofessional-staffing",
        permanent: true,
      },
      {
        source: "/blog/sped-staffing-solutions-solving-the-crisis-with-educator-led-pipelines",
        destination: "/special-education-staffing",
        permanent: true,
      },
      {
        source: "/blog/the-definitive-guide-to-k-12-teacher-staffing-building-resilient-schools-in-2026",
        destination: "/k12-education-staffing",
        permanent: true,
      },
      {
        source: "/blog/partnering-for-success-school-district-staffing-partners",
        destination: "/k12-education-staffing",
        permanent: true,
      },
      // Consolidated 2026-12-24: two older head-to-head articles aimed at the same searches as the compare
      // pages. Neither had a click in the last three months of search data. Their own questions and answers
      // moved onto the compare pages.
      {
        source: "/blog/focusededu-vs-kelly-education-2026",
        destination: "/compare/focusededu-vs-kelly-education",
        permanent: true,
      },
      {
        source: "/blog/swing-education-vs-focused-edu-2026-k-12-staffing-comparison",
        destination: "/compare/focusededu-vs-swing-education",
        permanent: true,
      },
      // WordPress dated permalinks (/2024/01/22/<slug>/). The migration kept
      // every slug and only dropped the date prefix, so the old URL maps to
      // the new one by construction. Search Console reported two of these as
      // 404s on 2026-09-06 — both posts are still live under /blog — and a
      // pattern catches the rest of that era instead of waiting for Google to
      // surface them one at a time.
      {
        source: "/:year(\\d{4})/:month(\\d{2})/:day(\\d{2})/:slug",
        destination: "/blog/:slug",
        permanent: true,
      },
      // The old blog index. Its posts live at /blog now.
      {
        source: "/blog-resources",
        destination: "/blog",
        permanent: true,
      },
      // The sales team's HubSpot sequences link "Book a call below" to the
      // WordPress-era /book-a-meeting1/, which the rebuild dropped -- every
      // first email in every state sequence was sending districts to a 404.
      // Temporary on purpose: once the sales team books through the CRM this
      // should point at that page instead, and a 308 would stay cached in the
      // browsers of everyone who already clicked.
      {
        source: "/book-a-meeting1",
        destination: "/book-a-call",
        permanent: false,
      },
      {
        source: "/book-a-meeting",
        destination: "/book-a-call",
        permanent: false,
      },
      // Addresses with a stray number stuck on the end (/new-jersey-education-staffing-270, /request-staff-83).
      // Search Console listed about 45 of them as 404s on 2026-12-28; none was ever a page here. Each goes to the
      // page it names. Two or more letters must come before the number, so slugs ending "-k-12" are left alone.
      {
        source: "/:page([a-z0-9-]*[a-z]{2,})-:n(\\d{1,3})",
        destination: "/:page",
        permanent: true,
      },
      {
        source: "/case-studies/:page([a-z0-9-]*[a-z]{2,})-:n(\\d{1,3})",
        destination: "/case-studies/:page",
        permanent: true,
      },
      {
        source: "/blog/:page([a-z0-9-]*-2026)-:n(\\d{1,3})",
        destination: "/blog/:page",
        permanent: true,
      },
      // The old site's contact page.
      { source: "/connect", destination: "/book-a-call", permanent: true },
      // Renamed file: "outline" became "template".
      {
        source: "/downloads/school-board-proposal-outline-for-contracted-staffing.pdf",
        destination: "/downloads/school-board-proposal-template-for-contracted-staffing.pdf",
        permanent: true,
      },
      // Common paths people type or old sites link to. None of these exist as
      // pages here, so without a redirect they 404; 308 passes any link equity
      // to the page that actually answers the visit.
      { source: "/home", destination: "/", permanent: true },
      { source: "/employers", destination: "/for-schools", permanent: true },
      { source: "/schools", destination: "/for-schools", permanent: true },
      { source: "/contact", destination: "/book-a-call", permanent: true },
      { source: "/contact-us", destination: "/book-a-call", permanent: true },
      { source: "/careers", destination: "/candidates", permanent: true },
      { source: "/job-seekers", destination: "/candidates", permanent: true },
      { source: "/educators", destination: "/candidates", permanent: true },
      { source: "/about-us", destination: "/about", permanent: true },
    ];
  },
};

export default nextConfig;
