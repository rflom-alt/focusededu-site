"use client";

import { useEffect, useState } from "react";
import { createPortal, flushSync } from "react-dom";
import { Copy, Printer } from "lucide-react";
import { NumberField, SelectField, fmt, notANumber, toNum } from "@/components/tools/Fields";
import { trackOnce } from "@/lib/watch";
import { EXAMPLE, SERVICES, STATES, caseload, citesOf, serviceOf, type CaseloadInput, type Service, type StateKey } from "@/lib/tools/caseload";

// Everything runs in the browser. The usage events below carry the tool's name only, never a typed value or a choice.
const ID = "therapist-caseload";
type Nums = Record<"individual" | "group" | "groupSize" | "hours" | "otherShare" | "have" | "students", string>;
const KEYS = ["individual", "group", "groupSize", "hours", "otherShare", "have", "students"] as const;
const EXAMPLE_NUMS = Object.fromEntries(KEYS.map((k) => [k, String(EXAMPLE[k] ?? "")])) as Nums;
const EMPTY = Object.fromEntries(KEYS.map((k) => [k, ""])) as Nums;

// A real but tiny amount never reads as zero.
const num = (n: number) => (n > 0 && n < 0.005 ? "less than 0.01" : fmt(n, 2));
const hrs = (n: number) => `${num(n)} ${fmt(n, 2) === "1" ? "hour" : "hours"}`;
const people = (n: number) => `${num(n)} full-time ${fmt(n, 2) === "1" ? "provider" : "providers"}`;

