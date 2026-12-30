// The free tools' arithmetic, checked against the worked examples printed on their pages.
//   node --experimental-strip-types --test scripts/check-tools.test.ts   (or: npx tsx --test ...)
import { test } from "node:test";
import assert from "node:assert/strict";
import { vacancy, EXAMPLE as V } from "../src/lib/tools/vacancy.ts";
import { grade, EXAMPLE as G } from "../src/lib/tools/grader.ts";
import { EMPTY_FORM, EXAMPLE_FORM, clock, dateLine, emailText, isBlank, missing, problems, schoolDays, smsText, todayIso } from "../src/lib/tools/request-form.ts";
import { caseload, EXAMPLE as C, SERVICES, STATES, type CaseloadInput } from "../src/lib/tools/caseload.ts";

test("vacancy worked example", () => {
  const r = vacancy(V);
  assert.equal(r.periodsWeek, 25);
  assert.equal(r.staffHoursWeek, 18.75);
  assert.equal(r.iepAtRiskTotal, 9000);
  assert.equal(r.studentDays, 360);
  assert.deepEqual(r.dollarsWeek, { low: 750, high: 750, from: "typed" });
  assert.equal(r.limit, null);
});
test("vacancy: a sub in Pennsylvania for 6 weeks is past the 20-day limit; NCTQ range when pay is empty", () => {
  const r = vacancy({ ...V, cover: "sub", perPeriod: null });
  assert.equal(r.subDaysTotal, 30);
  assert.equal(r.overLimit, true);
  assert.deepEqual(r.dollarsWeek, { low: 490, high: 740, from: "nctq" });
});
test("vacancy: nothing typed gives no answer and no dollars", () => {
  const r = vacancy({ role: "teacher", cover: "teachers", state: "other", weeks: null, periods: null, minutes: null, students: null, iepMinutes: null, subDaily: null, perPeriod: null, hourly: null });
  assert.equal(r.periodsWeek, null);
  assert.equal(r.dollarsWeek, null);
});
test("grader worked example", () => {
  const g = grade(G)!;
  assert.equal(g.fillPct, 80);
  assert.equal(g.latePct, 40.9);
  assert.equal(g.capacity, 203);
  assert.equal(g.benchRatio, 0.92);
  assert.equal(g.activePct, 35.7);
  assert.deepEqual(g.measures.map((m) => m.letter), ["D", "C", "D", "B"]);
  assert.equal(g.gpa, 1.45);
  assert.equal(g.letter, "D");
  assert.deepEqual(g.changes.map((c) => [c.key, c.gain]), [["bench", 0.75], ["late", 0.5]]);
  assert.match(g.changes[0].text, /from 70 to 95 subs \(25 more\)/);
  assert.match(g.changes[1].text, /Send 46 more requests/);
});
test("grader: perfect month is an A with no changes", () => {
  const g = grade({ absences: 100, filled: 100, late: 0, list: 100, worked: 50 })!;
  assert.equal(g.letter, "A");
  assert.equal(g.changes.length, 0);
});
test("grader: incomplete input gives no grade", () => {
  assert.equal(grade({ absences: 100, filled: null, late: 3, list: 4, worked: null }), null);
});

