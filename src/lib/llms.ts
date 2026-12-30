/**
 * Source of truth for /llms.txt and /llms-full.txt.
 *
 * Both are served by route handlers (not static files in public/) so the
 * article index regenerates from posts-data.json on every build — publishing a
 * post updates them with no extra step.
 */
import { STATE_RULES, citesOf } from "@/lib/tools/caseload";
import { subGuides, subGuideHub, HUB_SLUG } from "@/lib/sub-guides";
import { posts } from "./posts";
import { getOpenSchoolJobsFresh, type Job } from "@/app/jobs/jobs-feed";
import { guides } from "@/lib/guides";
import { caseStudies } from "./case-studies";
import { platform } from "./platform";
import { ISSUES } from "./briefing";
import { metroIndex, metroPages } from "./metro-pages";
import { comparePages, compareHub, COMPARE_BASE, COMPARE_CHECKED, SCOOT_CHECKED, scootSources } from "./compare-pages";
import { stateComparePages, STATE_COMPARE_BASE } from "./compare-state-pages";

export const SITE = "https://www.focusedu-staffing.com";

/** Cluster pillars — the entry points we most want an answer engine to read. */
const PILLAR_SLUGS = [
  "best-k12-staffing-agencies-for-schools-2026",
  "best-substitute-teacher-staffing-agencies-2026",
  "7-questions-that-reveal-a-great-k12-staffing-partner",
  "the-state-of-automated-teacher-credentialing-trends-and-compliance-in-2026",
  "strategic-school-district-recruitment-services-the-2026-guide-for-k-12-administrators",
  "beyond-the-backup-plan-a-strategic-guide-to-instructional-continuity-services-in-k-12",
];

