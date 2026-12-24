import { RANKING, type RankingRow } from "./support-staff-ranking-data";

/**
 * 2026 state ranking: where schools face the most pressure filling substitute, paraprofessional and special
 * education roles. Built 2026-12-10 from public federal files only (sources below); every input and score is in
 * public/data/focusededu-state-ranking-substitute-para-sped-2026.csv. Method and weights are on the page.
 */
export const RANKING_PATH = "/resources/state-ranking-substitute-paraprofessional-special-education-2026";
export const RANKING_URL = "https://www.focusedu-staffing.com" + RANKING_PATH;
export const RANKING_CSV = "/data/focusededu-state-ranking-substitute-para-sped-2026.csv";
export const RANKING_PUBLISHED = "2026-12-10";
export const RANKING_TITLE =
  "Where schools struggle most to fill substitute, paraprofessional and special education roles (2026 state ranking)";

export { RANKING, type RankingRow };

export type IndicatorKey = "i1" | "i2" | "i3" | "i4" | "i5" | "i6";

export const INDICATORS: {
  key: IndicatorKey;
  short: string;
  name: string;
  weight: number;
  /** +1: a higher value means more pressure. -1: a lower value means more pressure. */
  dir: 1 | -1;
  formula: string;
  source: string;
  why: string;
  fmt: (v: number) => string;
}[] = [
  {
    key: "i1",
    short: "IEP share",
    name: "Students with IEPs as a share of public school enrollment",
    weight: 15,
    dir: 1,
    formula: "IDEA Part B students ages 3 to 21 ÷ public school enrollment × 100",
    source: "IDEA Section 618 Part B Child Count and Educational Environments, fall 2023; NCES Digest Table 203.20, fall 2023",
    why: "More students with IEPs means more special education teachers, paraprofessionals and 1:1 aides to find.",
    fmt: (v) => `${v.toFixed(1)}%`,
  },
  {
    key: "i2",
    short: "IEPs per SPED teacher",
    name: "Students with IEPs per full-time-equivalent special education teacher",
    weight: 20,
    dir: 1,
    formula: "IDEA Part B students ages 3 to 21 ÷ total special education teacher FTE",
    source: "IDEA Section 618 Part B Child Count, fall 2023; IDEA Section 618 Part B Personnel, 2023-24",
    why: "A higher caseload per teacher means each open special education job covers more students.",
    fmt: (v) => v.toFixed(1),
  },
  {
    key: "i3",
    short: "SPED not fully certified",
    name: "Share of special education teacher FTE that is not fully certified",
    weight: 20,
    dir: 1,
    formula: "Not-fully-certified special education teacher FTE ÷ total special education teacher FTE × 100",
    source: "IDEA Section 618 Part B Personnel, 2023-24",
    why: "A high share of teachers without full certification is often a sign that certified candidates are hard to find.",
    fmt: (v) => `${v.toFixed(1)}%`,
  },
  {
    key: "i4",
    short: "IEPs per SPED para",
    name: "Students with IEPs per full-time-equivalent special education paraprofessional",
    weight: 15,
    dir: 1,
    formula: "IDEA Part B students ages 3 to 21 ÷ total special education paraprofessional FTE",
    source: "IDEA Section 618 Part B Child Count, fall 2023; IDEA Section 618 Part B Personnel, 2023-24",
    why: "Fewer special education paraprofessionals for the same number of students means thinner classroom support.",
    fmt: (v) => v.toFixed(1),
  },
  {
    key: "i5",
    short: "Sub pay vs all jobs",
    name: "Substitute teacher median pay relative to the state's all-occupations median",
    weight: 15,
    dir: -1,
    formula: "Median annual wage, Substitute Teachers, Short-Term (SOC 25-3031) ÷ median annual wage, all occupations",
    source: "BLS Occupational Employment and Wage Statistics (OEWS), May 2025, state estimates",
    why: "Where substitute pay sits far below what other local jobs pay, day-to-day sub work can be harder to recruit for.",
    fmt: (v) => `${Math.round(v * 100)}%`,
  },
  {
    key: "i6",
    short: "Para pay vs all jobs",
    name: "Teaching assistant median pay relative to the state's all-occupations median",
    weight: 15,
    dir: -1,
    formula:
      "Median annual wage, Teaching Assistants, Except Postsecondary (SOC 25-9045) ÷ median annual wage, all occupations",
    source: "BLS Occupational Employment and Wage Statistics (OEWS), May 2025, state estimates",
    why: "Paraprofessionals and aides are counted by BLS as teaching assistants; low relative pay can make these jobs harder to fill.",
    fmt: (v) => `${Math.round(v * 100)}%`,
  },
];

