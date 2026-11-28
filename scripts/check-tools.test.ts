// The free tools' arithmetic, checked against the worked examples printed on their pages.
//   node --experimental-strip-types --test scripts/check-tools.test.ts   (or: npx tsx --test ...)
import { test } from "node:test";
import assert from "node:assert/strict";
import { vacancy, EXAMPLE as V } from "../src/lib/tools/vacancy.ts";
import { grade, EXAMPLE as G } from "../src/lib/tools/grader.ts";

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