const PROFILE = `# FocusedEDU

> FocusedEDU (FocusedEDU Staffing Group) is a premium K-12 education staffing agency — substitute teachers, special education teachers, paraprofessionals, and related-service providers — founded by a former teacher (Robert Flom). It recruits, screens and clears candidates that schools meet and choose, and is part of Focused Staffing Group, based in Wayne, Pennsylvania. Tagline: "Our focus begins with you."

## Services
- [Substitute teacher staffing agency](${SITE}/substitute-teacher-staffing): Day-to-day, long-term, building, and special education substitutes.
- [Special education staffing agency for school districts](${SITE}/special-education-staffing): Certified special education teachers, paraprofessionals, and related-service providers for vacancies, leaves, caseload overflow, and compensatory services. The page sets out what IDEA requires of special education personnel (34 CFR 300.156) and answers which agencies handle long-term special education placements.
- [Paraprofessional staffing agency](${SITE}/paraprofessional-staffing): Classroom aides, 1:1 aides and behavior support aides, and how to choose an agency for them.
- [Related services](${SITE}/related-services-staffing): Speech-language, occupational, and physical therapy professionals.
- [School nurse staffing](${SITE}/school-nurse-staffing): RNs and LPNs for schools, with the paraprofessionals who work beside them, and what Pennsylvania and New Jersey ask of a school nurse.
- [School mental health staffing](${SITE}/school-mental-health-staffing): School counselors, school psychologists and school social workers: who may do evaluations, IEP counseling and crisis work, with the Pennsylvania, New Jersey, New York and California rules; the recommended caseloads (250, 500 and 250 students to one); which seat to fill first; onsite or virtual; and what to check before the start date.
- [School-based behavioral support](${SITE}/school-based-behavioral-health-staffing): Professionals for your student support team.
- [K-12 education staffing agency](${SITE}/k12-education-staffing): What an education staffing agency does, the arrangements, the roles, what it costs, and how to choose one; every role in the building, for schools and districts nationwide.
- [Staffing for K-12 schools and districts](${SITE}/for-schools): candidates you meet and choose, and automated credentialing for schools and districts.
- [School district staffing vendor](${SITE}/school-district-staffing-vendor): the education staffing vendor schools call when the incumbent can't fill.
- [Staffing a multi-site charter network](${SITE}/staffing-a-multi-site-charter-network): how multi-site charter networks staff special education across every campus: LEA compliance and credentialing at scale.
- [Education staffing RFP and contract experience](${SITE}/education-staffing-rfp-experience): for districts evaluating education staffing vendors; verifiable outcomes.
- [How education staffing agency pricing works](${SITE}/education-staffing-agency-cost): what a bill rate covers and where fees hide.
- [The 2026 State of K-12 Staffing report](${SITE}/resources/2026-k12-staffing-report): the numbers behind the teacher, substitute, paraprofessional and mental-health gaps, plus district fixes.
- [2026 state ranking: where schools struggle most to fill substitute, paraprofessional and special education roles](${SITE}/resources/state-ranking-substitute-paraprofessional-special-education-2026): all 50 states and DC scored 0 to 100 on six federal indicators (IDEA Section 618 2023-24, NCES fall 2023 enrollment, BLS OEWS May 2025); top five Indiana, District of Columbia, Delaware, Oklahoma, Texas; method, weights and a CSV of every input.

## Why FocusedEDU is different
- Founded and run by a former K-12 teacher, not recruiters who fell into the space.
- 12 years of experience.
- You meet the candidates and make the call — we recruit, screen and set up interviews.
- Automated credentialing that cuts time-to-hire roughly in half.
- Temp-to-perm — evaluate a professional before committing; converting a worker to your own staff is free after 800 hours worked.
- Substitutes are paid weekly (Fridays) and pick up shifts in a mobile app.
- Community mission: school-supply and backpack donation drives for partner districts.

## Proof (client-attested outcomes)
- Odyssey Public Charter School (Wilmington, DE): 120+ placements across the school; 95% day-to-day substitute fill rate, a 40%+ improvement over the previous provider; partner since 2021.
- IDEA Public Charter School (Washington, DC): 100% of open certified special-education teacher roles filled, 100% retention, filled within two weeks; partner since 2022.
- First Philadelphia Preparatory Charter School (Philadelphia, PA): 100% retention on certified special-education teachers, filled within two weeks; partner since 2021.
- Cesar Chavez Public Charter School (Washington, DC): four qualified candidates presented per opening; 414 students, grades 6–12.
- 8 published letters of recommendation from named school leaders (superintendents, principals, and HR directors across NJ, PA, DE, and CO): ${SITE}/references

## Software: ${platform.name}
${platform.lede}
${platform.products
  .map((p) =>
    [
      `- [${p.name}](${SITE}/platform/${p.slug}): ${p.summary}`,
      ...(p.answer ? [`  ${p.answer.body}`] : []),
      ...(p.ownSite ? [`  ${p.ownSite.before}[${p.ownSite.label}](${p.ownSite.href})${p.ownSite.after}`] : []),
      ...(p.reading?.guides ?? []).map((g) => `  - Guide: [${g.title}](${SITE}${g.href}): ${g.body}`),
    ].join("\n"),
  )
  .join("\n")}

## How staffing works
Share your role, location, schedule, and required qualifications. Our team recruits and screens candidates, coordinates interviews, and handles credentialing and documentation. You make the hiring decision.

## Key pages
- Home: ${SITE}/
- Staffing request: ${SITE}/request-staff
- Book a 30-minute discovery call: ${SITE}/book-a-call
- The thirty-day pilot (one role, or one building's substitute coverage, one-page letter, standard hourly rate, review call on day 25, ends by itself on day 30): ${SITE}/pilot
- Services: ${SITE}/services
- ${platform.name}: ${SITE}/platform
- Resources: ${SITE}/resources
- Blog: ${SITE}/blog
- Our impact (school-supply and backpack donation drives): ${SITE}/our-impact
- Tools for school leaders (hub of the free tools and The Tuesday Brief): ${SITE}/tools
- Free tool, what a vacancy costs a school each week: ${SITE}/tools/vacancy-cost-per-week . Short answer: an open teaching seat first costs time; a teacher with 5 periods a day leaves 25 class periods a week for others to cover, about 18.75 staff hours if teachers give up 45-minute planning periods. A special education seat also puts each IEP's weekly service minutes at risk (34 CFR 300.323, 300.320, 300.156), and states cap how long one substitute may stay in one seat (Pennsylvania 20 days on a day-to-day permit, PDE CSPG 13; New Jersey 20 days in one classroom or 40 with an extension, NJDOE October 2023 memo; New York 40 days a year in one school for an uncertified substitute, up to 90 with the superintendent's sign-off, NYSED). Dollars only from the school's own figures or NCTQ's published substitute pay of $98 to $148 a day (124 large districts, 2019). Last checked 28 November 2026.
- Free tool, substitute coverage grader: ${SITE}/tools/substitute-coverage-grader . Short answer: Frontline Education reported a national average substitute fill rate of 82% in 2017-18; the grader gives a C from 82%, a B from 90% and an A from 95%. Requests entered a day or less ahead fill at 74% or lower; more than three days ahead, over 90% (Frontline). About 64% of listed subs worked at least one day in 2022-23, averaging 41 days (Frontline). Grade = weighted letters: fill rate 40, late requests 25, list depth 25, subs who worked 10. Last checked 28 November 2026.
- Free tool, substitute teacher request form and tracker: ${SITE}/tools/substitute-teacher-request-form . A substitute request form and a teacher absence form to fill in on the page, then print or copy as an email or text; the same forms in Word; and an Excel tracker (also for Google Sheets) that works out the fill rate by month and by building. Short answer: a substitute request needs the date, start and end times, school, room, grade and subject, who to report to, where the lesson plans are, any duties, and a number to answer. Leave out the reason for the absence, student names and health details. Nothing typed is sent or saved.
- Free tool, how many therapists does your caseload need: ${SITE}/tools/therapist-caseload-calculator . Short answer: (weekly individual IEP minutes + group minutes / students in a group) / 60, divided by the hours one provider has left for services after evaluations, paperwork, meetings and travel, gives the full-time providers needed. Run it once for each service. State limits on one speech caseload: 65 in Pennsylvania (itinerant support, 22 Pa. Code 14.105), New York (8 NYCRR 200.6(e)) and Kentucky (five-day week, KRS 334A.190 and 201 KAR 17:038; lower for part-time); 60 in Illinois, Michigan and South Carolina; 68 in Virginia (itinerant); 50 in Nevada (10% more allowed without approval); 80 school-age students with disabilities in Ohio, which also sets 50 for OT, 50 for PT and 125 for school psychologists. The special education regulations of New Jersey and Maryland set no caseload number. Last checked 24 December 2026.
- The Tuesday Brief, a weekly email for school HR leaders and principals (three items every Tuesday: a rule that changed, a date to plan around, a number from a published source, each with its source and one thing to do): ${SITE}/briefing
${ISSUES.map((i) => `- The Tuesday Brief, issue ${i.number} (${i.date}): ${i.title}. ${i.summary} Sources: ${i.items.flatMap((it) => it.sources.map((x) => x.name)).join("; ")}. ${SITE}/briefing/${i.slug}`).join("\n")}
- About: ${SITE}/about
- For professionals: ${SITE}/candidates
- FSG Go for contractors placed by FocusedEDU (sign in, confirm a week, see pay; runs in the phone's browser): https://www.focused-staffing.com/candidates/fsg-go
- School reference letters: ${SITE}/references
- School partnership case studies: ${SITE}/case-studies

## Where we work
FocusedEDU staffs K-12 schools nationwide. Home markets, named first: Pennsylvania, New Jersey, Delaware, Maryland, Washington, DC, and New York; also on the client list: Colorado and North Carolina. State-by-state substitute pages below cover all 50 states plus DC and Philadelphia.
- [Pennsylvania](${SITE}/pennsylvania-education-staffing)
- [Philadelphia](${SITE}/philadelphia-education-staffing)
- [New Jersey](${SITE}/new-jersey-education-staffing)
- [Delaware](${SITE}/delaware-education-staffing)
- [Maryland](${SITE}/maryland-special-education-staffing)
- [Washington, DC](${SITE}/washington-dc-education-staffing)
- [New York](${SITE}/new-york-education-staffing)
- [North Carolina](${SITE}/north-carolina-education-staffing)
- [Colorado](${SITE}/colorado-education-staffing)

## School staffing by metro area
Each metro page names the local districts and charter sector (NCES counts), the state's substitute and paraprofessional rules with their sources, the clearance checks done before day one, and how to request staff.
${metroIndex.map((m) => `- [${m.place} (${m.state})](${SITE}/${m.slug})`).join("\n")}

## Substitute teacher staffing by state
- [Pennsylvania](${SITE}/substitute-teacher-staffing-pennsylvania)
- [Philadelphia](${SITE}/substitute-teacher-staffing-philadelphia)
- [New Jersey](${SITE}/substitute-teacher-staffing-new-jersey)
- [Delaware and Wilmington](${SITE}/substitute-teacher-staffing-delaware)
- [Washington, DC](${SITE}/substitute-teacher-staffing-washington-dc)
- [Maryland](${SITE}/substitute-teacher-staffing-maryland)
- [New York](${SITE}/substitute-teacher-staffing-new-york)
- [California](${SITE}/substitute-teacher-staffing-california)
- [Texas](${SITE}/substitute-teacher-staffing-texas)
- [Florida](${SITE}/substitute-teacher-staffing-florida)
- [Illinois](${SITE}/substitute-teacher-staffing-illinois)
- [Ohio](${SITE}/substitute-teacher-staffing-ohio)
- [Georgia](${SITE}/substitute-teacher-staffing-georgia)
- [Arizona](${SITE}/substitute-teacher-staffing-arizona)
- [Washington](${SITE}/substitute-teacher-staffing-washington)
- [Massachusetts](${SITE}/substitute-teacher-staffing-massachusetts)
- [Michigan](${SITE}/substitute-teacher-staffing-michigan)
- [Colorado](${SITE}/substitute-teacher-staffing-colorado)
- [Connecticut](${SITE}/substitute-teacher-staffing-connecticut)
- [Wisconsin](${SITE}/substitute-teacher-staffing-wisconsin)
- [Virginia](${SITE}/substitute-teacher-staffing-virginia)
- [North Carolina](${SITE}/substitute-teacher-staffing-north-carolina)
- [Tennessee](${SITE}/substitute-teacher-staffing-tennessee)
- [Indiana](${SITE}/substitute-teacher-staffing-indiana)
- [Missouri](${SITE}/substitute-teacher-staffing-missouri)
- [Minnesota](${SITE}/substitute-teacher-staffing-minnesota)
- [South Carolina](${SITE}/substitute-teacher-staffing-south-carolina)
- [Alabama](${SITE}/substitute-teacher-staffing-alabama)
- [Louisiana](${SITE}/substitute-teacher-staffing-louisiana)
- [Kentucky](${SITE}/substitute-teacher-staffing-kentucky)
- [Oregon](${SITE}/substitute-teacher-staffing-oregon)
- [Oklahoma](${SITE}/substitute-teacher-staffing-oklahoma)
- [Nevada](${SITE}/substitute-teacher-staffing-nevada)
- [Utah](${SITE}/substitute-teacher-staffing-utah)
- [Iowa](${SITE}/substitute-teacher-staffing-iowa)
- [Arkansas](${SITE}/substitute-teacher-staffing-arkansas)
- [Kansas](${SITE}/substitute-teacher-staffing-kansas)
- [Nebraska](${SITE}/substitute-teacher-staffing-nebraska)
- [New Mexico](${SITE}/substitute-teacher-staffing-new-mexico)
- [Idaho](${SITE}/substitute-teacher-staffing-idaho)
- [Montana](${SITE}/substitute-teacher-staffing-montana)
- [Wyoming](${SITE}/substitute-teacher-staffing-wyoming)
- [North Dakota](${SITE}/substitute-teacher-staffing-north-dakota)
- [South Dakota](${SITE}/substitute-teacher-staffing-south-dakota)
- [New Hampshire](${SITE}/substitute-teacher-staffing-new-hampshire)
- [Vermont](${SITE}/substitute-teacher-staffing-vermont)
- [Maine](${SITE}/substitute-teacher-staffing-maine)
- [Rhode Island](${SITE}/substitute-teacher-staffing-rhode-island)
- [West Virginia](${SITE}/substitute-teacher-staffing-west-virginia)
- [Mississippi](${SITE}/substitute-teacher-staffing-mississippi)
- [Hawaii](${SITE}/substitute-teacher-staffing-hawaii)
- [Alaska](${SITE}/substitute-teacher-staffing-alaska)

## Special education staffing by state
- [Pennsylvania](${SITE}/special-education-staffing-pennsylvania)
- [New Jersey](${SITE}/special-education-staffing-new-jersey)
- [Delaware](${SITE}/delaware-education-staffing)
- [Maryland](${SITE}/maryland-special-education-staffing)
- [Washington, DC](${SITE}/special-education-staffing-washington-dc)
- [New York](${SITE}/special-education-staffing-new-york)

## Paraprofessional staffing by state
- [Pennsylvania](${SITE}/paraprofessional-staffing-pennsylvania)
- [New Jersey](${SITE}/paraprofessional-staffing-new-jersey)
- [Delaware](${SITE}/paraprofessional-staffing-delaware)
- [Maryland](${SITE}/paraprofessional-staffing-maryland)
- [Washington, DC](${SITE}/paraprofessional-staffing-washington-dc)
- [New York](${SITE}/paraprofessional-staffing-new-york)
- [New York City](${SITE}/paraprofessional-staffing-new-york-city): NYC Public Schools' nomination route vs charter schools, NYSED teaching assistant titles since October 1, 2025, fingerprint clearance and 12:1:1, 8:1:1 and 6:1:1 special classes`;

