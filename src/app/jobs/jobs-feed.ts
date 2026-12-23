/**
 * Current K-12 openings, read from Focused Staffing Group's public job board.
 *
 * Source: apply.focused-staffing.com — the same board /candidates links to. Its
 * public, unauthenticated API returns every published posting (list) and each
 * posting's full detail (by slug). Nothing here is written by hand: if the board
 * has no open school roles, /jobs says so rather than inventing any.
 *
 * Open and closed follow the board (12-09): it publishes only live postings and
 * keeps one open until a recruiter closes it, so there is no age cut-off here
 * (the 90-day one dropped live roles), and validThrough is 60 days from each
 * read, as on Focused Behavioral. This page is the job's one canonical page:
 * the board's copy points its canonical here and carries no JobPosting.
 *
 * People placed through Focused Staffing Group are contractors: the markup says
 * CONTRACTOR, and the board's "benefits" field is headed OFFERS_HEADING, never
 * "Benefits".
 *
 * Pages that use this revalidate every 6 hours (ISR), so a role that is filled,
 * removed, or ages out disappears without a deploy, and a new one appears.
 */
import { PHASE_PRODUCTION_BUILD } from "next/constants";

const BOARD = "https://apply.focused-staffing.com";
export const JOB_BOARD_URL = `${BOARD}/jobs`;
const VALID_FOR_MS = 60 * 24 * 60 * 60 * 1000;
export const OFFERS_HEADING = "What this role offers";
const REVALIDATE_SECONDS = 21600;

type RawPosting = {
  id: number;
  title: string;
  slug: string;
  vertical: string;
  category?: string | null;
  specialty?: string | null;
  city?: string | null;
  state?: string | null;
  locationType?: string | null;
  employmentType?: string | null;
  setting?: string | null;
  shift?: string | null;
  schedule?: string | null;
  payMin?: string | number | null;
  payMax?: string | number | null;
  payPeriod?: string | null;
  startDate?: string | null;
  publishedAt?: string | null;
  description?: string | null;
  requirements?: string | null;
  benefits?: string | null;
  /** Only a zip the posting's own text publishes for its city (the board sets it; never guessed). */
  postalCode?: string | null;
};

export type Job = {
  id: number;
  slug: string;
  title: string;
  city: string;
  region: string; // two-letter code when the state is recognised
  regionName: string;
  country: string | null;
  /** The board's postalCode: a zip the posting itself publishes, else null. */
  postalCode: string | null;
  setting: string | null;
  shift: string | null;
  schedule: string | null;
  locationLabel: string; // "on-site" | "hybrid" | "remote"
  remote: boolean;
  employmentLabel: string;
  schemaEmploymentType: string;
  pay: { min: number | null; max: number | null; unit: string; label: string; only?: "min" | "max" } | null;
  datePosted: string; // ISO
  validThrough: string; // ISO
  descriptionHtml: string;
  requirementsHtml: string | null;
  benefitsHtml: string | null;
  applyUrl: string;
  /** Set when the board has a second posting for the same role (same title, place, pay and schedule):
   * the slug of the one kept, the newest. The copy stays reachable but is not listed, is not in the
   * sitemap, carries no JobPosting and points its canonical at the kept page. */
  duplicateOf?: string;
};

// ------------------------------------------------------------------ helpers

const STATES: Record<string, string> = {
  AL: "Alabama", AK: "Alaska", AZ: "Arizona", AR: "Arkansas", CA: "California",
  CO: "Colorado", CT: "Connecticut", DE: "Delaware", DC: "District of Columbia",
  FL: "Florida", GA: "Georgia", HI: "Hawaii", ID: "Idaho", IL: "Illinois",
  IN: "Indiana", IA: "Iowa", KS: "Kansas", KY: "Kentucky", LA: "Louisiana",
  ME: "Maine", MD: "Maryland", MA: "Massachusetts", MI: "Michigan", MN: "Minnesota",
  MS: "Mississippi", MO: "Missouri", MT: "Montana", NE: "Nebraska", NV: "Nevada",
  NH: "New Hampshire", NJ: "New Jersey", NM: "New Mexico", NY: "New York",
  NC: "North Carolina", ND: "North Dakota", OH: "Ohio", OK: "Oklahoma", OR: "Oregon",
  PA: "Pennsylvania", RI: "Rhode Island", SC: "South Carolina", SD: "South Dakota",
  TN: "Tennessee", TX: "Texas", UT: "Utah", VT: "Vermont", VA: "Virginia",
  WA: "Washington", WV: "West Virginia", WI: "Wisconsin", WY: "Wyoming",
};
const STATE_BY_NAME = new Map(
  Object.entries(STATES).map(([code, name]) => [name.toLowerCase(), code]),
);
STATE_BY_NAME.set("washington, dc", "DC");
STATE_BY_NAME.set("washington dc", "DC");

