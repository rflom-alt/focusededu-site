// "What a vacancy costs a school each week": the arithmetic, kept apart from the page so it can be checked
// on its own (scripts/check-tools.mjs). Every number comes from the visitor, except the published
// substitute daily pay range (NCTQ), used only when the gap is covered by a substitute and the visitor has
// not typed their own daily pay. A school week is five school days.

export const SCHOOL_DAYS = 5;

/** NCTQ, "Ensuring strong and stable substitute teacher pools", 7 November 2019: average daily pay across
 *  124 large districts ranged from $98 to $148. */
export const SUB_PAY = {
  low: 98,
  high: 148,
  name: "National Council on Teacher Quality (NCTQ), November 2019",
  url: "https://www.nctq.org/research-insights/ensuring-strong-and-stable-substitute-teacher-pools/",
};

export type Role = "teacher" | "sped" | "para" | "related";
export type Cover = "sub" | "teachers" | "combined" | "admin" | "none";
export type StateKey = "PA" | "NJ" | "NY" | "other";

export const ROLES: { key: Role; label: string }[] = [
  { key: "teacher", label: "Classroom teacher" },
  { key: "sped", label: "Special education teacher" },
  { key: "para", label: "Paraprofessional or one-to-one aide" },
  { key: "related", label: "Related service provider (speech, OT, PT, counseling)" },
];

export const COVERS: { key: Cover; label: string }[] = [
  { key: "sub", label: "A day-to-day substitute" },
  { key: "teachers", label: "Other teachers give up planning periods" },
  { key: "combined", label: "Classes are combined or split up" },
  { key: "admin", label: "An administrator or office staff member covers" },
  { key: "none", label: "No one. The work is not being done" },
];

export const STATES: { key: StateKey; label: string }[] = [
  { key: "PA", label: "Pennsylvania" },
  { key: "NJ", label: "New Jersey" },
  { key: "NY", label: "New York" },
  { key: "other", label: "Another state" },
];

/** How long one substitute may stay in one assignment, by state, from each state's own page. */
export const SUB_LIMITS: Record<Exclude<StateKey, "other">, { days: number; rule: string; source: string; url: string }> = {
  PA: {
    days: 20,
    rule: "A day-to-day substitute permit (Type 06) covers up to 20 days for one teacher. Past 20 days, the school needs a long-term substitute permit (Type 04).",
    source: "Pennsylvania Department of Education, CSPG 13",
    url: "https://www.pa.gov/agencies/education/programs-and-services/educators/certification/certification-staffing/staffing-guidelines/cspg-13-emergency-permits",
  },
  NJ: {
    days: 20,
    rule: "A substitute credential holder may serve 20 days in one classroom. The district can ask for 20 more, so 40 days is the most.",
    source: "New Jersey Department of Education, substitute service limits memo, October 2023",
    url: "https://www.nj.gov/education/broadcasts/2023/oct/11/SubstituteCertificationServiceLimits.pdf",
  },
  NY: {
    days: 40,
    rule: "A substitute with no teaching certificate who is not working toward one may work 40 days in a school year in one school. Up to 90 days needs the superintendent to certify a good faith search.",
    source: "New York State Education Department, Substitute Teaching",
    url: "https://www.highered.nysed.gov/tcert/certificate/substituteteaching.html",
  },
};

export type VacancyInput = {
  role: Role;
  cover: Cover;
  state: StateKey;
  weeks: number | null;
  periods: number | null; // class periods or blocks a day
  minutes: number | null; // minutes in one period
  students: number | null;
  iepMinutes: number | null; // IEP service minutes a week for this seat
  subDaily: number | null;
  perPeriod: number | null; // coverage pay per period
  hourly: number | null; // hourly cost of the staff member covering
};

export type VacancyResult = {
  teaches: boolean;
  periodsWeek: number | null;
  staffHoursWeek: number | null;
  subDaysWeek: number | null;
  subDaysTotal: number | null;
  iepAtRiskWeek: number | null;
  iepAtRiskTotal: number | null;
  iepNotDelivered: boolean;
  studentDays: number | null;
  limit: (typeof SUB_LIMITS)[keyof typeof SUB_LIMITS] | null;
  overLimit: boolean;
  /** Dollars a week: exact when the visitor typed the figure, a range when it comes from NCTQ. */
  dollarsWeek: { low: number; high: number; from: "typed" | "nctq" } | null;
  dollarLabel: string;
};

const has = (n: number | null): n is number => typeof n === "number" && Number.isFinite(n) && n > 0;

export function vacancy(v: VacancyInput): VacancyResult {
  const teaches = v.role === "teacher" || v.role === "sped";
  const serves = v.role !== "teacher";
  const periodsWeek = teaches && has(v.periods) && v.cover !== "none" ? v.periods * SCHOOL_DAYS : null;
  const staffCovers = v.cover === "teachers" || v.cover === "admin";
  const staffHoursWeek = periodsWeek !== null && staffCovers && has(v.minutes) ? (periodsWeek * v.minutes) / 60 : null;
  const subDaysWeek = v.cover === "sub" ? SCHOOL_DAYS : null;
  const subDaysTotal = subDaysWeek !== null && has(v.weeks) ? subDaysWeek * v.weeks : null;
  const iepAtRiskWeek = serves && has(v.iepMinutes) ? v.iepMinutes : null;
  const iepAtRiskTotal = iepAtRiskWeek !== null && has(v.weeks) ? iepAtRiskWeek * v.weeks : null;
  const studentDays = has(v.students) && has(v.weeks) ? v.students * SCHOOL_DAYS * v.weeks : null;
  const limit = v.cover === "sub" && v.state !== "other" && teaches ? SUB_LIMITS[v.state] : null;
  const overLimit = !!limit && subDaysTotal !== null && subDaysTotal > limit.days;

  let dollarsWeek: VacancyResult["dollarsWeek"] = null;
  let dollarLabel = "";
  if (v.cover === "sub") {
    if (has(v.subDaily)) dollarsWeek = { low: v.subDaily * SCHOOL_DAYS, high: v.subDaily * SCHOOL_DAYS, from: "typed" };
    else dollarsWeek = { low: SUB_PAY.low * SCHOOL_DAYS, high: SUB_PAY.high * SCHOOL_DAYS, from: "nctq" };
    dollarLabel = "Substitute pay";
  } else if (v.cover === "teachers" && periodsWeek !== null && has(v.perPeriod)) {
    dollarsWeek = { low: periodsWeek * v.perPeriod, high: periodsWeek * v.perPeriod, from: "typed" };
    dollarLabel = "Coverage pay to your teachers";
  } else if (v.cover === "admin" && staffHoursWeek !== null && has(v.hourly)) {
    dollarsWeek = { low: staffHoursWeek * v.hourly, high: staffHoursWeek * v.hourly, from: "typed" };
    dollarLabel = "Staff time spent covering";
  }
  return {
    teaches,
    periodsWeek,
    staffHoursWeek,
    subDaysWeek,
    subDaysTotal,
    iepAtRiskWeek,
    iepAtRiskTotal,
    iepNotDelivered: v.cover === "none",
    studentDays,
    limit,
    overLimit,
    dollarsWeek,
    dollarLabel,
  };
}

/** The worked example on the page, also the numbers the "Try the example" button fills in. */
export const EXAMPLE: VacancyInput = {
  role: "sped",
  cover: "teachers",
  state: "PA",
  weeks: 6,
  periods: 5,
  minutes: 45,
  students: 12,
  iepMinutes: 1500,
  subDaily: null,
  perPeriod: 30,
  hourly: null,
};