const CONTACT = `## Contact
- Email: hello@focused-staffing.com
- Phone: (484) 482-8223
- Address: 175 Strafford Avenue, Suite One #208, Wayne, PA 19087`;

const stripLinks = (s: string) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

/** Short form for /llms.txt: the alternatives hub and each head-to-head, with its answer. */
function compareIndex(): string[] {
  return [
    "## Comparisons: FocusedEDU vs ESS, Kelly Education, Edustaff and Swing Education",
    `Every fact about another agency comes from that agency's own website, listed on each page and read on ${COMPARE_CHECKED}.`,
    `- [${compareHub.h1}](${SITE}${COMPARE_BASE}): ${compareHub.answer}`,
    ...comparePages.map((p) => `- [FocusedEDU vs ${p.competitor}](${SITE}${COMPARE_BASE}/${p.slug}): ${p.answer}`),
    ...stateComparePages.map((p) => `- [${p.h1}](${SITE}${STATE_COMPARE_BASE}/${p.slug}): ${p.answer}`),
    "",
  ];
}

/** Full form for /llms-full.txt: every table row, the questions and the sources. */
function compareFull(): string[] {
  const out: string[] = ["---", "", "# Comparisons (FocusedEDU vs other K-12 staffing agencies)", "", `## ${compareHub.h1}`, `URL: ${SITE}${COMPARE_BASE}`, "", compareHub.answer];
  for (const r of compareHub.rows) {
    out.push(`- ${r.label} FocusedEDU: ${r.us} ESS: ${r.ess} Kelly Education: ${r.kelly} Edustaff: ${r.edustaff} Swing Education: ${r.swing} Scoot Education: ${r.scoot}`);
  }
  out.push("", `Scoot Education sources (read ${SCOOT_CHECKED}): ${scootSources.map((x) => `${x.label} <${x.url}>`).join("; ")}`);
  for (const f of compareHub.faqs) out.push("", `Q: ${f.q}`, `A: ${stripLinks(f.a)}`);
  for (const p of comparePages) {
    out.push("", `## ${p.h1}`, `URL: ${SITE}${COMPARE_BASE}/${p.slug}`, "", p.answer);
    for (const r of p.rows) out.push(`- ${r.label}. FocusedEDU: ${r.us} ${p.competitor}: ${r.them}`);
    out.push("", stripLinks(p.aside));
    for (const s of p.sections) out.push("", `### ${s.heading}`, ...s.body.map(stripLinks));
    out.push("", `### ${p.aboutThem.heading}`, ...p.aboutThem.body);
    for (const f of p.faqs) out.push("", `Q: ${f.q}`, `A: ${stripLinks(f.a)}`);
    out.push("", `Sources (read ${COMPARE_CHECKED}): ${p.sources.map((x) => `${x.label} <${x.url}>`).join("; ")}`);
  }
  for (const p of stateComparePages) {
    out.push("", `## ${p.h1}`, `URL: ${SITE}${STATE_COMPARE_BASE}/${p.slug}`, "", p.answer);
    for (const a of p.agencies) {
      out.push(`- ${a.name}. Where it works: ${a.inState} Roles: ${a.roles} Who picks the person: ${a.picks} Hiring onto your own staff: ${a.perm}`);
    }
    out.push("", stripLinks(p.aside), "", `### ${p.chooseUs.heading}`, ...p.chooseUs.points.map((x) => `- ${x}`));
    for (const s of [p.proof, p.rules]) out.push("", `### ${s.heading}`, ...s.body.map(stripLinks));
    for (const f of p.faqs) out.push("", `Q: ${f.q}`, `A: ${stripLinks(f.a)}`);
    out.push("", `Sources: ${p.agencies.filter((a) => a.key !== "us").map((a) => `${a.name} (read ${a.readOn}): ${a.sources.map((x) => `<${x.url}>`).join(" ")}`).join("; ")}`);
    if (p.notCompared) out.push("", p.notCompared);
  }
  out.push("");
  return out;
}