function editDistanceAtMostOne(a: string, b: string): boolean {
  if (a === b) return true;
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i++;
  const [ra, rb] =
    a.length === b.length ? [a.slice(i + 1), b.slice(i + 1)] : a.length > b.length ? [a.slice(i + 1), b.slice(i)] : [a.slice(i), b.slice(i + 1)];
  return ra === rb;
}

/**
 * Two-letter code for a state name or code ("PA", "Pennsylvania", "D.C."), or
 * null when it is not a US state. A name one keystroke off ("New Jersy",
 * "Distict of Columbia") still matches: recruiters type the state by hand.
 * Same rule as the Focused Behavioral site's jobs feed.
 */
export function stateCode(value: string): string | null {
  const v = value.trim().replace(/\./g, "").replace(/\s+/g, " ");
  if (!v) return null;
  if (STATES[v.toUpperCase()]) return v.toUpperCase();
  const name = v.toLowerCase();
  const exact = STATE_BY_NAME.get(name);
  if (exact) return exact;
  if (name.length < 6) return null;
  const near = [...STATE_BY_NAME].filter(([n]) => editDistanceAtMostOne(n, name));
  return near.length === 1 ? near[0][1] : null;
}

const EMPLOYMENT: Record<string, { label: string; schema: string }> = {
  full_time: { label: "Full-time", schema: "FULL_TIME" },
  part_time: { label: "Part-time", schema: "PART_TIME" },
  contract: { label: "Contract", schema: "CONTRACTOR" },
  temp_to_hire: { label: "Temp-to-hire", schema: "TEMPORARY" },
  per_diem: { label: "Per diem", schema: "PER_DIEM" },
};

const PAY_UNIT: Record<string, { unit: string; suffix: string }> = {
  hourly: { unit: "HOUR", suffix: "hour" },
  daily: { unit: "DAY", suffix: "day" },
  weekly: { unit: "WEEK", suffix: "week" },
  annually: { unit: "YEAR", suffix: "year" },
};

function num(v: string | number | null | undefined): number | null {
  if (v === null || v === undefined || v === "") return null;
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? n : null;
}

