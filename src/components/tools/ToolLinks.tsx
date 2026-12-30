import Link from "@/components/AppLink";
import { BRIEF, CASELOAD, GRADER, LADDER_NEXT, REQUEST_FORM, STATE_SUB_LIMIT, TOOLS_HUB, VACANCY } from "@/lib/tools/registry";
import { latestIssue, latestIssueWording } from "@/lib/briefing";

// Links to the school leader's tools, in plain words, for the body of service pages, state pages, blog posts and
// guides (2026-11-28). On a state page it names the state's substitute limit when the vacancy tool knows it.

const CITY_STATE: Record<string, string> = {
  PA: "Pennsylvania",
  NJ: "New Jersey",
  NY: "New York",
  DE: "Delaware",
  MD: "Maryland",
  NC: "North Carolina",
  CO: "Colorado",
};

/** The state a page is about, from its areaServed ("Philadelphia, PA" counts as Pennsylvania). */
export function stateOf(area?: { type: string; name: string }[]): string | null {
  const s = area?.find((a) => a.type === "State")?.name;
  if (s) return s;
  const city = area?.find((a) => a.type === "City")?.name || "";
  if (/Washington, DC/.test(city)) return "Washington, DC";
  // Metro pages name a city ("Newark, NJ"); the state's substitute limit still applies there.
  const code = city.match(/,\s*([A-Z]{2})$/)?.[1];
  return (code && CITY_STATE[code]) || null;
}

export function ToolLinks({ state, tone = "mist", heading, caseload }: { state?: string | null; tone?: "mist" | "white"; heading?: string; caseload?: boolean }) {
  const limit = state ? STATE_SUB_LIMIT[state] : undefined;
  const [vacancy, grader, brief] = [VACANCY, GRADER, BRIEF];
  return (
    <section aria-labelledby="tool-links-h" className={`${tone === "mist" ? "bg-mist" : "bg-white"} py-14 lg:py-16`}>
      <div className="container-x">
        <div className="mx-auto max-w-3xl">
          <h2 id="tool-links-h" className="font-display text-2xl font-semibold leading-tight text-navy-950 sm:text-3xl">
            {heading ?? (state ? `Work out your numbers in ${state}` : "Work out your numbers")}
          </h2>
          <div className="mt-5 space-y-4 text-lg leading-relaxed text-slate-ink [&_a]:font-semibold [&_a]:text-teal-700 [&_a]:underline [&_a]:underline-offset-2">
            {caseload && (
              <p>
                Planning speech, OT, PT, counseling or school psychology? <Link href={CASELOAD.path}>Work out how many therapists your caseload needs</Link>. Type the weekly IEP minutes and see how many full-time providers they take, with your state&rsquo;s caseload limit where it sets one.
              </p>
            )}
            <p>
              Before you call anyone, <Link href={vacancy.path}>{vacancy.linkText}</Link>. Type the role, the weeks it has been open and how you cover it. You see the class periods, staff hours and IEP minutes it takes each week.
            </p>
            {limit && (
              <p>
                {limit.short} The tool checks your weeks against that limit (
                <a href={limit.url} target="_blank" rel="noopener noreferrer">
                  {limit.source}
                </a>
                ).
              </p>
            )}
            <p>
              Covering absences with substitutes? <Link href={grader.path}>Grade a month of your substitute coverage</Link>. You get a grade from A to F and the two changes that lift it most. To ask for a sub, use the <Link href={REQUEST_FORM.path}>substitute teacher request form</Link>, which comes with an Excel tracker.
            </p>
            <p>
              For the rules and dates that change your hiring, <Link href={brief.path}>{brief.linkText}</Link>, three short items every Tuesday. {latestIssueWording().lead}: <Link href={`${brief.path}/${latestIssue().slug}`}>{latestIssue().title}</Link>. Every tool is on one page: <Link href={TOOLS_HUB.path}>{TOOLS_HUB.name.toLowerCase()}</Link>.
            </p>
            <p>
              <Link href={LADDER_NEXT.path}>{LADDER_NEXT.label}</Link>: tell us the roles, and we send a plan to fill them.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/** The same links as a short box inside an article body (blog posts and guides). */
export function ToolLinksInline() {
  const [vacancy, grader, brief] = [VACANCY, GRADER, BRIEF];
  return (
    <aside aria-labelledby="tool-inline-h" className="my-10 rounded-2xl border border-cloud bg-mist p-6">
      <h2 id="tool-inline-h" className="font-display text-xl font-semibold text-navy-950">
        Work out your own numbers
      </h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-relaxed text-slate-ink [&_a]:font-semibold [&_a]:text-teal-700 [&_a]:underline [&_a]:underline-offset-2">
        <li>
          <Link href={vacancy.path}>What a vacancy costs a school each week</Link>: the class periods, staff hours and IEP minutes an open seat takes, with your state&rsquo;s substitute limit.
        </li>
        <li>
          <Link href={grader.path}>The substitute coverage grader</Link>: a grade from A to F for one month of your substitute numbers.
        </li>
        <li>
          <Link href={REQUEST_FORM.path}>Substitute teacher request form and tracker</Link>: print it, or copy it as an email or text, and log each day in Excel.
        </li>
        <li>
          <Link href={brief.path}>The Tuesday Brief</Link>: three things for school HR every Tuesday, each with its source. <Link href={`${brief.path}/${latestIssue().slug}`}>{latestIssueWording().read}</Link>.
        </li>
      </ul>
    </aside>
  );
}
