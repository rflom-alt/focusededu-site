// "Substitute coverage grader": the arithmetic, kept apart from the page so it can be checked on its own
// (scripts/check-tools.mjs). The visitor types one month of their own numbers. Each measure is graded
// against bands; the bands are FocusedEDU's, and the published figures each one rests on are cited on the
// page and below.

export const SOURCES = {
  fill: {
    name: "Frontline Education, substitute teacher shortage (2017-18 data)",
    url: "https://www.frontlineeducation.com/solutions/absence-time/insights/substitute-teacher-shortage/",
  },
  lead: {
    name: "Frontline Education, absence data from more than 4,800 school organizations",
    url: "https://www.frontlineeducation.com/blog/what-does-sherlock-holmes-have-to-say-about-absence-management/",
  },
  active: {
    name: "Frontline Education, how many absences substitutes are filling (2022-23 data)",
    url: "https://www.frontlineeducation.com/blog/how-many-absences-are-substitute-teachers-actually-filling/",
  },
  cover: {
    name: "NCES School Pulse Panel, May 2022",
    url: "https://ies.ed.gov/schoolsurvey/spp/",
  },
};

/** National average fill rate, Frontline, 2017-18. */
export const NATIONAL_FILL = 82;
/** Frontline: requests sent a day or less ahead filled at 74% or lower; more than three days ahead, over 90%. */
export const LATE_FILL = 74;
export const EARLY_FILL = 90;
/** Frontline 2022-23: about 64% of listed subs worked at least one day, and the average sub worked 41 days. */
export const WORKED_SHARE = 0.64;
export const DAYS_WORKED = 41;
/** Taking the 41 days as the average for subs who worked, over a nine-month school year. */
export const DAYS_PER_LISTED_SUB_MONTH = Math.round(((WORKED_SHARE * DAYS_WORKED) / 9) * 10) / 10; // 2.9
/** Frontline: fewer than 30% of available subs fill at least one absence in a given month now; about 40% before the pandemic. */
export const ACTIVE_NOW = 30;
export const ACTIVE_BEFORE = 40;

export type Letter = "A" | "B" | "C" | "D" | "F";
const POINTS: Record<Letter, number> = { A: 4, B: 3, C: 2, D: 1, F: 0 };

// Higher is better: [A, B, C, D] floors.
const up = (x: number, floors: [number, number, number, number]): Letter =>
  x >= floors[0] ? "A" : x >= floors[1] ? "B" : x >= floors[2] ? "C" : x >= floors[3] ? "D" : "F";
// Lower is better: [A, B, C, D] ceilings.
const down = (x: number, ceil: [number, number, number, number]): Letter =>
  x <= ceil[0] ? "A" : x <= ceil[1] ? "B" : x <= ceil[2] ? "C" : x <= ceil[3] ? "D" : "F";

export const BANDS = {
  fill: [95, 90, NATIONAL_FILL, LATE_FILL] as [number, number, number, number], // percent filled
  late: [20, 35, 50, 65] as [number, number, number, number], // percent sent a day or less ahead
  bench: [1.25, 1.1, 1.0, 0.8] as [number, number, number, number], // listed-sub days ÷ absences
  active: [ACTIVE_BEFORE, ACTIVE_NOW, 20, 10] as [number, number, number, number], // percent of list who worked
};
const WEIGHTS = { fill: 40, late: 25, bench: 25, active: 10 };

export type GraderInput = {
  absences: number | null;
  filled: number | null;
  late: number | null; // requests that went out the day before or the same day
  list: number | null; // subs on the list
  worked: number | null; // optional: subs who worked at least one day this month
};

export type Measure = { key: keyof typeof WEIGHTS; label: string; value: string; letter: Letter; means: string };
export type Change = { key: string; text: string; gain: number };
export type GraderResult = {
  ready: boolean;
  fillPct: number;
  latePct: number;
  benchRatio: number;
  capacity: number;
  activePct: number | null;
  unfilled: number;
  measures: Measure[];
  gpa: number;
  letter: Letter;
  changes: Change[];
};

/** Whole numbers with commas, so 99999999 reads 99,999,999. */
const num = (n: number) => n.toLocaleString("en-US");
const subs = (n: number) => `${num(n)} ${n === 1 ? "sub" : "subs"}`;
/** Said when a typed number is more than it can be, so the reader knows the grade used the smaller one. */
const capped = (typed: number, limit: number, what: string, of: string) =>
  typed > limit ? ` You typed ${num(typed)} ${what}. That is more than ${of}, so the grade counts ${num(limit)}.` : "";
const has = (n: number | null): n is number => typeof n === "number" && Number.isFinite(n) && n >= 0;
const pct = (a: number, b: number) => (b > 0 ? Math.round((a / b) * 1000) / 10 : 0);
const gpaLetter = (g: number): Letter => (g >= 3.5 ? "A" : g >= 2.5 ? "B" : g >= 1.5 ? "C" : g >= 0.5 ? "D" : "F");