function money(n: number): string {
  return `$${n.toLocaleString("en-US", { maximumFractionDigits: n % 1 ? 2 : 0, minimumFractionDigits: n % 1 ? 2 : 0 })}`;
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function inline(s: string): string {
  return escapeHtml(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
}

/**
 * A short line with no sentence punctuation reads as a section label
 * ("Responsibilities", "Qualifications:"). Values such as
 * "Milwaukee, WI 53215 (Preferred)" carry digits, commas, or parentheses and
 * stay as text.
 */
function isLabel(line: string): boolean {
  if (line.length > 40 || /[.!?]$/.test(line)) return false;
  if (line.endsWith(":")) return true;
  return !/[:,()\d]/.test(line);
}

/**
 * Board text is a mix of light markdown (`## heading`, `- item`, `**bold**`)
 * and plain text with one item per line. Render both as safe HTML: everything
 * is escaped first, so nothing from the feed can inject markup.
 */
export function boardTextToHtml(src: string | null | undefined): string {
  if (!src || !src.trim()) return "";
  const out: string[] = [];
  const blocks = src
    .replace(/\r\n/g, "\n")
    .split(/\n\s*\n/)
    .map((b) => b.split("\n").map((l) => l.trim()).filter(Boolean))
    .filter((b) => b.length);
  for (let lines of blocks) {
    const md = lines.some((l) => /^(#{1,6}\s|[-*•]\s)/.test(l));
    if (!md && lines.length > 1 && isLabel(lines[0])) {
      out.push(`<h3>${inline(lines[0].replace(/:$/, ""))}</h3>`);
      lines = lines.slice(1);
    }
    if (!md) {
      if (lines.length === 1 && isLabel(lines[0])) {
        out.push(`<h3>${inline(lines[0].replace(/:$/, ""))}</h3>`);
      } else if (lines.length >= 3 && lines.every((l) => l.length <= 220)) {
        out.push(`<ul>${lines.map((l) => `<li>${inline(l)}</li>`).join("")}</ul>`);
      } else {
        out.push(`<p>${lines.map(inline).join("<br />")}</p>`);
      }
      continue;
    }
    let para: string[] = [];
    let list: string[] = [];
    const flushPara = () => {
      if (para.length) out.push(`<p>${para.map(inline).join("<br />")}</p>`);
      para = [];
    };
    const flushList = () => {
      if (list.length) out.push(`<ul>${list.map((i) => `<li>${inline(i)}</li>`).join("")}</ul>`);
      list = [];
    };
    for (const line of lines) {
      const heading = line.match(/^#{1,6}\s+(.*)$/);
      const item = line.match(/^[-*•]\s+(.*)$/);
      if (heading) {
        flushPara();
        flushList();
        out.push(`<h3>${inline(heading[1])}</h3>`);
      } else if (item) {
        flushPara();
        list.push(item[1]);
      } else {
        flushList();
        para.push(line);
      }
    }
    flushPara();
    flushList();
  }
  return out.join("\n");
}

/** FocusedEDU publishes K-12 roles only: education postings set in a school. */
function isK12School(p: RawPosting): boolean {
  return p.vertical === "education" && /school|k-?12/i.test(p.setting ?? "");
}

function toJob(p: RawPosting, now: number): Job | null {
  if (!p.publishedAt || !p.slug || !p.title) return null;
  const posted = Date.parse(p.publishedAt);
  if (Number.isNaN(posted)) return null;

  // The board occasionally has city and state swapped ("Connecticut", "Middletown").
  let city = (p.city ?? "").trim();
  let state = (p.state ?? "").trim();
  if (stateCode(city) && !stateCode(state)) [city, state] = [state, city];
  const code = stateCode(state);

  const employment = EMPLOYMENT[p.employmentType ?? ""] ?? EMPLOYMENT.full_time;
  const unit = PAY_UNIT[p.payPeriod ?? ""] ?? null;
  const min = num(p.payMin);
  const max = num(p.payMax);
  let pay: Job["pay"] = null;
  if (unit && (min || max)) {
    const lo = min ?? max!;
    const hi = max ?? min!;
    // One end only: "from" or "up to", never an exact figure.
    const only = min && !max ? ("min" as const) : max && !min ? ("max" as const) : undefined;
    const label = only
      ? `${only === "min" ? "from" : "up to"} ${money(lo)}/${unit.suffix}`
      : lo === hi ? `${money(lo)}/${unit.suffix}` : `${money(lo)}–${money(hi)}/${unit.suffix}`;
    pay = { min: lo, max: hi, unit: unit.unit, label, only };
  }
  const locationType = (p.locationType ?? "onsite").toLowerCase();

  return {
    id: p.id,
    slug: p.slug,
    title: p.title.trim(),
    city,
    region: code ?? state,
    regionName: code ? STATES[code] : state,
    country: code ? "US" : null,
    postalCode: /^\d{5}$/.test(p.postalCode ?? "") ? p.postalCode! : null,
    setting: p.setting?.trim() || null,
    shift: p.shift?.trim() || null,
    schedule: p.schedule?.trim() || null,
    locationLabel: locationType === "onsite" ? "on-site" : locationType,
    remote: locationType === "remote",
    employmentLabel: employment.label,
    schemaEmploymentType: employment.schema,
    pay,
    datePosted: new Date(posted).toISOString(),
    validThrough: new Date(now + VALID_FOR_MS).toISOString(),
    descriptionHtml: boardTextToHtml(p.description),
    requirementsHtml: boardTextToHtml(p.requirements) || null,
    benefitsHtml: boardTextToHtml(p.benefits) || null,
    // Straight to the application form.
    applyUrl: `${BOARD}/apply/${encodeURIComponent(p.slug)}`,
  };
}

/**
 * The board sometimes holds two postings for one role (12-10 audit: Middle School Teacher, Chester PA,
 * 0d6920 and ad766e, posted the same day). Same normalized title, city, state, pay and schedule = one
 * role; the newest posting is the canonical one.
 */
function roleKey(j: Job): string {
  const n = (v: string | null | undefined) => (v ?? "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  return [n(j.title), n(j.city), n(j.region), n(j.pay?.label), n(j.schedule)].join("|");
}
export function markDuplicates(jobs: Job[]): Job[] {
  const kept = new Map<string, Job>();
  for (const j of [...jobs].sort((a, b) => b.datePosted.localeCompare(a.datePosted))) {
    const k = roleKey(j);
    if (!kept.has(k)) kept.set(k, j);
  }
  return jobs.map((j) => {
    const keep = kept.get(roleKey(j))!;
    return keep.slug === j.slug ? j : { ...j, duplicateOf: keep.slug };
  });
}

async function fetchBoard<T>(path: string, fresh = false): Promise<T> {
  const res = await fetch(`${BOARD}${path}`, {
    headers: { accept: "application/json" },
    ...(fresh ? { cache: "no-store" as const } : { next: { revalidate: REVALIDATE_SECONDS } }),
  });
  if (!res.ok) throw new Error(`job board ${path} responded ${res.status}`);
  const body = (await res.json()) as { json?: T };
  if (!body.json) throw new Error(`job board ${path} returned no data`);
  return body.json;
}

/**
 * Current K-12 school openings, newest first.
 *
 * At build time a board outage yields an empty list so the site still deploys.
 * At runtime (ISR revalidation) it throws instead, which makes Next keep
 * serving the last good page rather than replacing it with an empty one.
 */
export async function getOpenSchoolJobs(): Promise<Job[]> {
  return (await getAllOpenSchoolJobs()).filter((j) => !j.duplicateOf);
}

/** Every open posting, duplicates included (marked with duplicateOf). */
async function getAllOpenSchoolJobs(): Promise<Job[]> {
  const building = process.env.NEXT_PHASE === PHASE_PRODUCTION_BUILD;
  let list: RawPosting[];
  try {
    list = (await fetchBoard<{ jobPostings: RawPosting[] }>("/_api/public/job-postings"))
      .jobPostings;
  } catch (err) {
    if (building) {
      console.warn("[jobs] job board unavailable at build; rendering no openings:", err);
      return [];
    }
    throw err;
  }
  const now = Date.now();
  const open = list.filter(isK12School).filter((p) => toJob(p, now) !== null);
  const detailed = await Promise.all(
    open.map(async (p) => {
      try {
        const d = await fetchBoard<{ jobPosting: RawPosting }>(
          `/_api/public/job-posting?slug=${encodeURIComponent(p.slug)}`,
        );
        // The list is the source of truth for what is published; the detail
        // adds requirements, benefits, and schedule.
        return { ...p, ...d.jobPosting, slug: p.slug, publishedAt: p.publishedAt };
      } catch {
        return p;
      }
    }),
  );
  return markDuplicates(
    detailed
      .map((p) => toJob(p, now))
      .filter((j): j is Job => j !== null)
      .sort((a, b) => b.datePosted.localeCompare(a.datePosted)),
  );
}

/**
 * The same openings read straight from the board, without the detail calls, for
 * the sitemap. It has to match what /jobs/[slug] will answer today: a filled role
 * left in the sitemap is reported by Google as a 404 in a sitemap.
 */
export async function getOpenSchoolJobsFresh(): Promise<Job[]> {
  const { jobPostings } = await fetchBoard<{ jobPostings: RawPosting[] }>(
    "/_api/public/job-postings",
    true,
  );
  const now = Date.now();
  return markDuplicates(
    jobPostings
      .filter(isK12School)
      .map((p) => toJob(p, now))
      .filter((j): j is Job => j !== null),
  ).filter((j) => !j.duplicateOf);
}

/**
 * One open school job by slug, or null when it is closed or was never posted.
 * The cached list can be up to 6 hours behind the board while the sitemap (and
 * the board's canonical link to this page) are not, so a slug the list does
 * not know is asked of the board itself, which answers only for live postings.
 */
export async function getOpenSchoolJob(slug: string): Promise<Job | null> {
  const jobs = await getAllOpenSchoolJobs();
  const listed = jobs.find((j) => j.slug === slug);
  if (listed || !/^[A-Za-z0-9][A-Za-z0-9._~-]*$/.test(slug)) return listed ?? null;
  try {
    const { jobPosting } = await fetchBoard<{ jobPosting: RawPosting }>(
      `/_api/public/job-posting?slug=${encodeURIComponent(slug)}`,
    );
    if (!jobPosting || jobPosting.slug !== slug || !isK12School(jobPosting)) return null;
    return toJob(jobPosting, Date.now());
  } catch {
    return null;
  }
}

/** Openings by state: the state with the most first, then by name; newest first inside each. */
export function groupByState(jobs: Job[]): { id: string; name: string; jobs: Job[] }[] {
  const groups = new Map<string, Job[]>();
  for (const j of jobs) {
    const name = j.regionName || "other locations";
    groups.set(name, [...(groups.get(name) ?? []), j]);
  }
  return [...groups]
    .map(([name, list]) => ({
      id: `jobs-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
      name,
      jobs: list,
    }))
    .sort((a, b) => b.jobs.length - a.jobs.length || a.name.localeCompare(b.name));
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** "a" or "an" for a following word. */
export function article(word: string): string {
  return /^[aeiou]/i.test(word.trim()) ? "an" : "a";
}

/** JobPosting structured data for one opening (Google for Jobs). */
export function jobPostingSchema(job: Job, pageUrl: string) {
  const description = [
    job.descriptionHtml,
    job.requirementsHtml ? `<h3>Requirements</h3>\n${job.requirementsHtml}` : "",
    job.benefitsHtml ? `<p>${OFFERS_HEADING}</p>\n${job.benefitsHtml}` : "",
  ]
    .filter(Boolean)
    .join("\n");
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description,
    datePosted: job.datePosted,
    validThrough: job.validThrough,
    // CONTRACTOR always; the board's hours beside it when it names them.
    employmentType: ["FULL_TIME", "PART_TIME", "PER_DIEM"].includes(job.schemaEmploymentType)
      ? ["CONTRACTOR", job.schemaEmploymentType]
      : "CONTRACTOR",
    identifier: {
      "@type": "PropertyValue",
      name: "FocusedEDU Staffing Group",
      value: String(job.id),
    },
    hiringOrganization: {
      "@type": "Organization",
      "@id": "https://www.focusedu-staffing.com/#organization",
      name: "FocusedEDU Staffing Group",
      sameAs: "https://www.focusedu-staffing.com",
      logo: "https://www.focusedu-staffing.com/icon.png",
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        ...(job.city ? { addressLocality: job.city } : {}),
        ...(job.region ? { addressRegion: job.region } : {}),
        ...(job.postalCode ? { postalCode: job.postalCode } : {}),
        // Every role on the board is in the United States.
        addressCountry: "US",
      },
    },
    ...(job.remote
      ? {
          jobLocationType: "TELECOMMUTE",
          applicantLocationRequirements: { "@type": "Country", name: "USA" },
        }
      : {}),
    // FocusedEDU lists K-12 school roles only.
    industry: "Education",
    ...(job.pay
      ? {
          baseSalary: {
            "@type": "MonetaryAmount",
            currency: "USD",
            value: {
              "@type": "QuantitativeValue",
              ...(job.pay.only
                ? { [job.pay.only === "min" ? "minValue" : "maxValue"]: job.pay.min }
                : job.pay.min === job.pay.max
                ? { value: job.pay.min }
                : { minValue: job.pay.min, maxValue: job.pay.max }),
              unitText: job.pay.unit,
            },
          },
        }
      : {}),
    // Apply opens the application form itself, one click, no account.
    directApply: true,
    url: pageUrl,
  };
}
