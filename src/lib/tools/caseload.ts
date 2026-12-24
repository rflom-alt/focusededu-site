// "How many therapists does your caseload need?": the arithmetic and the state limits, kept apart from the page
// so they can be checked on their own (scripts/check-tools.test.ts). Every number in the result comes from the
// visitor. The only preset figures are the state limits below, each read in the state's own code.

export type Service = "speech" | "ot" | "pt" | "counseling" | "psych";

export const SERVICES: { key: Service; label: string; one: string; many: string }[] = [
  { key: "speech", label: "Speech-language", one: "speech-language pathologist", many: "speech-language pathologists" },
  { key: "ot", label: "Occupational therapy", one: "occupational therapist", many: "occupational therapists" },
  { key: "pt", label: "Physical therapy", one: "physical therapist", many: "physical therapists" },
  { key: "counseling", label: "Counseling", one: "school counselor", many: "school counselors" },
  { key: "psych", label: "School psychology", one: "school psychologist", many: "school psychologists" },
];
export const serviceOf = (key: Service) => SERVICES.find((s) => s.key === key)!;

export type StateKey = "PA" | "NJ" | "MD" | "NY" | "IL" | "KY" | "MI" | "NV" | "OH" | "SC" | "VA" | "other";

export type StateRule = {
  key: Exclude<StateKey, "other">;
  name: string;
  /** Most students on one provider's caseload, by service, where the rule gives a number. */
  max: Partial<Record<Service, number>>;
  /** Most students in one group, by service, where the rule gives a number. */
  group?: Partial<Record<Service, number>>;
  /** What the rule says, in plain words. */
  rule: string;
  /** Shown instead when the chosen service has no number in that rule. */
  none: string;
  source: string;
  url: string;
  /** A second rule the text relies on. */
  also?: { source: string; url: string };
};

/** Every rule behind a state's text, in the order to show them. */
export const citesOf = (s: StateRule) => [{ source: s.source, url: s.url }, ...(s.also ? [s.also] : [])];