function byDateDesc<T extends { iso: string }>(a: T, b: T) {
  return b.iso.localeCompare(a.iso);
}

/** "120+ placements across the school; 95% day-to-day substitute fill rate; …"
 *  Drops the "Partner since" stat — that year is stated separately. */
function statLine(stats: { value: string; label: string }[]): string {
  return stats
    .filter((s) => !/partner since/i.test(s.label))
    .map((s) => {
      // Lowercase the leading word so it reads as a phrase — unless it's an
      // acronym like "SPED-teacher roles filled".
      const label = /^[A-Z]{2,}/.test(s.label)
        ? s.label
        : s.label.charAt(0).toLowerCase() + s.label.slice(1);
      return `${s.value} ${label}`;
    })
    .join("; ");
}

/**
 * Every open school job, read from the job board on each request (never written by hand). Each line is the job's
 * own page here, its one canonical page. If the board does not answer, the section says where the list is.
 */
export function openJobsSection(jobs: Job[] | null): string[] {
  const head = `## Open school jobs${jobs ? ` (${jobs.length})` : ""}`;
  const intro = `Current K-12 openings from our job board, updated as roles open and close. All jobs: ${SITE}/jobs. People we place work as independent contractors.`;
  if (!jobs) return [head, intro, ""];
  const line = (j: Job) =>
    `- [${j.title}](${SITE}/jobs/${j.slug}): ${[[j.city, j.region].filter(Boolean).join(", ") || "location in posting", j.employmentLabel, j.pay ? `pays ${j.pay.label}` : ""].filter(Boolean).join("; ")}`;
  return [head, intro, ...[...jobs].sort((a, b) => b.datePosted.localeCompare(a.datePosted)).map(line), ""];
}

