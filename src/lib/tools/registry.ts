// The school leader's tools and the weekly brief, in one list (2026-11-28). The /tools hub, every tool page's
// sibling links, the block on service and state pages, the blog and guide block, the footer and llms.txt read
// from here, so a new tool is added once. `next` is the next step on FocusedEDU's offer ladder
// (fsg-console clients/ladder.json): after a tool, the next step is Request staff.

export type ToolEntry = {
  path: string;
  name: string;
  /** Plain link words, used where the link sits inside a sentence. */
  linkText: string;
  /** One or two short sentences: what it answers. */
  line: string;
  kind: "tool" | "briefing";
};

export const TOOLS: ToolEntry[] = [
  {
    path: "/tools/vacancy-cost-per-week",
    name: "What a vacancy costs a school each week",
    linkText: "work out what an open seat costs your school each week",
    line: "Type the open role, how long it has been open and how you cover it. See the class periods, staff hours and IEP minutes it takes each week.",
    kind: "tool",
  },
  {
    path: "/tools/substitute-coverage-grader",
    name: "Substitute coverage grader",
    linkText: "grade a month of your substitute coverage",
    line: "Type one month of your substitute numbers. Get a grade from A to F and the two changes that lift it most.",
    kind: "tool",
  },
  {
    path: "/briefing",
    name: "The Tuesday Brief",
    linkText: "read The Tuesday Brief",
    line: "Three things for school HR each Tuesday: a rule that changed, a date to plan around and a number, each with its source.",
    kind: "briefing",
  },
];

export const TOOLS_HUB = { path: "/tools", name: "Tools for school leaders" };
export const LADDER_NEXT = { path: "/request-staff", label: "Request staff", line: "Next step: tell us the roles, and we send a plan to fill them." };

/** Substitute limits the vacancy tool knows (src/lib/tools/vacancy.ts SUB_LIMITS), keyed by the state name on a page. */
export const STATE_SUB_LIMIT: Record<string, { short: string; source: string; url: string }> = {
  Pennsylvania: {
    short: "In Pennsylvania, a day-to-day substitute permit covers up to 20 days for one teacher. Past that, the school needs a long-term substitute permit.",
    source: "Pennsylvania Department of Education, CSPG 13",
    url: "https://www.pa.gov/agencies/education/programs-and-services/educators/certification/certification-staffing/staffing-guidelines/cspg-13-emergency-permits",
  },
  "New Jersey": {
    short: "In New Jersey, a substitute may serve 20 days in one classroom, or 40 with an extension the district asks for.",
    source: "New Jersey Department of Education, substitute service limits memo, October 2023",
    url: "https://www.nj.gov/education/broadcasts/2023/oct/11/SubstituteCertificationServiceLimits.pdf",
  },
  "New York": {
    short: "In New York, a substitute with no teaching certificate who is not working toward one may work 40 days a year in one school, or up to 90 with the superintendent's sign-off.",
    source: "New York State Education Department, Substitute Teaching",
    url: "https://www.highered.nysed.gov/tcert/certificate/substituteteaching.html",
  },
};

/** Blog posts and guides whose reader is filling an open seat, covering absences or staffing special education:
 *  they carry the tool links in the body. Job-seeker posts (résumés, interviews, salaries) do not. */
const TOOL_TOPIC_RE =
  /substitut|vacanc|coverage|special-education|special education|sped|\biep\b|paraprofessional|shortage|absence|unfilled|hard-to-fill|slp|therap|teacher-staffing|teacher-placement|staffing-agenc|staffing agenc|staffing-crisis|teaching-jobs|continuity|swing|kelly|soliant|sunbelt|best-k12|staffing-for-schools|counselor|social-worker|bcba|behavioral-health|philadelphia|new-jersey|emergency-permit|temp-to-perm|esser|burnout|educator-hiring|teacher-recruitment|related service/i;
const JOB_SEEKER_RE = /resume|cover-letter|interview|salary|online-application|for-education-professionals|teacher-onboarding/i;
export const isToolTopic = (slugAndTitle: string) => TOOL_TOPIC_RE.test(slugAndTitle) && !JOB_SEEKER_RE.test(slugAndTitle);