export const STATE_RULES: StateRule[] = [
  {
    key: "PA",
    name: "Pennsylvania",
    max: { speech: 65 },
    rule: "At most 65 students on one caseload for itinerant speech and language support, which means 20% or less of the school day. The limit is 8 for full-time speech and language support. A school district can ask the state to approve a different chart.",
    none: "Pennsylvania's caseload chart gives no number for this service. Its only related-service line is speech and language support.",
    source: "22 Pa. Code § 14.105(c)",
    url: "https://www.pacodeandbulletin.gov/Display/pacode?file=/secure/pacode/data/022/chapter14/s14.105.html&d=reduce",
  },
  {
    key: "NJ",
    name: "New Jersey",
    max: {},
    group: { speech: 5 },
    rule: "New Jersey's special education code sets no caseload limit for speech, occupational therapy, physical therapy, counseling or school psychology. It does limit a speech-language group to five students, unless the county office of education approves an exception.",
    none: "New Jersey's special education code sets no caseload limit for this service.",
    source: "N.J.A.C. 6A:14, with the group limit at 6A:14-4.4 and exceptions at 6A:14-4.9",
    url: "https://www.nj.gov/education/code/current/title6a/chap14.pdf",
  },
  {
    key: "MD",
    name: "Maryland",
    max: {},
    rule: "Maryland's special education regulations set no caseload limit for speech, occupational therapy, physical therapy, counseling or school psychology. Each local agency writes a staffing plan, and the local board approves it.",
    none: "Maryland's special education regulations set no caseload limit for speech, occupational therapy, physical therapy, counseling or school psychology. Each local agency writes a staffing plan, and the local board approves it.",
    source: "COMAR 13A.05.02.13D",
    url: "https://regs.maryland.gov/us/md/exec/comar/13A.05.02.13",
  },
  {
    key: "NY",
    name: "New York",
    max: { speech: 65 },
    group: { speech: 5, ot: 5, pt: 5, counseling: 5, psych: 5 },
    rule: "At most 65 students with disabilities on one speech and language caseload. A related-service group can have at most five students for each provider. New York City may be allowed larger groups.",
    none: "New York's related services rule gives no caseload limit for this service. A related-service group can have at most five students for each provider. New York City may be allowed larger groups.",
    source: "8 NYCRR 200.6(e)",
    url: "https://www.nysed.gov/special-education/section-2006-continuum-services",
  },
  {
    key: "IL",
    name: "Illinois",
    max: { speech: 60 },
    rule: "At most 60 students on a speech-language pathologist's caseload at any time. Districts must also set work load limits for their special educators.",
    none: "Illinois gives no student number for this service in this rule. Districts must set their own work load limits for special educators.",
    source: "23 Ill. Adm. Code 226.735",
    url: "https://www.ilga.gov/commission/jcar/admincode/023/023002260H07350R.html",
  },
  {
    key: "KY",
    name: "Kentucky",
    max: { speech: 65 },
    rule: "At most 65 students for a speech-language pathologist who works five days a week. The limit is 52 for four days, 39 for three, 32 for two and a half, 26 for two and 13 for one. It rises for one who supervises assistants.",
    none: "Kentucky's caseload statute and regulation cover speech-language pathologists only. They give no number for this service.",
    source: "KRS 334A.190",
    url: "https://apps.legislature.ky.gov/law/statutes/statute.aspx?id=31916",
    also: { source: "201 KAR 17:038", url: "https://apps.legislature.ky.gov/law/kar/titles/201/017/038/" },
  },
  {
    key: "MI",
    name: "Michigan",
    max: { speech: 60 },
    rule: "At most 60 different people on one speech and language caseload, counting students being evaluated. The number must come down for severe needs, report writing, meetings and travel.",
    none: "Michigan's speech and language rule gives no number for this service.",
    source: "Mich. Admin. Code R 340.1745",
    url: "https://ars.apps.lara.state.mi.us/AdminCode/DownloadAdminCodeFile?FileName=R%20340.1701%20to%20R%20340.1873.pdf",
  },
  {
    key: "NV",
    name: "Nevada",
    max: { speech: 50 },
    rule: "At most 50 cases for speech and language therapy. A district may go 10% over without state approval. Beyond that it needs written approval.",
    none: "Nevada's caseload rule gives no number for this service. Public agencies must report their physical and occupational therapy caseloads to the state every two years.",
    source: "NAC 388.150 and 388.297",
    url: "https://www.leg.state.nv.us/nac/nac-388.html",
  },
  {
    key: "OH",
    name: "Ohio",
    max: { speech: 80, ot: 50, pt: 50, psych: 125 },
    rule: "At most 80 school-age students with disabilities for speech, 50 for occupational therapy, 50 for physical therapy and 125 for a school psychologist. Preschool limits are lower: 50, 40, 40 and 75. Speech is also 50 for students with multiple disabilities, autism, or hearing, orthopedic or other health impairments. For speech and school psychology, a mix of preschool and school-age students is prorated. The district must work out each provider's workload first, and it can ask the state for a waiver.",
    none: "Ohio's rule gives no number for counseling. The district must still work out each provider's workload.",
    source: "Ohio Adm. Code 3301-51-09(I) and (K)",
    url: "https://codes.ohio.gov/ohio-administrative-code/rule-3301-51-09",
  },
  {
    key: "SC",
    name: "South Carolina",
    max: { speech: 60 },
    rule: "At most 60 students on a speech-language therapist's caseload.",
    none: "The only therapy caseload number in South Carolina's staffing regulation is for speech-language therapists. School counselors are set by school enrollment.",
    source: "S.C. Code Regs. 43-205",
    url: "https://www.scstatehouse.gov/coderegs/Chapter%2043.pdf",
  },
  {
    key: "VA",
    name: "Virginia",
    max: { speech: 68 },
    rule: "At most 68 students on an itinerant speech-language caseload. The number drops in proportion to school time spent on administrative duties or on students without disabilities.",
    none: "Virginia's caseload table is set by disability. It gives no number for this service.",
    source: "8VAC20-81-340",
    url: "https://law.lis.virginia.gov/admincode/title8/agency20/chapter81/section340/",
    also: { source: "8VAC20-81-40", url: "https://law.lis.virginia.gov/admincode/title8/agency20/chapter81/section40/" },
  },
];

