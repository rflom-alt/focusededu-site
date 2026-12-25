// The Tuesday Brief: FocusedEDU's weekly briefing for school HR leaders and principals.
// Fixed format: three items every Tuesday. Each item is one fact, its source, and one thing to do this week.
// The three kinds rotate in this order: a rule that changed, a date on the hiring calendar, a number from a
// published source. Every link is opened and checked on the day the issue is written ("checked").
// To publish a new issue: add it to the TOP of ISSUES, with a new slug (the Tuesday's date), and set
// BRIEFING_UPDATED to that date. The archive, the sitemap, llms.txt and the issue page follow from this file.

export type BriefSource = { name: string; url: string };
export type BriefItem = {
  kind: "The rule" | "The date" | "The number";
  headline: string;
  fact: string[];
  todo: string;
  sources: BriefSource[];
};
export type BriefIssue = {
  slug: string; // the Tuesday, YYYY-MM-DD
  number: number;
  date: string; // display date
  title: string;
  summary: string;
  /** The search description when the summary runs past 160 characters. */
  metaDescription?: string;
  checked: string; // the day every link was opened
  published: string; // YYYY-MM-DD, the day the issue went on the site (structured data and the sitemap)
  items: BriefItem[];
};

export const BRIEFING_NAME = "The Tuesday Brief";
export const BRIEFING_PATH = "/briefing";
// The day the newest issue went on the site (issue 1 went up early, on the Saturday before its Tuesday).
export const BRIEFING_UPDATED = "2026-12-25";