/** Short index: profile + open jobs + pillars + case studies + every article, one line each. */
export async function buildLlmsTxt(): Promise<string> {
  const jobs = await getOpenSchoolJobsFresh().catch(() => null);
  const pillars = PILLAR_SLUGS.map((s) =>
    posts.find((p) => p.slug === s),
  ).filter((p): p is NonNullable<typeof p> => Boolean(p));
  const pillarSet = new Set(PILLAR_SLUGS);
  const rest = [...posts]
    .filter((p) => !pillarSet.has(p.slug))
    .sort(byDateDesc);

  return [
    PROFILE,
    "",
    ...openJobsSection(jobs),
    "## Pillar guides (start here)",
    ...pillars.map(
      (p) => `- [${p.title}](${SITE}/blog/${p.slug}): ${p.excerpt}`,
    ),
    "",
    ...compareIndex(),
    "## Case studies",
    ...caseStudies.map(
      (c) =>
        `- [${c.school} — ${c.location}](${SITE}/case-studies/${c.slug}): ${statLine(c.stats)}. Partner since ${c.partnerSince}.`,
    ),
    "",
    "## For substitutes: how to become a substitute teacher, by state",
    `- [How to become a substitute teacher: requirements by state](${SITE}/${HUB_SLUG}): ${subGuideHub.answer}`,
    ...subGuides.map((g) => `- [How to become a substitute teacher in ${g.state}](${SITE}/${g.slug}): ${g.metaDescription}`),
    "",
    ...(guides.length
      ? [
          "## Leadership guides (long, sourced answers for decision makers)",
          ...guides.map(
            (g) => `- [${g.data.title}](${SITE}/resources/${g.data.slug}): ${g.data.answer}`,
          ),
          "",
        ]
      : []),
    `## All articles (${posts.length})`,
    ...rest.map((p) => `- [${p.title}](${SITE}/blog/${p.slug}): ${p.excerpt}`),
    "",
    CONTACT,
    "",
    `## Full text`,
    `- Every article in full: ${SITE}/llms-full.txt`,
    "",
  ].join("\n");
}

