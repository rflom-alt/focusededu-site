// The substitute request form and the teacher absence form (2026-12-30): the fields, the checks and the wording
// of the message. No React here, so scripts/check-tools.test.ts can run it. The Word versions carry the same
// fields (scripts/substitute-forms/build.py). Change both together.

export type FormKind = "request" | "absence";
export type Field =
  | "school" | "first" | "last" | "length" | "start" | "end" | "position" | "otherPosition" | "out" | "grade" | "room" | "duties"
  | "report" | "plans" | "notes" | "by" | "phone" | "email" | "answerBy" | "type" | "needSub";
export type FormValues = Record<Field, string>;

export const LENGTHS = ["Full day", "Half day, morning", "Half day, afternoon"];
export const POSITIONS = ["Teacher", "Special education teacher", "Paraprofessional", "Other"];
export const ABSENCE_TYPES = ["Illness", "Personal", "Professional development", "School business", "Jury duty", "Bereavement", "Other"];

export const EMPTY_FORM: FormValues = {
  school: "", first: "", last: "", length: "", start: "", end: "", position: "Teacher", otherPosition: "", out: "", grade: "", room: "", duties: "",
  report: "", plans: "", notes: "", by: "", phone: "", email: "", answerBy: "", type: "", needSub: "Yes",
};

/** Shown in the message panel until the visitor types. Made-up names and a number reserved for examples. */
export const EXAMPLE_FORM: FormValues = {
  ...EMPTY_FORM,
  school: "Lincoln Elementary", first: "2027-01-12", last: "2027-01-13", length: "Full day", start: "07:45", end: "15:15", out: "Ms. Rivera", grade: "Grade 3", room: "14",
  duties: "Lunch duty, 11:30", report: "Main office, ask for Dana Cole", plans: "Blue folder on the desk", by: "Dana Cole", phone: "(555) 555-0142",
  answerBy: "Monday, 3 PM", type: "Personal",
};

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
type Ymd = { y: number; m: number; d: number; w: number };
function parse(iso: string): Ymd | null {
  const hit = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  // A year before 2000 is a year still being typed.
  if (!hit || Number(hit[1]) < 2000) return null;
  const [y, m, d] = hit.slice(1).map(Number);
  const at = new Date(Date.UTC(y, m - 1, d));
  return at.getUTCMonth() === m - 1 && at.getUTCDate() === d ? { y, m, d, w: at.getUTCDay() } : null;
}
const long = (x: Ymd, year = true) => `${DAYS[x.w]}, ${MONTHS[x.m - 1]} ${x.d}${year ? `, ${x.y}` : ""}`;

/** "Tue, Jan 12 to Wed, Jan 13, 2027". A single day when there is no last day. */
export function dateLine(v: FormValues, year = true): string {
  const a = parse(v.first);
  const b = parse(v.last);
  if (!a) return "";
  if (!b || v.last === v.first) return long(a, year);
  return `${long(a, year && a.y !== b.y)} to ${long(b, year)}`;
}
/** Monday to Friday days in a range that runs over a weekend. 0 for one day, or a range inside one school week. */
export function schoolDays(v: FormValues): number {
  const [a, b] = [parse(v.first), parse(v.last)];
  if (!a || !b || v.last <= v.first) return 0;
  const span = Math.round((Date.UTC(b.y, b.m - 1, b.d) - Date.UTC(a.y, a.m - 1, a.d)) / 86_400_000) + 1;
  let n = 0;
  for (let i = 0; i < span; i++) if ((a.w + i) % 7 !== 0 && (a.w + i) % 7 !== 6) n++;
  return n < span ? n : 0;
}
/** "4 days, school days only". Empty unless the range runs over a weekend. */
export function schoolDaysLine(v: FormValues): string {
  const n = schoolDays(v);
  return n ? `${n} ${n === 1 ? "day" : "days"}, school days only` : "";
}
/** "15:15" becomes "3:15 PM". */
export function clock(t: string): string {
  const hit = /^(\d{2}):(\d{2})/.exec(t);
  if (!hit) return "";
  const h = Number(hit[1]);
  return `${h % 12 || 12}:${hit[2]} ${h < 12 ? "AM" : "PM"}`;
}
export function hoursLine(v: FormValues): string {
  const [a, b] = [clock(v.start), clock(v.end)];
  return a && b ? `${a} to ${b}` : a ? `from ${a}` : b ? `until ${b}` : "";
}

const minutes = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));
const span = (m: number) =>
  [m >= 60 && `${Math.floor(m / 60)} ${m < 120 ? "hour" : "hours"}`, m % 60 && `${m % 60} ${m % 60 === 1 ? "minute" : "minutes"}`].filter(Boolean).join(" ");