export const ISSUES: BriefIssue[] = [
  {
    slug: "2027-01-05",
    number: 2,
    date: "Tuesday, January 5, 2027",
    title: "Delaware's permit rule for aides, New Jersey's May 15 notice date, and one in three schools short in special education",
    summary:
      "Delaware now asks for a permit or a license from anyone working alone with students. New Jersey's May 15 notice date falls on a Saturday. A third of school leaders say special education is short of staff.",
    metaDescription:
      "Delaware asks aides who work alone with students for a permit. New Jersey's May 15 notice date is a Saturday. A third of schools are short in special education.",
    checked: "December 25, 2026",
    published: "2026-12-25",
    items: [
      {
        kind: "The rule",
        headline: "In Delaware, a paraprofessional who works alone with students needs a permit",
        fact: [
          "House Bill 97 was signed on September 2, 2025. It gave the state up to one year to put the rule in place, so it applies this school year.",
          "The law says no person may work in a public school unsupervised with students without a permit, an educator license or an approved professional license.",
          "It names paraprofessionals, classroom aides, student teachers and other student support staff. A substitute teacher who serves less than 12 weeks in a row in one school is exempt. So are transportation, nutrition, custodial and clerical staff.",
          "A permit lasts up to five years. The state can ask for its money back when a school knowingly keeps someone in a role that needs a permit for more than 90 days after hire without one.",
        ],
        todo:
          "List every aide and long-term substitute in your buildings, including people from an agency. Mark who has a permit or a license. For each substitute, count the weeks in a row at one school, and flag anyone near week 12.",
        sources: [
          { name: "Delaware General Assembly, House Bill 97 (summary and status)", url: "https://legis.delaware.gov/BillDetail/142023" },
          { name: "Laws of Delaware, the signed text of House Bill 97", url: "https://legis.delaware.gov/SessionLaws/Chapter?id=42348" },
        ],
      },
      {
        kind: "The date",
        headline: "Saturday, May 15, 2027: New Jersey's notice date for teachers without tenure",
        fact: [
          "By May 15, a New Jersey board must tell each teacher or administrator without tenure, in writing, whether there is a job for next year.",
          "A board that misses the date is treated as if it offered the job. In 2024 one board sent an assistant principal the notice on May 18. The state ordered the board to give the job back for the year, with back pay.",
          "This year May 15 is a Saturday. Your last school day before it is Friday, May 14.",
        ],
        todo:
          "Count back from May 14. Put the board meeting, the notices and the last classroom visits on the calendar now. Then start a list of the seats that may open, so you can post them in the spring and not in July.",
        sources: [
          { name: "New Jersey Commissioner of Education, decision 48-25 (quotes N.J.S.A. 18A:27-10 and 18A:27-11)", url: "https://nj.gov/education/legal/commissioner/2025/48-25.pdf" },
        ],
      },
      {
        kind: "The number",
        headline: "34% of school leaders say they are short of staff in special education",
        fact: [
          "The federal School Pulse Panel asked public schools in October 2024. It is the newest national count we found.",
          "Half of school leaders said their school was understaffed, up from 45% the year before. For special education, it was 34%.",
          "Classroom aide jobs were harder to keep filled than teaching jobs. About 7% of aide jobs were open, against 3% of teaching jobs.",
        ],
        todo:
          "Compare your own numbers. Divide your open aide jobs by all your aide jobs. If the answer is above 7%, ask which of those seats is written into a student's IEP, and fill those first.",
        sources: [
          { name: "National Center for Education Statistics, School Pulse Panel release, December 12, 2024", url: "https://nces.ed.gov/learn/press-release/public-school-leaders-reports-suggest-no-overall-change-number-teaching-positions-last-school-year" },
        ],
      },
    ],
  },
  {
    slug: "2026-12-01",
    number: 1,
    date: "Tuesday, December 1, 2026",
    title: "A new classroom monitor rule, the February 1 tax-form date, and New Jersey's open seats",
    summary:
      "Pennsylvania's classroom monitor permit is back with a 20-day limit and a June report. W-2 and 1099 forms are due February 1. New Jersey filled half its open teaching jobs last fall.",
    metaDescription:
      "Pennsylvania's classroom monitor permit is back with a 20-day limit. W-2 and 1099 forms are due February 1. New Jersey filled half its open teaching jobs.",
    checked: "November 28, 2026",
    published: "2026-11-28",
    items: [
      {
        kind: "The rule",
        headline: "Pennsylvania has a new classroom monitor permit, and a report is due in June",
        fact: [
          "Act 20 of 2026 became law on July 12, 2026. It brings back the classroom monitor permit as section 1218.2 of the School Code. It counts from July 1, 2026 and runs to June 30, 2029.",
          "A monitor hands out work a teacher planned. A monitor may not plan lessons or grade work. A monitor may not stay in one assignment for more than 20 school days in all.",
          "To get the permit, a person must be at least 25. They need 60 college credits, or three years as a paraprofessional and a paraprofessional job now. They need the state clearances and classroom management training from an intermediate unit.",
          "By June 30, 2027, and every June 30 after, each school must tell the state how many monitors it used and on how many days. It must also report its day-to-day substitute pay.",
          "One more change: the state's emergency permit guide (CSPG 13) was updated in September. The line that let prospective teacher substitutes work unlimited days through the 2025-26 school year is gone.",
        ],
        todo:
          "Pull your list of monitors. Check each one's age, clearances and training. Count their days in each assignment. Start a simple log of monitor days now, so the June report takes an hour, not a week.",
        sources: [
          { name: "Pennsylvania General Assembly, Act of July 12, 2026, P.L. 220, No. 20 (full text)", url: "https://www.palegis.us/statutes/unconsolidated/law-information/view-statute?txtType=PDF&SessYr=2026&ActNum=0020&SessInd=0" },
          { name: "Pennsylvania Department of Education, CSPG 13: Emergency Permits (revision notes)", url: "https://www.pa.gov/agencies/education/programs-and-services/educators/certification/certification-staffing/staffing-guidelines/cspg-13-emergency-permits" },
        ],
      },
      {
        kind: "The date",
        headline: "Monday, February 1, 2027: W-2 and 1099-NEC forms are due",
        fact: [
          "The IRS says 2026 W-2 forms must reach employees by February 1, 2027. The same forms must be filed with the Social Security Administration by that day. January 31 falls on a Sunday this year.",
          "Forms 1099-NEC for people paid as contractors are due on the same day.",
          "The IRS also raised the smallest amount that must be reported on many 1099 forms to $2,000, for tax years after 2025.",
        ],
        todo:
          "Before winter break, ask payroll for a list of anyone with no current address or no W-9 on file. Fixing it in December is easier than chasing it in late January.",
        sources: [
          { name: "IRS, General Instructions for Forms W-2 and W-3 (2026)", url: "https://www.irs.gov/instructions/iw2w3" },
          { name: "IRS, Instructions for Forms 1099-MISC and 1099-NEC", url: "https://www.irs.gov/instructions/i1099mec" },
        ],
      },
      {
        kind: "The number",
        headline: "New Jersey had 4,638 open teaching jobs last fall. Half were still open.",
        fact: [
          "New Jersey's first full count of school vacancies, from fall 2025, found 4,638 open teaching jobs.",
          "50% of them were filled when districts sent in their numbers. Jobs stayed open two to four months on average.",
          "Elementary jobs drew close to 100 applicants each. Special education resource room jobs drew 9.9.",
        ],
        todo:
          "If a resource room seat has been open since fall, plan its coverage through June now. Write down who gives each IEP's minutes, and until when.",
        sources: [
          { name: "Rutgers Heldrich Center, New Jersey's Teacher Workforce: 2026 Legislative Report (July 2026, from NJDOE data)", url: "https://heldrich.rutgers.edu/wp-content/uploads/2026/08/New-Jerseys-Teacher-Workforce-2026-Legislative-Report.pdf" },
        ],
      },
    ],
  },
];

export const issueBySlug = (slug: string) => ISSUES.find((i) => i.slug === slug);
export const latestIssue = () => ISSUES[0];

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/**
 * How to name the newest issue in a link. Within seven days of its Tuesday it is "this week's issue".
 * After that it is the "latest issue" with its date, so a page never calls an older issue "this week".
 * Worked out when the page is built.
 */
export function latestIssueWording(now: Date = new Date()) {
  const issue = latestIssue();
  const [y, m, d] = issue.slug.split("-").map(Number);
  const ageDays = (now.getTime() - Date.UTC(y, m - 1, d)) / 86_400_000;
  const fresh = ageDays <= 7;
  const day = `${MONTHS[m - 1]} ${d}`;
  return {
    fresh,
    /** Goes before the issue title: "This week" or "Latest issue, December 1". */
    lead: fresh ? "This week" : `Latest issue, ${day}`,
    /** A link on its own: "Read this week's issue" or "Read the latest issue, December 1". */
    read: fresh ? "Read this week\u2019s issue" : `Read the latest issue, ${day}`,
    /** Inside a sentence: "this week's issue" or "the latest issue, December 1,". */
    inline: fresh ? "this week\u2019s issue" : `the latest issue, ${day},`,
  };
}