const run = (over: Partial<CaseloadInput> = {}) => {
  const o = caseload({ ...C, ...over });
  assert.ok(o.ok, o.ok ? "" : o.message);
  return o.result;
};
const refuses = (over: Partial<CaseloadInput>, says: RegExp) => {
  const o = caseload({ ...C, ...over });
  assert.ok(!o.ok);
  assert.match(o.message, says);
};
test("caseload worked example", () => {
  const r = run();
  assert.equal(r.serviceHours, 50);
  assert.equal(r.directHours, 22.5);
  assert.equal(r.needed.toFixed(2), "2.22");
  assert.equal(r.gap!.toFixed(2), "0.72");
  assert.equal(r.uncovered, 16.25);
  assert.equal(r.spare, 0);
  assert.equal(r.limit, 65);
  assert.equal(r.minByLimit, 2);
});
test("caseload: a group session counts once for the provider, not once per student", () => {
  assert.equal(run({ individual: 0, group: 600, groupSize: 5 }).serviceHours, 2);
  assert.equal(run({ individual: null, group: 600, groupSize: 5 }).serviceHours, 2);
  assert.equal(run({ individual: 600, group: null, groupSize: null }).serviceHours, 10);
  assert.equal(run({ individual: 600, group: 0, groupSize: 0 }).serviceHours, 10);
});
test("caseload: enough, exactly enough, none and unknown providers", () => {
  const spare = run({ have: 3 });
  assert.equal(spare.uncovered, 0);
  assert.equal(spare.spare, 17.5);
  assert.ok(spare.gap! < 0);
  const even = run({ individual: 1350, group: 0, have: 1 });
  assert.deepEqual([even.needed, even.gap, even.uncovered, even.spare], [1, 0, 0, 0]);
  assert.equal(run({ have: 0 }).uncovered, 50);
  const unknown = run({ have: null });
  assert.deepEqual([unknown.gap, unknown.uncovered, unknown.spare], [null, null, null]);
});
test("caseload: blanks, zeros and impossible entries get a message, never a number", () => {
  refuses({ individual: null, group: null }, /weekly service minutes/);
  refuses({ individual: 0, group: 0 }, /no service minutes/);
  refuses({ groupSize: null }, /usual group/);
  refuses({ groupSize: 1 }, /at least 2/);
  refuses({ hours: 0 }, /hours in one provider/);
  refuses({ hours: 200 }, /up to 80/);
  refuses({ otherShare: null }, /share of the week/);
  refuses({ otherShare: 100 }, /below 100/);
  refuses({ individual: -5 }, /zero or more/);
  refuses({ individual: Infinity }, /zero or more/);
  assert.equal(run({ otherShare: 0 }).directHours, 37.5);
});
test("caseload: state limits apply only to the service the rule names", () => {
  assert.equal(run({ students: 65 }).minByLimit, 1);
  assert.equal(run({ students: 66 }).minByLimit, 2);
  assert.equal(run({ students: null }).minByLimit, null);
  assert.equal(run({ service: "ot" }).limit, null);
  assert.equal(run({ service: "ot", state: "OH" }).limit, 50);
  assert.equal(run({ service: "psych", state: "OH" }).limit, 125);
  assert.equal(run({ service: "counseling", state: "OH" }).limit, null);
  for (const state of ["NJ", "MD"] as const) for (const s of SERVICES) assert.equal(run({ state, service: s.key }).limit, null);
  assert.equal(run({ state: "other" }).rule, null);
  for (const name of ["Delaware", "Georgia"]) assert.ok(!STATES.some((s) => s.label === name));
  assert.equal(run({ state: "KY" }).limit, 65);
  assert.equal(run({ state: "NV" }).limit, 50);
});
test("caseload: group limits", () => {
  assert.equal(run({ state: "NY", groupSize: 6 }).overGroup, true);
  assert.equal(run({ state: "NY", groupSize: 5 }).overGroup, false);
  assert.equal(run({ state: "NJ", groupSize: 6 }).overGroup, true);
  assert.equal(run({ state: "NJ", service: "ot", groupSize: 6 }).overGroup, false);
  assert.equal(run({ state: "NY", group: 0, groupSize: 9 }).overGroup, false);
});
test("grader: says so when a typed number is capped, and one sub is singular", () => {
  const r = grade({ absences: 100, filled: 150, late: 10, list: 1, worked: null })!;
  const fill = r.measures.find((m) => m.key === "fill")!;
  assert.equal(r.fillPct, 100);
  assert.match(fill.means, /You typed 150 filled\. That is more than your absences, so the grade counts 100\./);
  assert.match(r.measures.find((m) => m.key === "bench")!.means, /^1 sub on your list gives /);
  const big = grade({ absences: 100, filled: 80, late: 10, list: 99999999, worked: 1 })!;
  assert.match(big.measures.find((m) => m.key === "active")!.means, /^1 of 99,999,999 subs /);
  // Nothing is added when no number was capped.
  assert.doesNotMatch(grade(G)!.measures.map((m) => m.means).join(" "), /You typed/);
});