/** The visitor's own date, as a date box holds it. */
export function todayIso(now = new Date()): string {
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

/** Entries that look wrong or contradict each other. Plain sentences, shown beside the form. Nothing is blocked. */
export function problems(v: FormValues, today = todayIso()): string[] {
  const out: string[] = [];
  const [a, b] = [parse(v.first), parse(v.last)];
  if (a && b && v.last < v.first) out.push("The last day is before the first day.");
  else if (a && (!b || v.last === v.first) && (a.w === 0 || a.w === 6)) out.push(`${long(a)} is a ${a.w ? "Saturday" : "Sunday"}.`);
  else if (a && b && (a.w === 0 || a.w === 6) && v.last > v.first && !schoolDays(v)) out.push("Both days are on a weekend.");
  if (a && v.first < today) out.push(`${long(a)} is in the past.`);
  if (v.start && v.end && v.end <= v.start) out.push("The end time is not after the start time.");
  else if (v.length === "Full day" && v.start && v.end && minutes(v.end) - minutes(v.start) < 300)
    out.push(`Full day is chosen, but the times cover only ${span(minutes(v.end) - minutes(v.start))}.`);
  return out;
}

const NEEDS: Record<FormKind, [Field, string][]> = {
  // What a substitute has to know before they can say yes.
  request: [["first", "the date"], ["length", "full or half day"], ["start", "start time"], ["end", "end time"], ["school", "the school"], ["grade", "grade and subject"], ["room", "the room"], ["report", "who to report to"], ["plans", "where the lesson plans are"], ["phone", "a phone number to answer"]],
  absence: [["out", "your name"], ["first", "the date"], ["length", "full or half day"], ["school", "the school"], ["type", "type of absence"], ["plans", "where your lesson plans are"]],
};
export function missing(kind: FormKind, v: FormValues): string[] {
  const list = NEEDS[kind]
    .filter(([k]) => !v[k].trim() && !(k === "phone" && v.email.trim()) && !(kind === "absence" && k === "plans" && v.needSub === "No"))
    .map(([, words]) => words);
  return v.position === "Other" && !v.otherPosition.trim() ? [...list, kind === "request" ? "the position" : "your position"] : list;
}

export function isBlank(v: FormValues): boolean {
  return (Object.keys(v) as Field[]).every((k) => v[k].trim() === EMPTY_FORM[k]);
}

/** "14" and "B12" become "Room 14" and "Room B12". A named place, like "Library", stays as typed. */
const room = (r: string) => (/^(\d|[a-z]$|(?!rm)[a-z]{1,2}[ -]?\d{1,4}[a-z]?$)/i.test(r) ? `Room ${r}` : r);
/** The position as a person would say it: what was typed when "Other" is chosen. */
export const positionOf = (v: FormValues) => (v.position === "Other" ? v.otherPosition.trim() : v.position);
const dot = (s: string) => (/[.!?]$/.test(s) ? s : `${s}.`);
const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

/** The message as an email. Blank fields are left out, never printed as blanks. */
export function emailText(kind: FormKind, raw: FormValues): { subject: string; body: string } {
  const v = trimmed(raw);
  const when = [dateLine(v), schoolDaysLine(v), lower(v.length), hoursLine(v)].filter(Boolean).join(", ");
  const where = [v.school, v.room && room(v.room)].filter(Boolean).join(", ");
  const line = (label: string, value: string) => (value ? `${label}: ${value}` : "");
  if (kind === "request") {
    const contact = [v.phone, v.email].filter(Boolean).join(" or ");
    const reply = `Please reply yes or no${v.answerBy ? ` by ${v.answerBy}` : ""}${contact ? `, or contact ${v.by ? `${v.by} at ` : ""}${contact}` : ""}.`;
    return {
      subject: ["Substitute needed", [dateLine(v, false), v.school, v.grade].filter(Boolean).join(", ")].filter(Boolean).join(": "),
      body: [
        "We need a substitute. The details:",
        "",
        ...[
          line("When", when),
          line("Where", where),
          line("Position", [positionOf(v), v.grade].filter(Boolean).join(", ")),
          line("Covering for", v.out),
          line("Duties", v.duties),
          line("Report to", v.report),
          line("Lesson plans", v.plans),
          line("Good to know", v.notes),
        ].filter(Boolean),
        "",
        reply,
        ...(v.by ? ["", "Thank you,", v.by] : []),
      ].join("\n"),
    };
  }
  return {
    subject: ["Absence", [v.out, dateLine(v, false)].filter(Boolean).join(", ")].filter(Boolean).join(": "),
    body: [
      "I will be out. The details:",
      "",
      ...[
        line("Name", v.out),
        line("When", when),
        line("Where", where),
        line("Position", [positionOf(v), v.grade].filter(Boolean).join(", ")),
        line("Type of absence", v.type),
        line("Substitute needed", v.needSub),
        line("Classes and duties to cover", v.duties),
        line("Lesson plans", v.plans),
        line("Good to know", v.notes),
      ].filter(Boolean),
      ...(v.out ? ["", "Thank you,", v.out] : []),
    ].join("\n"),
  };
}

/** The same message, short enough to text. */
export function smsText(kind: FormKind, raw: FormValues): string {
  const v = trimmed(raw);
  const when = [dateLine(v, false), schoolDaysLine(v), lower(v.length), hoursLine(v)].filter(Boolean).join(", ");
  const where = [v.school, v.room && room(v.room)].filter(Boolean).join(", ");
  if (kind === "request") {
    const job = [positionOf(v), v.grade, v.out && `for ${v.out}`].filter(Boolean).join(", ");
    return [
      `${["Sub needed", when].filter(Boolean).join(" ")}.`,
      where && dot(where),
      job && dot(job),
      v.duties && dot(`Duties: ${v.duties}`),
      v.report && dot(`Report to: ${v.report}`),
      v.plans && dot(`Plans: ${v.plans}`),
      v.notes && dot(v.notes),
      `Reply YES or NO${v.answerBy ? ` by ${v.answerBy}` : ""}.`,
      [v.by, v.phone].filter(Boolean).join(", "),
    ].filter(Boolean).join(" ");
  }
  return [
    `${[v.out ? `${v.out}: out` : "I will be out", when].filter(Boolean).join(" ")}.`,
    where && dot(where),
    v.type && dot(`Type: ${v.type}`),
    v.needSub === "Yes" ? "Sub needed." : "No sub needed.",
    v.duties && dot(`To cover: ${v.duties}`),
    v.plans && dot(`Plans: ${v.plans}`),
    v.notes && dot(v.notes),
  ].filter(Boolean).join(" ");
}

function trimmed(v: FormValues): FormValues {
  return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, x.trim().replace(/\s*\n\s*/g, "; ")])) as FormValues;
}
