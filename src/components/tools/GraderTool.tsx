"use client";

import Link from "@/components/AppLink";
import { useEffect, useState } from "react";
import { ArrowRight, Printer } from "lucide-react";
import { NumberField, fmt, notANumber, toNum } from "@/components/tools/Fields";
import { ToolAsk } from "@/components/tools/ToolAsk";
import { track, trackOnce } from "@/lib/watch";
import { countResult } from "@/components/seo/PageCount";
import { BANDS, DAYS_PER_LISTED_SUB_MONTH, EXAMPLE, grade, type GraderInput, type Letter } from "@/lib/tools/grader";

const TOOL = "Substitute coverage grader";
const ID = "coverage-grader";
type Nums = Record<keyof GraderInput, string>;
const EMPTY: Nums = { absences: "", filled: "", late: "", list: "", worked: "" };
const TONE: Record<Letter, string> = {
  A: "bg-teal-500 text-navy-950",
  B: "bg-teal-300 text-navy-950",
  C: "bg-gold-300 text-navy-950",
  D: "bg-gold-500 text-navy-950",
  F: "bg-red-300 text-navy-950",
};

export function GraderTool() {
  const [n, setN] = useState<Nums>(EMPTY);
  const [asking, setAsking] = useState(false);
  const [unlocked, setUnlocked] = useState<{ name: string; org: string } | null>(null);

  const input: GraderInput = {
    absences: toNum(n.absences),
    filled: toNum(n.filled),
    late: toNum(n.late),
    list: toNum(n.list),
    worked: toNum(n.worked),
  };
  const badBox = (Object.keys(n) as (keyof Nums)[]).some((k) => notANumber(n[k]));
  const g = badBox ? null : grade(input);
  // Why there is no grade yet, in the reader's terms.
  const waiting = badBox
    ? "One box holds something that is not a number. Fix the box marked in red to see your grade."
    : input.absences === 0
      ? "With no absences there is nothing to grade. Type the days a substitute was needed this month."
      : "Type the first four numbers. Your grade appears here.";

  const touch = () => trackOnce("tool_start", { tool: ID });
  const set = (k: keyof Nums) => (v: string) => {
    touch();
    setN((all) => ({ ...all, [k]: v }));
  };
  const letter = g?.letter ?? "";
  useEffect(() => {
    if (!letter) return;
    trackOnce("tool_result", { tool: ID, grade: letter });
    // Our own count of grades reached (no grade, no numbers: only that one was reached).
    countResult("grade_reached");
  }, [letter]);

  const example = () => {
    touch();
    track("tool_example", { tool: ID });
    setN({ absences: String(EXAMPLE.absences), filled: String(EXAMPLE.filled), late: String(EXAMPLE.late), list: String(EXAMPLE.list), worked: String(EXAMPLE.worked) });
  };

  const summary = g
    ? [
        TOOL,
        `Absences needing a sub in the month: ${n.absences}`,
        `Filled: ${n.filled}`,
        `Sent a day or less ahead: ${n.late}`,
        `Subs on the list: ${n.list}`,
        `Subs who worked at least one day: ${n.worked || "not given"}`,
        `Grade: ${g.letter} (${g.gpa.toFixed(2)} of 4)`,
        ...g.measures.map((m) => `${m.label}: ${m.value} (${m.letter})`),
        ...g.changes.map((c, i) => `Change ${i + 1}: ${c.text}`),
      ].join("\n")
    : TOOL;

  // Targets for the fuller version: what each number has to be for a B and an A next month.
  const targets = g
    ? (() => {
        const a = input.absences!;
        const list = input.list!;
        return [
          { label: "Absences filled", b: Math.ceil((BANDS.fill[1] / 100) * a), aa: Math.ceil((BANDS.fill[0] / 100) * a), now: Math.min(input.filled!, a) },
          { label: "Requests sent a day or less ahead (at most)", b: Math.floor((BANDS.late[1] / 100) * a), aa: Math.floor((BANDS.late[0] / 100) * a), now: Math.min(input.late!, a) },
          { label: "Subs on the list", b: Math.ceil((BANDS.bench[1] * a) / DAYS_PER_LISTED_SUB_MONTH), aa: Math.ceil((BANDS.bench[0] * a) / DAYS_PER_LISTED_SUB_MONTH), now: list },
          ...(input.worked !== null
            ? [{ label: "Listed subs who work at least one day", b: Math.ceil((BANDS.active[1] / 100) * list), aa: Math.ceil((BANDS.active[0] / 100) * list), now: Math.min(input.worked, list) }]
            : []),
        ];
      })()
    : [];

  return (
    <div className="space-y-8">
      <div id="tool" className="scroll-mt-28 overflow-clip rounded-3xl border border-cloud bg-white shadow-[0_40px_80px_-50px_rgba(6,10,31,0.35)]">
        <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div data-tool-inputs className="grid content-start gap-x-6 gap-y-5 px-6 py-7 sm:grid-cols-2 sm:px-9 sm:py-8">
            <div className="flex flex-wrap items-center justify-between gap-3 sm:col-span-2">
              <h2 className="font-display text-2xl font-semibold text-navy-950">One month of your numbers</h2>
              <button type="button" onClick={example} className="text-sm font-semibold text-teal-700 underline underline-offset-2">
                Try the worked example
              </button>
            </div>
            <NumberField label="Absences that needed a substitute" suffix="this month" value={n.absences} onChange={set("absences")} help="Count each day a sub was needed. A three-day absence is three." />
            <NumberField label="Of those, how many had a substitute" suffix="filled" value={n.filled} onChange={set("filled")} />
            <NumberField label="Requests that went out the day before or the same day" suffix="requests" value={n.late} onChange={set("late")} help="Your absence system can usually show the date each request was entered." />
            <NumberField label="Substitutes on your list" suffix="subs" value={n.list} onChange={set("list")} help="Everyone who could accept a job, working or not." />
            <NumberField label="Subs who worked at least one day this month (optional)" suffix="subs" value={n.worked} onChange={set("worked")} wide />
          </div>

          <div className="bg-navy-950 text-white">
            <div className="px-6 py-7 sm:px-9 sm:py-8" aria-live="polite">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-300">Your coverage grade</p>
              {!g ? (
                <p className="mt-4 text-lg leading-relaxed text-white/80">{waiting}</p>
              ) : (
                <>
                  <div className="mt-3 flex items-center gap-4">
                    <span className={`inline-flex size-20 items-center justify-center rounded-2xl font-display text-5xl font-semibold ${TONE[g.letter]}`}>{g.letter}</span>
                    <span className="text-white/80">
                      {g.gpa.toFixed(2)} of 4 points.
                      <br />
                      {fmt(g.unfilled)} {g.unfilled === 1 ? "absence" : "absences"} had no sub this month.
                    </span>
                  </div>
                  <ul className="mt-6 divide-y divide-white/10 border-y border-white/10">
                    {g.measures.map((m) => (
                      <li key={m.key} className="py-3">
                        <div className="flex items-baseline justify-between gap-3">
                          <span className="font-semibold">{m.label}</span>
                          <span className="flex items-center gap-2 tabular-nums">
                            {m.value}
                            <span className={`inline-flex size-7 items-center justify-center rounded-md text-sm font-bold ${TONE[m.letter]}`}>{m.letter}</span>
                          </span>
                        </div>
                        <p className="mt-1 text-sm leading-relaxed text-white/70">{m.means}</p>
                      </li>
                    ))}
                  </ul>
                  {g.changes.length > 0 && (
                    <div className="mt-6">
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-300">The two changes that move your grade most</p>
                      <ol className="mt-3 space-y-3">
                        {g.changes.map((c, i) => (
                          <li key={c.key} className="flex gap-3">
                            <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-teal-500 text-sm font-bold text-navy-950">{i + 1}</span>
                            <span>
                              {c.text} <span className="text-white/60">(+{c.gain.toFixed(2)} points)</span>
                            </span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}
                  {!asking && !unlocked && (
                    <button
                      type="button"
                      onClick={() => {
                        setAsking(true);
                        track("tool_full_opened", { tool: ID });
                      }}
                      className="mt-7 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-teal-500 px-6 font-semibold text-navy-950 transition hover:bg-teal-400"
                    >
                      Get the fuller version
                      <ArrowRight className="size-5" strokeWidth={2} />
                    </button>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {asking && !unlocked && g && (
        <ToolAsk
          tool={TOOL}
          toolId={ID}
          heading="The fuller version: your targets for a B and an A"
          body="See the number each measure needs next month to reach a B and an A, and a one-page grade report to print for your principals or board. It opens here as soon as you send this."
          summary={summary}
          onUnlocked={(who) => {
            setUnlocked(who);
            setAsking(false);
          }}
        />
      )}

      {unlocked && g && (
        <section aria-labelledby="full-h" className="rounded-3xl border border-cloud bg-white p-6 sm:p-9 print:border-0 print:p-0">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-700">Grade report{unlocked.org ? ` for ${unlocked.org}` : ""}</p>
              <h2 id="full-h" className="mt-2 font-display text-2xl font-semibold text-navy-950">
                Coverage grade {g.letter}: {g.gpa.toFixed(2)} of 4
              </h2>
            </div>
            <button
              type="button"
              onClick={() => {
                track("tool_print", { tool: ID });
                window.print();
              }}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-navy-950/15 px-5 text-sm font-semibold text-navy-950 hover:border-teal-600 print:hidden"
            >
              <Printer className="size-4" strokeWidth={2} /> Print or save as PDF
            </button>
          </div>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[30rem] text-left text-[0.95rem]">
              <caption className="sr-only">Targets for next month</caption>
              <thead className="border-b border-cloud text-sm text-slate-ink">
                <tr>
                  <th scope="col" className="py-2 pr-4">Next month, with the same absences</th>
                  <th scope="col" className="py-2 pr-4">Now</th>
                  <th scope="col" className="py-2 pr-4">For a B</th>
                  <th scope="col" className="py-2 pr-4">For an A</th>
                </tr>
              </thead>
              <tbody>
                {targets.map((t) => (
                  <tr key={t.label} className="border-b border-cloud/70">
                    <th scope="row" className="py-2 pr-4 font-semibold">{t.label}</th>
                    <td className="py-2 pr-4 tabular-nums">{fmt(t.now)}</td>
                    <td className="py-2 pr-4 tabular-nums">{fmt(t.b)}</td>
                    <td className="py-2 pr-4 tabular-nums">{fmt(t.aa)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <h3 className="mt-8 font-display text-xl font-semibold text-navy-950">What to say to your principals</h3>
          <p className="mt-3 max-w-3xl whitespace-pre-line rounded-2xl bg-mist p-5 leading-relaxed text-navy-950">
            {[
              `Last month we had ${fmt(input.absences!)} absences that needed a sub, and ${fmt(g.unfilled)} went unfilled. Our grade is ${g.letter}.`,
              ...g.changes.map((c, i) => `${i + 1}. ${c.text}`),
              "Please enter planned absences as soon as you know them. A request sent more than three days ahead is far more likely to be filled.",
            ].join("\n")}
          </p>
          <p className="mt-6 text-slate-ink">
            Want help closing the gap?{" "}
            <Link href="/book-a-call" className="font-semibold text-teal-700 underline">Book a 30-minute staffing call</Link>.
          </p>
        </section>
      )}
    </div>
  );
}
