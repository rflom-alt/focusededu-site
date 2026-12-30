// The substitute request form and the teacher absence form (2026-12-30): the fields, the checks and the wording
// of the message. No React here, so scripts/check-tools.test.ts can run it. The Word versions carry the same
// fields (scripts/substitute-forms/build.py). Change both together.

export type FormKind = "request" | "absence";
export type Field =
  | "school" | "first" | "last" | "length" | "start" | "end" | "position" | "out" | "grade" | "room" | "duties"
  | "report" | "plans" | "notes" | "by" | "phone" | "email" | "answerBy" | "type" | "needSub";
export type FormValues = Record<Field, string>;

export const LENGTHS = ["Full day", "Half day, morning", "Half day, afternoon"];
export const POSITIONS = ["Teacher", "Special education teacher", "Paraprofessional", "Other"];
export const ABSENCE_TYPES = ["Illness", "Personal", "Professional development", "School business", "Jury duty", "Bereavement", "Other"];

export const EMPTY_FORM: FormValues = {
  school: "", first: "", last: "", length: "Full day", start: "", end: "", position: "Teacher", out: "", grade: "", room: "", duties: "",
  report: "", plans: "", notes: "", by: "", phone: "", email: "", answerBy: "", type: "", needSub: "Yes",
};

/** Shown in the message panel until the visitor types. Made-up names and a number reserved for examples. */
export const EXAMPLE_FORM: FormValues = {
  ...EMPTY_FORM,
  school: "Lincoln Elementary", first: "2027-01-12", last: "2027-01-13", start: "07:45", end: "15:15", out: "Ms. Rivera", grade: "Grade 3", room: "14",
  duties: "Lunch duty, 11:30", report: "Main office, ask for Dana Cole", plans: "Blue folder on the desk", by: "Dana Cole", phone: "(555) 555-0142",
  answerBy: "Monday, 3 PM", type: "Personal",
};

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
type Ymd = { y: number; m: number; d: number; w: number };
function parse(iso: string): Ymd | null {
  const hit = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!hit) return null;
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

/** Entries that contradict each other. Plain sentences, shown beside the form. */
export function problems(v: FormValues): string[] {
  const out: string[] = [];
  const [a, b] = [parse(v.first), parse(v.last)];
  if (a && b && v.last < v.first) out.push("The last day is before the first day.");
  else if (a && (!b || v.last === v.first) && (a.w === 0 || a.w === 6)) out.push(`${long(a)} is a ${a.w ? "Saturday" : "Sunday"}.`);
  if (v.start && v.end && v.end <= v.start) out.push("The end time is not after the start time.");
  return out;
}

const NEEDS: Record<FormKind, [Field, string][]> = {
  // What a substitute has to know before they can say yes.
  request: [["first", "the date"], ["start", "start time"], ["end", "end time"], ["school", "the school"], ["grade", "grade and subject"], ["room", "the room"], ["report", "who to report to"], ["plans", "where the lesson plans are"], ["phone", "a phone number to answer"]],
  absence: [["out", "your name"], ["first", "the date"], ["school", "the school"], ["type", "type of absence"], ["plans", "where your lesson plans are"]],
};
export function missing(kind: FormKind, v: FormValues): string[] {
  return NEEDS[kind]
    .filter(([k]) => !v[k].trim() && !(k === "phone" && v.email.trim()) && !(kind === "absence" && k === "plans" && v.needSub === "No"))
    .map(([, words]) => words);
}

export function isBlank(v: FormValues): boolean {
  return (Object.keys(v) as Field[]).every((k) => v[k].trim() === EMPTY_FORM[k]);
}

const room = (r: string) => (/^\s*(room|rm)\b/i.test(r) ? r.trim() : `Room ${r.trim()}`);
const dot = (s: string) => (/[.!?]$/.test(s) ? s : `${s}.`);
const lower = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

/** The message as an email. Blank fields are left out, never printed as blanks. */
export function emailText(kind: FormKind, raw: FormValues): { subject: string; body: string } {
  const v = trimmed(raw);
  const when = [dateLine(v), lower(v.length), hoursLine(v)].filter(Boolean).join(", ");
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
          line("Position", [v.position === "Other" ? "" : v.position, v.grade].filter(Boolean).join(", ")),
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
        line("Position", [v.position === "Other" ? "" : v.position, v.grade].filter(Boolean).join(", ")),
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
  const when = [dateLine(v, false), lower(v.length), hoursLine(v)].filter(Boolean).join(", ");
  const where = [v.school, v.room && room(v.room)].filter(Boolean).join(", ");
  if (kind === "request") {
    const job = [v.position === "Other" ? "" : v.position, v.grade, v.out && `for ${v.out}`].filter(Boolean).join(", ");
    return [
      `Sub needed ${when}.`,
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
    `${v.out ? `${v.out}: out` : "I will be out"} ${when}.`,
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