export function CaseloadTool() {
  const [service, setService] = useState<Service>(EXAMPLE.service);
  const [state, setState] = useState<StateKey>(EXAMPLE.state);
  const [n, setN] = useState<Nums>(EXAMPLE_NUMS);
  const [copied, setCopied] = useState<"" | "done" | "failed">("");
  const [printing, setPrinting] = useState(false);

  const input: CaseloadInput = {
    service,
    state,
    ...(Object.fromEntries(KEYS.map((k) => [k, toNum(n[k])])) as Record<keyof Nums, number | null>),
  };
  // A box holding "1.2.3" is not empty and not a number: say which, and give no answer from the other boxes.
  const out: ReturnType<typeof caseload> = KEYS.some((k) => notANumber(n[k]))
    ? { ok: false, message: "One box holds something that is not a number. Fix the box marked in red to see the answer." }
    : caseload(input);
  const r = out.ok ? out.result : null;
  const isExample = KEYS.every((k) => n[k] === EXAMPLE_NUMS[k]);

  const touch = () => {
    trackOnce("tool_start", { tool: ID });
    setCopied("");
  };
  const set = (k: keyof Nums) => (v: string) => {
    touch();
    setN((all) => ({ ...all, [k]: v }));
  };
  const fill = (to: Nums) => {
    touch();
    setN(to);
  };
  const answered = !!r && !isExample;
  useEffect(() => {
    if (answered) trackOnce("tool_result", { tool: ID });
  }, [answered]);

  const who = serviceOf(service);
  const gapLine = !r
    ? ""
    : r.gap === null || r.uncovered === null || r.spare === null
      ? "Type the providers you have now to see the gap."
      : r.uncovered >= 0.005
        ? `You have ${fmt(input.have ?? 0, 2)}. You are ${fmt(r.gap, 2) === "0" ? "just" : fmt(r.gap, 2)} short.`
        : r.spare >= 0.005
          ? `You have ${fmt(input.have ?? 0, 2)}. That covers it, with ${hrs(r.spare)} a week to spare.`
          : `You have ${fmt(input.have ?? 0, 2)}. That covers it exactly.`;

  const limitLine = !r?.rule ? "" : r.limit !== null ? r.rule.rule : r.groupLimit !== null && service === "speech" ? r.rule.rule : r.rule.none;
  const minLine =
    r?.minByLimit && r.limit !== null
      ? `At ${r.limit} students each, your ${fmt(input.students ?? 0)} students need at least ${r.minByLimit} ${r.minByLimit === 1 ? who.one : who.many}. This assumes each one works full time. A part-time provider may have a lower limit.`
      : "";
  const groupLine = r?.overGroup ? `Your groups of ${fmt(input.groupSize ?? 0, 1)} are over the limit of ${r.groupLimit}.` : "";

  const steps = r
    ? [
        `Service time: ${hrs(r.serviceHours)} a week. Individual ${fmt(input.individual ?? 0, 2)} minutes, plus group ${fmt(input.group ?? 0, 2)} minutes${input.group ? ` ÷ ${fmt(input.groupSize ?? 0, 2)} students` : ""}, ÷ 60.`,
        `Time one provider has for services: ${hrs(r.directHours)} a week. ${fmt(input.hours ?? 0, 2)} hours, less ${fmt(input.otherShare ?? 0, 2)}% for other work.`,
        `Providers needed: ${num(r.serviceHours)} ÷ ${num(r.directHours)} = ${num(r.needed)}.`,
      ]
    : [];

  const summary = r
    ? [
        isExample ? "Example numbers, not your own" : "",
        `Service: ${who.label}`,
        `Needed: ${people(r.needed)}`,
        gapLine,
        r.uncovered !== null ? `Hours not covered each week: ${num(r.uncovered)}` : "",
        ...steps,
        r.rule ? `${limitLine.startsWith(r.rule.name) ? "" : `${r.rule.name}: `}${limitLine} (${citesOf(r.rule).map((c) => `${c.source}, ${c.url}`).join("; ")})` : "",
        minLine,
        groupLine,
      ].filter(Boolean)
    : [];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(["How many therapists does your caseload need?", ...summary].join("\n"));
      setCopied("done");
    } catch {
      setCopied("failed");
    }
  };
  // Prints the one-page summary alone. The page itself still prints in full from the browser's own menu.
  const print = () => {
    window.addEventListener("afterprint", () => setPrinting(false), { once: true });
    flushSync(() => setPrinting(true));
    window.print();
  };

  const action = "inline-flex h-11 items-center gap-2 rounded-full border border-white/30 px-5 text-sm font-semibold text-white transition hover:border-teal-300";

  return (
    <>
      <div id="tool" className="scroll-mt-28 overflow-clip rounded-3xl border border-cloud bg-white shadow-[0_40px_80px_-50px_rgba(6,10,31,0.35)]">
        <div className="grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <div>
            <div data-tool-inputs className="grid content-start gap-x-6 gap-y-5 px-6 py-7 sm:grid-cols-2 sm:px-9 sm:py-8">
              <div className="sm:col-span-2">
                <h2 className="font-display text-2xl font-semibold text-navy-950">Your caseload</h2>
                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                  {isExample && <span className="rounded-full bg-gold-300/40 px-3 py-1 font-semibold text-navy-950">Example numbers. Type over them with yours.</span>}
                  {isExample ? (
                    <button type="button" onClick={() => fill(EMPTY)} className="font-semibold text-teal-700 underline underline-offset-2">
                      Clear the example
                    </button>
                  ) : (
                    <button type="button" onClick={() => fill(EXAMPLE_NUMS)} className="font-semibold text-teal-700 underline underline-offset-2">
                      Put the example back
                    </button>
                  )}
                </div>
                <p className="mt-3 text-[0.95rem] leading-snug text-slate-ink">One service at a time. Run the tool again for each other service.</p>
              </div>
              <SelectField label="Service" value={service} options={SERVICES} onChange={(v) => { touch(); setService(v); }} />
              <SelectField label="Your state" value={state} options={STATES} onChange={(v) => { touch(); setState(v); }} />
              <NumberField label="Individual minutes a week, all students" suffix="minutes" value={n.individual} onChange={set("individual")} help="For the service you chose only. Add up its one-to-one minutes across the IEPs." />
              <NumberField label="Group minutes a week, all students" suffix="minutes" value={n.group} onChange={set("group")} help="Same service. Add up each student's group minutes. Three students at 30 minutes is 90." />
              <NumberField label="Students in a usual group" suffix="students" value={n.groupSize} onChange={set("groupSize")} />
              <NumberField label="Students on this caseload (optional)" suffix="students" value={n.students} onChange={set("students")} help="Used only to check a state limit." />
              <NumberField label="Hours in one provider's week" suffix="hours" value={n.hours} onChange={set("hours")} />
              <NumberField label="Share of the week for other work" suffix="%" value={n.otherShare} onChange={set("otherShare")} help="Evaluations, paperwork, meetings and travel between buildings." />
              <NumberField label="Full-time providers you have now" suffix="providers" value={n.have} onChange={set("have")} help="Count a half-time person as 0.5." wide />
            </div>
            {/* On a phone the full answer sits below the fields, so the headline stays in view while they type. */}
            <p aria-hidden="true" className="sticky bottom-0 border-t border-white/10 bg-navy-950 px-6 py-3 font-semibold text-white lg:hidden">
              {r ? `Needed: ${people(r.needed)}${r.uncovered ? ` · ${hrs(r.uncovered)} not covered` : ""}` : "Fill in the numbers to see the answer"}
            </p>
          </div>

          <div className="bg-navy-950 text-white">
            <div className="px-6 py-7 sm:px-9 sm:py-8 lg:sticky lg:top-24">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-300">{isExample ? "Example answer" : "Your answer"}</p>
              <div role="status">
                {!out.ok ? (
                  <p className="mt-4 text-lg leading-relaxed text-white/80">{out.message}</p>
                ) : (
                  <>
                    <p className="mt-4 font-display text-3xl font-semibold leading-tight first-letter:uppercase sm:text-4xl">{people(out.result.needed)}</p>
                    <p className="mt-2 text-lg text-white/80">{gapLine}</p>
                    {!!out.result.uncovered && out.result.uncovered >= 0.005 && (
                      <p className="mt-4 rounded-xl bg-gold-400 px-4 py-3 font-semibold text-navy-950">{hrs(out.result.uncovered)} of services not covered each week</p>
                    )}
                  </>
                )}
              </div>
              {r && (
                <>
                  <h3 className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-teal-300">How it adds up</h3>
                  <ul className="mt-2 space-y-2 text-[0.95rem] leading-relaxed text-white/85">
                    {steps.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </>
              )}
              {r?.rule && (
                <div className="mt-6 rounded-xl bg-white/10 px-4 py-3 text-[0.95rem] leading-relaxed text-white/90">
                  <p>
                    {!limitLine.startsWith(r.rule.name) && <strong>{r.rule.name}. </strong>}
                    {limitLine}{" "}
                    {citesOf(r.rule).map((c, i) => (
                      <span key={c.url}>
                        {i > 0 && " and "}
                        <a href={c.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                          {c.source}
                        </a>
                      </span>
                    ))}
                  </p>
                  {minLine && <p className="mt-2 font-semibold">{minLine}</p>}
                  {groupLine && <p className="mt-2 font-semibold text-gold-300">{groupLine}</p>}
                </div>
              )}
              {r && !r.rule && (
                <p className="mt-6 rounded-xl bg-white/10 px-4 py-3 text-[0.95rem] leading-relaxed text-white/90">
                  We have not read your state&rsquo;s rule for this page. Ask your state education department if it sets a caseload limit.
                </p>
              )}
              {r && (
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button type="button" onClick={copy} className={action}>
                    <Copy className="size-4" strokeWidth={2} /> Copy
                  </button>
                  <button type="button" onClick={print} className={action}>
                    <Printer className="size-4" strokeWidth={2} /> Print
                  </button>
                  <span role="status" className="text-sm text-white/80">
                    {copied === "done" ? "Copied" : copied === "failed" ? "Your browser blocked copying. Use Print." : ""}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {printing &&
        createPortal(
          <div data-print-sheet className="hidden">
            <style>{`@media print{body>*:not([data-print-sheet]){display:none!important}body>[data-print-sheet]{display:block!important;color:#000}}`}</style>
            <h1 className="text-2xl font-semibold">How many therapists does your caseload need?</h1>
            <ul className="mt-4 space-y-2">
              {summary.map((l) => (
                <li key={l} className="break-words">{l}</li>
              ))}
            </ul>
            <p className="mt-6 text-sm">focusedu-staffing.com/tools/therapist-caseload-calculator</p>
          </div>,
          document.body,
        )}
    </>
  );
}