/** Position of a state on one indicator, 1 = most pressure. Ties share the better position. */
export function indicatorRank(state: string, key: IndicatorKey): number | null {
  const dir = INDICATORS.find((i) => i.key === key)!.dir;
  const me = RANKING.find((r) => r.state === state)?.[key];
  if (me == null) return null;
  return 1 + RANKING.filter((r) => r[key] != null && dir * (r[key] as number) > dir * me).length;
}

export function median(key: IndicatorKey): number {
  const v = RANKING.map((r) => r[key]).filter((x): x is number => x != null).sort((a, b) => a - b);
  const m = Math.floor(v.length / 2);
  return v.length % 2 ? v[m] : (v[m - 1] + v[m]) / 2;
}

/** Ranking names DC "District of Columbia"; site pages name it "Washington, DC". */
export function rankingRowFor(siteState: string | null): RankingRow | undefined {
  if (!siteState) return undefined;
  const name = siteState === "Washington, DC" ? "District of Columbia" : siteState;
  return RANKING.find((r) => r.state === name);
}

export const SOURCES = [
  {
    name: "IDEA Section 618 State Part B Personnel, 2023-24 (and 2022-23 for New Mexico)",
    publisher: "U.S. Department of Education, Office of Special Education Programs (EDFacts file specifications 070, 099, 112; 2023-24 file extracted March 5, 2025; 2022-23 file extracted February 21, 2024, revised February 13, 2025)",
    url: "https://data.ed.gov/dataset/fc85541b-d729-4722-8622-e814dae86b5b/resource/4f814d4e-a6b2-409c-ad14-a66f6718a669/download/bpersonnel2023-24.csv",
    url2: "https://data.ed.gov/dataset/fc85541b-d729-4722-8622-e814dae86b5b/resource/430e0983-f158-429f-ad86-7e5b0677aaee/download/bpersonnel2022-23.csv",
  },
  {
    name: "IDEA Section 618 State Part B Child Count and Educational Environments, 2023-24 (fall 2023; fall 2022 for New Mexico)",
    publisher: "U.S. Department of Education, Office of Special Education Programs (2023-24 file extracted July 31, 2024; 2022-23 file extracted August 30, 2023)",
    url: "https://data.ed.gov/dataset/71ca7d0c-a161-4abe-9e2b-4e68ffb1061a/resource/aa572553-f494-49a6-a01e-99c52f0cf948/download/bchildcountandedenvironment2023-24.csv",
    url2: "https://data.ed.gov/dataset/71ca7d0c-a161-4abe-9e2b-4e68ffb1061a/resource/91dfcdc0-7e9b-4945-8319-684f9ffd2a24/download/bchildcountandedenvironment2022-23.csv",
  },
  {
    name: "Digest of Education Statistics 2024, Table 203.20, \u201cEnrollment in public elementary and secondary schools, by region, state, and jurisdiction: Selected years, fall 1990 through fall 2023\u201d (fall 2023 column; fall 2022 for New Mexico)",
    publisher: "National Center for Education Statistics, Common Core of Data (table prepared October 2024)",
    url: "https://nces.ed.gov/programs/digest/d24/tables/xls/tabn203.20.xlsx",
  },
  {
    name: "Occupational Employment and Wage Statistics, May 2025 state estimates: annual median wage for SOC 25-3031, 25-9045 and all occupations (series OEUS{state FIPS}00000000000{SOC}13)",
    publisher: "U.S. Bureau of Labor Statistics. The figures were pulled through the BLS Public Data API on December 10, 2026",
    // The API address shows an error to a person, so the link goes to the program's own page.
    url: "https://www.bls.gov/oes/",
  },
];
