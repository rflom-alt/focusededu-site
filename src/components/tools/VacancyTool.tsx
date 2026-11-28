"use client";

import Link from "@/components/AppLink";
import { useEffect, useState } from "react";
import { ArrowRight, Printer } from "lucide-react";
import { NumberField, SelectField, fmt, toNum, usd } from "@/components/tools/Fields";
import { ToolAsk } from "@/components/tools/ToolAsk";
import { track, trackOnce } from "@/lib/watch";
import {
  COVERS,
  EXAMPLE,
  ROLES,
  STATES,
  SUB_PAY,
  vacancy,
  type Cover,
  type Role,
  type StateKey,
  type VacancyInput,
} from "@/lib/tools/vacancy";

const TOOL = "What a vacancy costs a school each week";
const ID = "vacancy-cost";
type Nums = Record<"weeks" | "periods" | "minutes" | "students" | "iepMinutes" | "subDaily" | "perPeriod" | "hourly", string>;
const EMPTY: Nums = { weeks: "", periods: "", minutes: "", students: "", iepMinutes: "", subDaily: "", perPeriod: "", hourly: "" };
const s = (n: number | null) => (n === null ? "" : String(n));

export function VacancyTool() {
  const [role, setRole] = useState<Role>("teacher");
  const [cover, setCover] = useState<Cover>("sub");
  const [state, setState] = useState<StateKey>("PA");
  const [n, setN] = useState<Nums>(EMPTY);
  const [weeksLeft, setWeeksLeft] = useState("");
  const [asking, setAsking] = useState(false);
  const [unlocked, setUnlocked] = useState<{ name: string; org: string } | null>(null);

  const input: VacancyInput = {
    role,
    cover,
    state,
    weeks: toNum(n.weeks),
    periods: toNum(n.periods),
    minutes: toNum(n.minutes),
    students: toNum(n.students),
    iepMinutes: toNum(n.iepMinutes),
    subDaily: toNum(n.subDaily),
    perPeriod: toNum(n.perPeriod),
    hourly: toNum(n.hourly),
  };
  const r = vacancy(input);
  const weeks = input.weeks ?? 0;

  const touch = () => trackOnce("tool_start", { tool: ID });
  const set = (k: keyof Nums) => (v: string) => {
    touch();
    setN((all) => ({ ...all, [k]: v }));
  };

  const hasAnswer = weeks > 0 && (r.periodsWeek !== null || r.subDaysWeek !== null || r.iepAtRiskWeek !== null);
  useEffect(() => {
    if (hasAnswer) trackOnce("tool_result", { tool: ID, role, cover });
  }, [hasAnswer, role, cover]);

  const example = () => {
    touch();
    track("tool_example", { tool: ID });
    setRole(EXAMPLE.role);
    setCover(EXAMPLE.cover);
    setState(EXAMPLE.state);
    setN({
      weeks: s(EXAMPLE.weeks),
      periods: s(EXAMPLE.periods),
      minutes: s(EXAMPLE.minutes),
      students: s(EXAMPLE.students),
      iepMinutes: s(EXAMPLE.iepMinutes),
      subDaily: s(EXAMPLE.subDaily),
      perPeriod: s(EXAMPLE.perPeriod),
      hourly: s(EXAMPLE.hourly),
    });
  };

  const teaches = role === "teacher" || role === "sped";
  const serves = role !== "teacher";
  const roleLabel = ROLES.find((x) => x.key === role)!.label;
  const coverLabel = COVERS.find((x) => x.key === cover)!.label;

  // The answer, in words, hours and consequences first.
  const lines: { big: string; small: string }[] = [];
  if (r.periodsWeek !== null)
    lines.push({
      big: `${fmt(r.periodsWeek)} class periods a week`,
      small:
        cover === "combined"
          ? "taught in a combined or split room instead of by their own teacher"
          : cover === "sub"
            ? "taught by a day-to-day substitute"
            : "covered by other staff" + (r.staffHoursWeek !== null ? `: ${fmt(r.staffHoursWeek, 2)} hours of their time` : ""),
    });
  if (r.subDaysWeek !== null) lines.push({ big: `${r.subDaysWeek} substitute days a week`, small: weeks ? `${fmt(r.subDaysTotal ?? 0)} days in this seat so far` : "for this one seat" });
  if (r.iepAtRiskWeek !== null)
    lines.push({
      big: `${fmt(r.iepAtRiskWeek)} IEP service minutes a week`,
      small: r.iepNotDelivered ? "not delivered at all" : "delivered by someone who may not hold the qualification the service needs",
    });
  if (r.studentDays !== null) lines.push({ big: `${fmt(r.studentDays)} student-days`, small: "without the regular, qualified person in the seat" });

  const summary = [
    `${TOOL}`,
    `Role: ${roleLabel}`,
    `Covered today by: ${coverLabel}`,
    `State: ${STATES.find((x) => x.key === state)!.label}`,
    `Weeks open: ${n.weeks || "not given"}`,
    teaches ? `Periods a day: ${n.periods || "not given"}, minutes each: ${n.minutes || "not given"}` : "",
    serves ? `IEP service minutes a week: ${n.iepMinutes || "not given"}` : "",
    `Students: ${n.students || "not given"}`,
    ...lines.map((l) => `${l.big}: ${l.small}`),
    r.dollarsWeek ? `${r.dollarLabel}: ${r.dollarsWeek.from === "nctq" ? `${usd(r.dollarsWeek.low)} to ${usd(r.dollarsWeek.high)} a week (NCTQ range)` : `${usd(r.dollarsWeek.low)} a week`}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const left = toNum(weeksLeft);
  const rows = !left || left <= 0 || left > 52 ? [] : Array.from({ length: Math.ceil(left) }, (_, i) => {
      const w = weeks + i + 1;
      return {
        w,
        periods: r.periodsWeek !== null ? r.periodsWeek * w : null,
        hours: r.staffHoursWeek !== null ? r.staffHoursWeek * w : null,
        subDays: r.subDaysWeek !== null ? r.subDaysWeek * w : null,
        iep: r.iepAtRiskWeek !== null ? r.iepAtRiskWeek * w : null,
        dollars: r.dollarsWeek ? { low: r.dollarsWeek.low * w, high: r.dollarsWeek.high * w } : null,
        overLimit: r.limit && r.subDaysWeek !== null ? r.subDaysWeek * w > r.limit.days : false,
      };
    });

  return (
    <div className="space-y-8">
      <div
        id="tool"
        className="scroll-mt-28 overflow-clip rounded-3xl border border-cloud bg-white shadow-[0_40px_80px_-50px_rgba(6,10,31,0.35)]"
      >
        <div className="grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <div data-tool-inputs className="grid content-start gap-x-6 gap-y-5 px-6 py-7 sm:grid-cols-2 sm:px-9 sm:py-8">
            <div className="flex flex-wrap items-center justify-between gap-3 sm:col-span-2">
              <h2 className="font-display text-2xl font-semibold text-navy-950">Your open seat</h2>
              <button type="button" onClick={example} className="text-sm font-semibold text-teal-700 underline underline-offset-2">
                Try the worked example
              </button>
            </div>
            <SelectField label="The role that is open" value={role} options={ROLES} onChange={(v) => { touch(); setRole(v); }} wide />
            <SelectField label="How the gap is covered today" value={cover} options={COVERS} onChange={(v) => { touch(); setCover(v); }} wide />
            <NumberField label="Weeks the seat has been open" suffix="weeks" value={n.weeks} onChange={set("weeks")} />
            <SelectField label="Your state" value={state} options={STATES} onChange={(v) => { touch(); setState(v); }} />
            {teaches && (
              <>
                <NumberField label="Class periods or blocks this person taught each day" suffix="a day" value={n.periods} onChange={set("periods")} />
                <NumberField label="Minutes in one period" suffix="minutes" value={n.minutes} onChange={set("minutes")} />
              </>
            )}
            {serves && (
              <NumberField
                label="IEP service minutes a week for this seat"
                suffix="minutes"
                value={n.iepMinutes}
                onChange={set("iepMinutes")}
                help="Add up the minutes in the IEPs this person serves. A full-day one-to-one aide is about 1,950 minutes (6.5 hours a day)."
                wide
              />
            )}
            <NumberField label="Students this person serves" suffix="students" value={n.students} onChange={set("students")} />
            {cover === "sub" && (
              <NumberField
                label="Your substitute daily pay (optional)"
                prefix="$"
                suffix="a day"
                value={n.subDaily}
                onChange={set("subDaily")}
                help={
                  <>
                    Left empty, the tool uses the published range of ${SUB_PAY.low} to ${SUB_PAY.high} a day.{" "}
                    <a href={SUB_PAY.url} target="_blank" rel="noopener noreferrer" className="text-teal-700 underline underline-offset-2">
                      Source: {SUB_PAY.name}
                    </a>
                  </>
                }
              />
            )}
            {cover === "teachers" && teaches && (
              <NumberField label="Coverage pay per period (optional)" prefix="$" suffix="a period" value={n.perPeriod} onChange={set("perPeriod")} help="The class coverage rate in your teachers' contract." />
            )}
            {cover === "admin" && teaches && (
              <NumberField label="Hourly cost of the person covering (optional)" prefix="$" suffix="an hour" value={n.hourly} onChange={set("hourly")} help="Their yearly salary divided by the hours they work in a year." />
            )}
          </div>

          <div className="bg-navy-950 text-white">
            <div className="px-6 py-7 sm:px-9 sm:py-8 lg:sticky lg:top-24" aria-live="polite">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-300">Every week this seat stays open</p>
              {lines.length === 0 ? (
                <p className="mt-4 text-lg leading-relaxed text-white/80">
                  Type the weeks open and the numbers for this seat. The answer appears here as you type.
                </p>
              ) : (
                <ul className="mt-4 space-y-4">
                  {lines.map((l) => (
                    <li key={l.big}>
                      <span className="block font-display text-2xl font-semibold leading-tight sm:text-3xl">{l.big}</span>
                      <span className="mt-1 block text-white/75">{l.small}</span>
                    </li>
                  ))}
                </ul>
              )}
              {r.iepAtRiskTotal !== null && weeks > 0 && (
                <p className="mt-5 rounded-xl bg-white/10 px-4 py-3 text-[0.95rem] leading-relaxed text-white/90">
                  So far: <strong>{fmt(r.iepAtRiskTotal)} minutes ({fmt(r.iepAtRiskTotal / 60, 1)} hours)</strong> of IEP services at risk.
                  Under federal law, services must be given as each IEP says. The IEP team decides whether missed time is made up.
                </p>
              )}
              {r.limit && (
                <p className={`mt-4 rounded-xl px-4 py-3 text-[0.95rem] leading-relaxed ${r.overLimit ? "bg-gold-400 text-navy-950" : "bg-white/10 text-white/90"}`}>
                  {r.overLimit ? `Over the limit: ${fmt(r.subDaysTotal ?? 0)} days. ` : `The limit in ${STATES.find((x) => x.key === state)!.label}: `}
                  {r.limit.rule}{" "}
                  <a href={r.limit.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                    Source
                  </a>
                </p>
              )}
              {r.dollarsWeek && (
                <div className="mt-6 border-t border-white/10 pt-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-300">{r.dollarLabel}</p>
                  <p className="mt-1 font-display text-3xl font-semibold">
                    {r.dollarsWeek.from === "nctq" ? `${usd(r.dollarsWeek.low)} to ${usd(r.dollarsWeek.high)}` : usd(r.dollarsWeek.low)}
                    <span className="text-base font-normal text-white/70"> a week</span>
                  </p>
                  {weeks > 0 && (
                    <p className="mt-1 text-white/75">
                      {r.dollarsWeek.from === "nctq"
                        ? `${usd(r.dollarsWeek.low * weeks)} to ${usd(r.dollarsWeek.high * weeks)} so far`
                        : `${usd(r.dollarsWeek.low * weeks)} so far`}
                    </p>
                  )}
                  <p className="mt-2 text-sm text-white/60">
                    {r.dollarsWeek.from === "nctq"
                      ? `5 days at $${SUB_PAY.low} to $${SUB_PAY.high} a day, the published range. Type your own pay for an exact figure.`
                      : "From the figures you typed."}
                  </p>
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
            </div>
          </div>
        </div>
      </div>

      {asking && !unlocked && (
        <ToolAsk
          tool={TOOL}
          toolId={ID}
          heading="The fuller version: week by week to the end of the year"
          body="See every week until the seat is filled or the year ends, the day your state's substitute limit is reached, and a short note for your superintendent or board. It opens here as soon as you send this."
          summary={summary}
          onUnlocked={(who) => {
            setUnlocked(who);
            setAsking(false);
          }}
        />
      )}

      {unlocked && (
        <section aria-labelledby="full-h" className="rounded-3xl border border-cloud bg-white p-6 sm:p-9 print:border-0 print:p-0">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-700">Fuller version{unlocked.org ? ` for ${unlocked.org}` : ""}</p>
              <h2 id="full-h" className="mt-2 font-display text-2xl font-semibold text-navy-950">
                {roleLabel}, open {fmt(weeks)} {weeks === 1 ? "week" : "weeks"}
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
          <div className="mt-6 max-w-xs print:hidden">
            <NumberField label="Weeks left until it is filled or the year ends" suffix="weeks" value={weeksLeft} onChange={setWeeksLeft} />
          </div>
          {rows.length > 0 && (
            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[34rem] text-left text-[0.95rem]">
                <caption className="sr-only">Totals by week</caption>
                <thead className="border-b border-cloud text-sm text-slate-ink">
                  <tr>
                    <th scope="col" className="py-2 pr-4">Week</th>
                    {r.periodsWeek !== null && <th scope="col" className="py-2 pr-4">Periods</th>}
                    {r.staffHoursWeek !== null && <th scope="col" className="py-2 pr-4">Staff hours</th>}
                    {r.subDaysWeek !== null && <th scope="col" className="py-2 pr-4">Sub days</th>}
                    {r.iepAtRiskWeek !== null && <th scope="col" className="py-2 pr-4">IEP minutes</th>}
                    {r.dollarsWeek && <th scope="col" className="py-2 pr-4">{r.dollarLabel}</th>}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <tr key={row.w} className={`border-b border-cloud/70 ${row.overLimit ? "bg-gold-300/30" : ""}`}>
                      <th scope="row" className="py-2 pr-4 font-semibold">{row.w}</th>
                      {row.periods !== null && <td className="py-2 pr-4 tabular-nums">{fmt(row.periods)}</td>}
                      {row.hours !== null && <td className="py-2 pr-4 tabular-nums">{fmt(row.hours, 2)}</td>}
                      {row.subDays !== null && <td className="py-2 pr-4 tabular-nums">{fmt(row.subDays)}{row.overLimit ? " (over the limit)" : ""}</td>}
                      {row.iep !== null && <td className="py-2 pr-4 tabular-nums">{fmt(row.iep)}</td>}
                      {row.dollars && (
                        <td className="py-2 pr-4 tabular-nums">
                          {row.dollars.low === row.dollars.high ? usd(row.dollars.low) : `${usd(row.dollars.low)} to ${usd(row.dollars.high)}`}
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <h3 className="mt-8 font-display text-xl font-semibold text-navy-950">A note for your superintendent or board</h3>
          <p className="mt-3 max-w-3xl whitespace-pre-line rounded-2xl bg-mist p-5 leading-relaxed text-navy-950">
            {[
              `Our ${roleLabel.toLowerCase()} seat has been open ${fmt(weeks)} weeks. Today it is covered this way: ${coverLabel.toLowerCase()}.`,
              ...lines.map((l) => `Each week: ${l.big}, ${l.small}.`),
              r.iepAtRiskTotal !== null ? `So far ${fmt(r.iepAtRiskTotal)} minutes of IEP services are at risk. Federal law (34 CFR 300.323) requires services as each IEP says.` : "",
              r.limit ? r.limit.rule : "",
              r.dollarsWeek ? `${r.dollarLabel}: ${r.dollarsWeek.from === "nctq" ? `${usd(r.dollarsWeek.low)} to ${usd(r.dollarsWeek.high)}` : usd(r.dollarsWeek.low)} a week.` : "",
              "We are asking for help to fill it.",
            ]
              .filter(Boolean)
              .join("\n")}
          </p>
          <p className="mt-6 text-slate-ink">
            Want help filling it?{" "}
            <Link href="/book-a-call" className="font-semibold text-teal-700 underline">Book a 30-minute staffing call</Link>.
          </p>
        </section>
      )}
    </div>
  );
}