const NOW = "2026-12-30";
test("request form: dates and times read as a person writes them", () => {
  const on = (first: string, last = "") => ({ ...EMPTY_FORM, first, last });
  assert.equal(dateLine(on("2027-01-12")), "Tue, Jan 12, 2027");
  assert.equal(dateLine(on("2027-01-12", "2027-01-12")), "Tue, Jan 12, 2027");
  assert.equal(dateLine(on("2027-01-12", "2027-01-13")), "Tue, Jan 12 to Wed, Jan 13, 2027");
  assert.equal(dateLine(on("2026-12-31", "2027-01-04")), "Thu, Dec 31, 2026 to Mon, Jan 4, 2027");
  assert.equal(dateLine(on("2027-02-30")), "");
  assert.deepEqual(["00:05", "12:00", "15:15", ""].map(clock), ["12:05 AM", "12:00 PM", "3:15 PM", ""]);
});
test("request form: the message carries what was typed and never the type of absence", () => {
  const mail = emailText("request", EXAMPLE_FORM);
  assert.equal(mail.subject, "Substitute needed: Tue, Jan 12 to Wed, Jan 13, Lincoln Elementary, Grade 3");
  assert.match(mail.body, /When: Tue, Jan 12 to Wed, Jan 13, 2027, full day, 7:45 AM to 3:15 PM\nWhere: Lincoln Elementary, Room 14\n/);
  for (const text of [mail.body, mail.subject, smsText("request", EXAMPLE_FORM)]) assert.doesNotMatch(text, /Personal/);
  assert.match(emailText("absence", EXAMPLE_FORM).body, /Type of absence: Personal/);
});
test("request form: empty boxes leave no empty lines, and room is not said twice", () => {
  const v = { ...EMPTY_FORM, first: "2027-01-12", room: "Room 9", notes: "Park in lot B\nBring ID" };
  const { subject, body } = emailText("request", v);
  assert.equal(subject, "Substitute needed: Tue, Jan 12");
  assert.doesNotMatch(body.replace("The details:", ""), /: *$/m);
  assert.match(body, /Where: Room 9\n/);
  assert.match(body, /Good to know: Park in lot B; Bring ID/);
  assert.match(body, /Please reply yes or no\.$/);
});
test("request form: says what is missing and what contradicts", () => {
  assert.equal(isBlank(EMPTY_FORM), true);
  assert.deepEqual(missing("request", EXAMPLE_FORM), []);
  assert.deepEqual(missing("absence", EXAMPLE_FORM), []);
  assert.equal(missing("request", { ...EXAMPLE_FORM, phone: "", email: "a@b.test" }).length, 0);
  assert.deepEqual(missing("absence", { ...EXAMPLE_FORM, plans: "", needSub: "No" }), []);
  assert.deepEqual(problems(EXAMPLE_FORM, NOW), []);
  assert.equal(problems({ ...EXAMPLE_FORM, last: "2027-01-11" }, NOW).length, 1);
  assert.match(problems({ ...EMPTY_FORM, first: "2027-01-16" }, NOW)[0], /Saturday/);
  assert.equal(problems({ ...EXAMPLE_FORM, end: "07:00" }, NOW).length, 1);
});
test("request form: length of day starts unchosen, and a short full day gets a notice", () => {
  assert.equal(EMPTY_FORM.length, "");
  assert.ok(missing("request", { ...EXAMPLE_FORM, length: "" }).includes("full or half day"));
  const v = { ...EMPTY_FORM, first: "2027-01-12", start: "08:00", end: "11:30" };
  assert.match(emailText("request", v).body, /When: Tue, Jan 12, 2027, 8:00 AM to 11:30 AM\n/);
  assert.deepEqual(problems(v, NOW), []);
  assert.deepEqual(problems({ ...v, length: "Full day" }, NOW), ["Full day is chosen, but the times cover only 3 hours 30 minutes."]);
  assert.deepEqual(problems({ ...v, length: "Half day, morning" }, NOW), []);
  assert.deepEqual(problems({ ...v, length: "Full day", end: "13:00" }, NOW), []);
  assert.match(problems({ ...v, length: "Full day", end: "12:59" }, NOW)[0], /4 hours 59 minutes/);
  assert.match(problems({ ...v, length: "Full day", end: "09:01" }, NOW)[0], /only 1 hour 1 minute\./);
  // Nothing chosen for "when" leaves no gap in the text.
  assert.match(smsText("request", { ...EMPTY_FORM, school: "Oak" }), /^Sub needed\. Oak\./);
  assert.match(smsText("absence", { ...EMPTY_FORM, school: "Oak" }), /^I will be out\. Oak\./);
});
test("request form: a typed position is used in every message", () => {
  const v = { ...EXAMPLE_FORM, position: "Other", otherPosition: " School nurse " };
  for (const kind of ["request", "absence"] as const) assert.match(emailText(kind, v).body, /Position: School nurse, Grade 3\n/);
  assert.match(smsText("request", v), /School nurse, Grade 3, for Ms\. Rivera\./);
  assert.deepEqual(missing("request", v), []);
  assert.deepEqual(missing("request", { ...v, otherPosition: "" }), ["the position"]);
  assert.match(emailText("request", { ...v, otherPosition: "" }).body, /Position: Grade 3\n/);
});
test("request form: Room is added to numbers and short codes only", () => {
  const where = (room: string) => /Where: (.*)/.exec(emailText("request", { ...EMPTY_FORM, room }).body)![1];
  for (const [typed, said] of [["14", "Room 14"], ["208A", "Room 208A"], ["B12", "Room B12"], ["b-12", "Room b-12"], ["C", "Room C"], ["Library", "Library"], ["Gym", "Gym"], ["Portable 4", "Portable 4"], ["Room 9", "Room 9"], ["Rm 9", "Rm 9"]]) assert.equal(where(typed), said);
});
test("request form: a range over a weekend counts the school days", () => {
  const on = (first: string, last: string) => ({ ...EXAMPLE_FORM, first, last });
  assert.equal(schoolDays(on("2027-01-14", "2027-01-19")), 4);
  assert.equal(schoolDays(on("2027-01-11", "2027-01-15")), 0); // Monday to Friday: nothing to add
  assert.equal(schoolDays(on("2027-01-11", "2027-01-24")), 10);
  assert.equal(schoolDays(on("2027-01-16", "2027-01-18")), 1);
  assert.equal(schoolDays(on("2027-03-12", "2027-03-15")), 2); // clocks change on the 14th
  assert.match(emailText("request", on("2027-01-14", "2027-01-19")).body, /When: Thu, Jan 14 to Tue, Jan 19, 2027, 4 days, school days only, full day, /);
  assert.match(smsText("absence", on("2027-01-16", "2027-01-18")), /Mon, Jan 18, 1 day, school days only, /);
  assert.doesNotMatch(emailText("request", EXAMPLE_FORM).body, /school days only/);
  assert.deepEqual(problems(on("2027-01-16", "2027-01-17"), NOW), ["Both days are on a weekend."]);
});
test("request form: a past date gets a notice, today does not", () => {
  assert.equal(todayIso(new Date(2027, 0, 5, 23, 59)), "2027-01-05");
  assert.deepEqual(problems({ ...EMPTY_FORM, first: "2026-12-29" }, NOW), ["Tue, Dec 29, 2026 is in the past."]);
  assert.deepEqual(problems({ ...EMPTY_FORM, first: NOW }, NOW), []);
  assert.deepEqual(problems({ ...EMPTY_FORM, first: "0002-01-12" }, NOW), []); // a year half typed
});