export const STATES: { key: StateKey; label: string }[] = [
  ...STATE_RULES.map((s) => ({ key: s.key as StateKey, label: s.name })),
  { key: "other", label: "Another state" },
];

export type CaseloadInput = {
  service: Service;
  state: StateKey;
  individual: number | null; // one-to-one minutes a week, all students added up
  group: number | null; // group minutes a week, all students added up
  groupSize: number | null; // students in a usual group
  hours: number | null; // hours in one provider's week
  otherShare: number | null; // percent of the week that is not service time
  have: number | null; // full-time providers today
  students: number | null; // optional: students on the caseload
};

export type CaseloadResult = {
  /** Provider time the services take, in hours a week. */
  serviceHours: number;
  /** Hours of service one full-time provider can give a week. */
  directHours: number;
  needed: number;
  /** Needed minus today's providers: above zero is short, below zero is spare. Null when today's number is blank. */
  gap: number | null;
  uncovered: number | null;
  spare: number | null;
  rule: StateRule | null;
  limit: number | null;
  /** Fewest providers the state limit allows for this many students. */
  minByLimit: number | null;
  groupLimit: number | null;
  overGroup: boolean;
};

export type Outcome = { ok: true; result: CaseloadResult } | { ok: false; message: string };

export const MAX_WEEK = 80;
// Clears floating-point dust (0.1 + 0.2) without rounding anything a reader could see.
const clean = (n: number) => Math.round(n * 1e6) / 1e6;
const bad = (n: number | null) => n !== null && (!Number.isFinite(n) || n < 0);

export function caseload(v: CaseloadInput): Outcome {
  const no = (message: string): Outcome => ({ ok: false, message });
  if ([v.individual, v.group, v.groupSize, v.hours, v.otherShare, v.have, v.students].some(bad)) return no("Use numbers of zero or more.");
  if (v.individual === null && v.group === null) return no("Type the weekly service minutes to see the answer.");
  const individual = v.individual ?? 0;
  const group = v.group ?? 0;
  if (individual + group === 0) return no("With no service minutes there is no provider time to staff. Type the weekly minutes from the IEPs.");
  if (group > 0 && v.groupSize === null) return no("Type how many students are in a usual group.");
  if (group > 0 && v.groupSize! < 2) return no("A group has at least 2 students. Put one-to-one minutes in the individual box.");
  if (v.hours === null || v.hours === 0) return no("Type the hours in one provider's week.");
  if (v.hours > MAX_WEEK) return no(`Type the hours in one provider's week, up to ${MAX_WEEK}.`);
  if (v.otherShare === null) return no("Type the share of the week left for evaluations, paperwork, meetings and travel. Zero is allowed.");
  if (v.otherShare >= 100) return no("At 100% or more, no time is left for services. Type a share below 100%.");

  const serviceHours = (individual + (group > 0 ? group / v.groupSize! : 0)) / 60;
  const directHours = v.hours * (1 - v.otherShare / 100);
  const needed = serviceHours / directHours;
  const covered = v.have === null ? null : v.have * directHours;

  const rule = STATE_RULES.find((s) => s.key === v.state) ?? null;
  const limit = rule?.max[v.service] ?? null;
  const groupLimit = rule?.group?.[v.service] ?? null;
  return {
    ok: true,
    result: {
      serviceHours: clean(serviceHours),
      directHours: clean(directHours),
      needed: clean(needed),
      gap: v.have === null ? null : clean(needed - v.have),
      uncovered: covered === null ? null : clean(Math.max(0, serviceHours - covered)),
      spare: covered === null ? null : clean(Math.max(0, covered - serviceHours)),
      rule,
      limit,
      minByLimit: limit !== null && v.students !== null && v.students > 0 ? Math.ceil(v.students / limit) : null,
      groupLimit,
      overGroup: groupLimit !== null && group > 0 && v.groupSize! > groupLimit,
    },
  };
}

/** The example the page opens with, also worked through step by step below the tool. Not a standard. */
export const EXAMPLE: CaseloadInput = {
  service: "speech",
  state: "PA",
  individual: 1800,
  group: 3600,
  groupSize: 3,
  hours: 37.5,
  otherShare: 40,
  have: 1.5,
  students: 90,
};