function score(letters: Partial<Record<keyof typeof WEIGHTS, Letter>>) {
  let w = 0;
  let s = 0;
  for (const k of Object.keys(WEIGHTS) as (keyof typeof WEIGHTS)[]) {
    const l = letters[k];
    if (!l) continue;
    w += WEIGHTS[k];
    s += WEIGHTS[k] * POINTS[l];
  }
  return w ? Math.round((s / w) * 100) / 100 : 0;
}

export function grade(v: GraderInput): GraderResult | null {
  if (!has(v.absences) || !has(v.filled) || !has(v.late) || !has(v.list) || v.absences <= 0) return null;
  const absences = v.absences;
  const filled = Math.min(v.filled, absences);
  const late = Math.min(v.late, absences);
  const fillPct = pct(filled, absences);
  const latePct = pct(late, absences);
  const capacity = Math.round(v.list * DAYS_PER_LISTED_SUB_MONTH * 10) / 10;
  const benchRatio = Math.round((capacity / absences) * 100) / 100;
  const activePct = has(v.worked) && v.list > 0 ? pct(Math.min(v.worked, v.list), v.list) : null;

  const letters: Partial<Record<keyof typeof WEIGHTS, Letter>> = {
    fill: up(fillPct, BANDS.fill),
    late: down(latePct, BANDS.late),
    bench: up(benchRatio, BANDS.bench),
    ...(activePct !== null ? { active: up(activePct, BANDS.active) } : {}),
  };
  const gpa = score(letters);

  const measures: Measure[] = [
    {
      key: "fill",
      label: "Fill rate",
      value: `${fillPct}%`,
      letter: letters.fill!,
      means: `${num(filled)} of ${num(absences)} absences had a substitute. The national average was ${NATIONAL_FILL}%.${capped(v.filled, absences, "filled", "your absences")}`,
    },
    {
      key: "late",
      label: "Requests sent a day or less ahead",
      value: `${latePct}%`,
      letter: letters.late!,
      means: `${num(late)} of ${num(absences)} requests went out the day before or the same day.${capped(v.late, absences, "late requests", "your absences")} Requests like these fill ${LATE_FILL}% of the time or less. Requests sent more than three days ahead fill over ${EARLY_FILL}% of the time.`,
    },
    {
      key: "bench",
      label: "List depth",
      value: `${benchRatio.toFixed(2)}`,
      letter: letters.bench!,
      means: `${subs(v.list)} on your list ${v.list === 1 ? "gives" : "give"} about ${num(Math.round(capacity))} days of work a month on the national pattern (${DAYS_PER_LISTED_SUB_MONTH} days each). You needed ${num(absences)}.`,
    },
  ];
  if (activePct !== null)
    measures.push({
      key: "active",
      label: "Subs who worked this month",
      value: `${activePct}%`,
      letter: letters.active!,
      means: `${num(Math.min(v.worked!, v.list))} of ${subs(v.list)} on your list worked at least one day.${capped(v.worked!, v.list, "who worked", "your list")} Nationally it is under ${ACTIVE_NOW}% a month now, and was about ${ACTIVE_BEFORE}% before the pandemic.`,
    });

  // The levers a school controls: when requests go out, how deep the list is, how many listed subs work.
  // For each, the smallest change that reaches an A on that measure, and how much it lifts the grade.
  const changes: Change[] = [];
  const lift = (k: keyof typeof WEIGHTS) => Math.round((score({ ...letters, [k]: "A" }) - gpa) * 100) / 100;
  if (letters.late !== "A") {
    const move = Math.ceil(late - (BANDS.late[0] / 100) * absences);
    changes.push({
      key: "late",
      gain: lift("late"),
      text: `Send ${num(move)} more ${move === 1 ? "request" : "requests"} at least two days ahead. Planned absences (training, meetings, leave) are the easiest to move.`,
    });
  }
  if (letters.bench !== "A") {
    const need = Math.ceil((BANDS.bench[0] * absences) / DAYS_PER_LISTED_SUB_MONTH);
    changes.push({
      key: "bench",
      gain: lift("bench"),
      text: `Grow your list from ${num(v.list)} to ${subs(need)} (${num(need - v.list)} more).`,
    });
  }
  if (activePct !== null && letters.active !== "A") {
    const need = Math.ceil((BANDS.active[0] / 100) * v.list);
    changes.push({
      key: "active",
      gain: lift("active"),
      text: `Bring ${num(need - Math.min(v.worked!, v.list))} more of your listed subs back to work each month (call the ones who have not worked).`,
    });
  }
  changes.sort((a, b) => b.gain - a.gain);

  return {
    ready: true,
    fillPct,
    latePct,
    benchRatio,
    capacity,
    activePct,
    unfilled: absences - filled,
    measures,
    gpa,
    letter: gpaLetter(gpa),
    changes: changes.filter((c) => c.gain > 0).slice(0, 2),
  };
}

export const EXAMPLE: GraderInput = { absences: 220, filled: 176, late: 90, list: 70, worked: 25 };