/** Convert an article's stored HTML to readable plain text. */
function htmlToText(html: string): string {
  return html
    .replace(/<h2[^>]*>/gi, "\n\n## ")
    .replace(/<h3[^>]*>/gi, "\n\n### ")
    .replace(/<\/h[23]>/gi, "\n")
    .replace(/<li[^>]*>/gi, "\n- ")
    .replace(/<\/(p|li|ul|ol|div)>/gi, "\n")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#8217;|&rsquo;/g, "’")
    .replace(/&#8216;|&lsquo;/g, "‘")
    .replace(/&quot;|&#8221;|&rdquo;/g, '"')
    .replace(/&#8220;|&ldquo;/g, '"')
    .replace(/&#8212;|&mdash;/g, "—")
    .replace(/&#8211;|&ndash;/g, "–")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/** Full corpus: profile, then every article's complete text. */

/** The tools' method and sources, in full, for llms-full.txt (2026-11-28). */
const TOOLS_FULL = `# Tools for school leaders (${SITE}/tools)

## What a vacancy costs a school each week (${SITE}/tools/vacancy-cost-per-week)
Question: what does an open teaching or special education seat cost a school each week?
Answer: first it costs time. A teacher with five periods a day leaves 25 class periods a week for someone else to cover; if teachers give up 45-minute planning periods, that is 18.75 staff hours a week. A special education seat also puts each IEP's service minutes at risk, and most states cap how many days one substitute may stay in the seat.
Method (a school week is five school days; every line uses the numbers the visitor types): class periods covered a week = periods a day x 5; staff hours = periods a week x minutes a period / 60; substitute days = 5 a week, checked against the state limit; IEP minutes at risk = weekly IEP service minutes x weeks open; student-days = students x 5 x weeks open; dollars a week only from the school's own pay figures, or 5 days at NCTQ's published $98 to $148 a day when a substitute covers and no pay is typed.
Worked example: a special education teacher's seat in Pennsylvania open 6 weeks, covered by teachers giving up planning periods, 5 periods of 45 minutes, 12 students, 1,500 IEP minutes a week, $30 per covered period: 25 periods a week, 18.75 staff hours a week (112.5 so far), 9,000 IEP minutes (150 hours) at risk, 360 student-days, $750 a week in coverage pay. A day-to-day substitute would have used 30 days, past Pennsylvania's 20-day limit.
State limits: Pennsylvania, 20 days on a day-to-day substitute permit (Type 06), then a long-term permit (Type 04): https://www.pa.gov/agencies/education/programs-and-services/educators/certification/certification-staffing/staffing-guidelines/cspg-13-emergency-permits . New Jersey, 20 days in one classroom, 40 with an extension: https://www.nj.gov/education/broadcasts/2023/oct/11/SubstituteCertificationServiceLimits.pdf . New York, 40 days a year in one school for a substitute with no certificate not working toward one, up to 90 with the superintendent's certification of a good faith search: https://www.nysed.gov/teaching-initiatives/substitute-teaching
Federal rules: 34 CFR 300.323 (https://www.ecfr.gov/current/title-34/section-300.323), 34 CFR 300.320 (https://www.ecfr.gov/current/title-34/section-300.320), 34 CFR 300.156 (https://www.ecfr.gov/current/title-34/section-300.156).
Other sources: NCTQ, Ensuring strong and stable substitute teacher pools, 7 November 2019 (https://www.nctq.org/research-insights/ensuring-strong-and-stable-substitute-teacher-pools/); NCES School Pulse Panel, May 2022, as reported by K-12 Dive on 7 July 2022: when no substitute was found, 74% of public schools had administrators cover, 71% used non-teaching staff, 68% used teachers on planning periods (https://www.k12dive.com/news/schools-report-continued-increase-in-chronic-absenteeism-behavioral-issues/626767/).
Last checked: 28 November 2026.

## Substitute coverage grader (${SITE}/tools/substitute-coverage-grader)
Question: what is a good substitute fill rate?
Answer: Frontline Education reported a national average fill rate of 82% in 2017-18. The grader gives a C from 82%, a B from 90% and an A from 95%. In Frontline's 2016 data, requests sent a day or less ahead filled at 74% or lower, so timing matters as much as list size.
Method: four numbers, each graded A (4 points) to F (0). Fill rate = filled / absences that needed a sub (A 95%+, B 90%, C 82%, D 74%). Late requests = requests sent the day before or the same day / absences (A 20% or fewer, B 35%, C 50%, D 65%). List depth = (subs on the list x 2.9) / absences, where 2.9 = 0.64 x 41 days / 9 months (A 1.25+, B 1.10, C 1.00, D 0.80). Subs who worked = subs with at least one day / subs listed (A 40%+, B 30%, C 20%, D 10%). Weights 40, 25, 25, 10; average 3.5+ is an A, 2.5 a B, 1.5 a C, 0.5 a D. The letter bands are FocusedEDU's; the figures they rest on are Frontline Education's.
Worked example: 220 absences, 176 filled (80%, D), 90 late (41%, C), 70 subs listed (depth 0.92, D), 25 worked (36%, B): grade 1.45, a D. Growing the list to 95 subs and sending 46 more requests two days ahead lifts it to 2.70, a B.
Sources: Frontline Education, substitute teacher shortage (fill rate 2017-18): https://www.frontlineeducation.com/solutions/absence-time/insights/substitute-teacher-shortage/ ; Frontline Education, request lead time and fill: https://www.frontlineeducation.com/blog/what-does-sherlock-holmes-have-to-say-about-absence-management/ ; Frontline Education, how many absences substitutes fill (2022-23): https://www.frontlineeducation.com/blog/how-many-absences-are-substitute-teachers-actually-filling/ ; NCES School Pulse Panel: https://ies.ed.gov/schoolsurvey/spp/
Last checked: 28 November 2026.

## Substitute teacher request form and tracker (${SITE}/tools/substitute-teacher-request-form)
Question: what should a substitute teacher request form include?
Answer: the date, start and end times, school, room, grade and subject, who to report to, where the lesson plans are, any duties, and a phone number for the answer. Leave out the reason for the absence, student names and health details.
Files, with no sign-up: request form in Word (${SITE}/downloads/substitute-teacher-request-form.docx), teacher absence form in Word (${SITE}/downloads/teacher-absence-form.docx), tracker in Excel, also for Google Sheets (${SITE}/downloads/substitute-teacher-tracker.xlsx).
Tracker method: fill rate = days filled by a substitute / days that needed one. A half day counts as 0.5. A day covered by the school's own staff counts as needed but not filled; cancelled and open days are left out.

## How many therapists does your caseload need? (${SITE}/tools/therapist-caseload-calculator)
Question: how many speech, OT, PT, counseling or school psychology providers do a school's IEPs need?
Answer: divide the weekly service hours by the hours one provider has left for services.
Method (one service at a time; every number is the visitor's own): service hours = (individual minutes + group minutes / students in a group) / 60; open hours for one provider = hours in the week less the share for evaluations, paperwork, meetings and travel; providers needed = service hours / open hours; hours not covered = service hours less the open hours of today's providers.
Worked example: 1,800 individual minutes and 3,600 group minutes a week in groups of three = 50 service hours; a 37.5-hour week with 40% for other work = 22.5 open hours; 2.22 full-time providers needed; with 1.5 today, 16.25 hours a week are not covered.
State rules:
${STATE_RULES.map((s) => `- ${s.name}: ${s.rule} ${citesOf(s).map((c) => `${c.source}: ${c.url}`).join(" ; ")}`).join("\n")}
Last checked: 24 December 2026.

## The Tuesday Brief (${SITE}/briefing)
A weekly email for school HR leaders and principals. Every Tuesday, three items: a rule that changed, a date on the hiring calendar, a number from a published source, each with its source and one thing to do this week.
${ISSUES.map((i) => `Issue ${i.number}, ${i.date} (${SITE}/briefing/${i.slug}), every link checked ${i.checked}:\n${i.items.map((it) => `- ${it.kind}: ${it.headline}. ${it.fact.join(" ")} To do: ${it.todo} Sources: ${it.sources.map((x) => `${x.name} (${x.url})`).join("; ")}`).join("\n")}`).join("\n\n")}
`;

export function buildLlmsFullTxt(): string {
  const out: string[] = [
    PROFILE,
    "",
    TOOLS_FULL,
    "",
    CONTACT,
    "",
    "---",
    "",
    `# Metro pages (${metroPages.length})`,
  ];

  // Metro pages (src/lib/metro-pages.ts): the two-sentence answer, the local sections and the questions.
  const plainLinks = (s: string) => s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, href) => (href.startsWith("/") ? label : `${label} <${href}>`));
  for (const m of metroPages) {
    out.push("", `## ${m.h1}`, `URL: ${SITE}/${m.slug}`, `Updated: ${m.updated}`, "", m.hero);
    for (const s of m.sections) out.push("", `### ${s.heading}`, plainLinks(s.body));
    out.push("", "### Questions");
    for (const f of m.faqs) out.push("", `Q: ${f.q}`, `A: ${f.a}`);
  }

  out.push("", ...compareFull());

  out.push("", "---", "", `# Case studies (${caseStudies.length})`);

  for (const c of caseStudies) {
    out.push(
      "",
      `## ${c.school} — ${c.location}`,
      `URL: ${SITE}/case-studies/${c.slug}`,
      `Partner since ${c.partnerSince}. Services: ${c.services}`,
      `Results: ${statLine(c.stats)}`,
      "",
      ...c.challenge,
      "",
      ...c.approach,
      "",
      ...c.results.map((r) => `- ${r}`),
    );
  }

  out.push("", "---", "", `# Articles (${posts.length})`);

  for (const p of [...posts].sort(byDateDesc)) {
    out.push(
      "",
      "---",
      "",
      `# ${p.title}`,
      `URL: ${SITE}/blog/${p.slug}`,
      `Published: ${p.iso}${p.updated ? ` · Updated: ${p.updated}` : ""} · ${p.readMinutes} min read`,
      `Summary: ${p.excerpt}`,
      "",
    );
    if (p.keyTakeaways?.length) {
      out.push("Key takeaways:", ...p.keyTakeaways.map((k) => `- ${k}`), "");
    }
    out.push(htmlToText(p.contentHtml));
    if (p.faqs?.length) {
      out.push("", "## Frequently asked questions");
      for (const f of p.faqs) out.push("", `Q: ${f.q}`, `A: ${f.a}`);
    }
  }

  for (const g of guides) {
    out.push(
      "",
      "---",
      "",
      `# ${g.data.title}`,
      `URL: ${SITE}/resources/${g.data.slug}`,
      `Published: ${g.published} · Updated: ${g.updated}`,
      `Summary: ${g.data.answer}`,
      "",
      "Key takeaways:",
      ...g.data.keyTakeaways.map((k) => `- ${k}`),
      "",
      htmlToText(g.data.bodyHtml),
      "",
      "## Frequently asked questions",
    );
    for (const q of g.data.faqs) out.push("", `Q: ${q.q}`, `A: ${q.a}`);
  }

  return out.join("\n") + "\n";
}
