"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal, flushSync } from "react-dom";
import { ArrowDown, Copy, Printer } from "lucide-react";
import { track, trackOnce } from "@/lib/watch";
import {
  ABSENCE_TYPES, EMPTY_FORM, EXAMPLE_FORM, LENGTHS, POSITIONS, clock, dateLine, emailText, isBlank, missing, positionOf, problems, schoolDays, schoolDaysLine, smsText,
  type Field, type FormKind, type FormValues,
} from "@/lib/tools/request-form";

// Everything stays in the browser: no request, no storage. The usage events carry the tool's name and which form
// was used, never a typed value.
const ID = "substitute-request-form";
const KINDS: { key: FormKind; label: string; who: string }[] = [
  { key: "request", label: "Substitute request", who: "From the office to your substitutes or your agency. It never shows the type of absence." },
  { key: "absence", label: "Teacher absence", who: "From the teacher to the office. Switch to Substitute request and the details carry over, except your note under “Anything else they need to know”." },
];

const CONTROL = "mt-1.5 max-lg:scroll-mb-24 h-11 w-full min-w-0 rounded-xl border border-cloud bg-white px-3 text-base text-navy-950 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-500/30";

export function RequestFormTool() {
  const [kind, setKind] = useState<FormKind>("request");
  const [v, setV] = useState<FormValues>(EMPTY_FORM);
  const [as, setAs] = useState<"email" | "text">("email");
  const [copied, setCopied] = useState<"" | "done" | "failed">("");
  const [printing, setPrinting] = useState(false);
  // The note belongs to one form. The other form's note waits here, so a teacher's note never lands in a request.
  const [otherNote, setOtherNote] = useState("");
  const panel = useRef<HTMLDivElement>(null);
  const messageBox = useRef<HTMLParagraphElement>(null);
  const [messageInView, setMessageInView] = useState(false);
  useEffect(() => {
    const watch = new IntersectionObserver(([e]) => setMessageInView(e.isIntersecting), { rootMargin: "-72px 0px 0px" });
    if (messageBox.current) watch.observe(messageBox.current);
    return () => watch.disconnect();
  }, []);

  const blank = isBlank(v);
  const shown = blank ? EXAMPLE_FORM : v;
  const mail = emailText(kind, shown);
  const message = as === "email" ? `Subject: ${mail.subject}\n\n${mail.body}` : smsText(kind, shown);
  const wrong = problems(v);
  const left = blank ? [] : missing(kind, v);
  const days = blank ? 0 : schoolDays(v);

  const set = (k: Field) => (value: string) => {
    trackOnce("tool_start", { tool: ID });
    setCopied("");
    setV((all) => ({ ...all, [k]: value, ...(k === "position" ? { otherPosition: "" } : {}) }));
  };
  const change = (to: FormKind) => {
    setKind(to);
    setCopied("");
    setOtherNote(v.notes);
    setV({ ...v, notes: otherNote });
  };
  const clear = () => {
    setV(EMPTY_FORM);
    setOtherNote("");
    setCopied("");
  };
  const showMessage = () => {
    panel.current?.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    panel.current?.focus({ preventScroll: true });
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied("done");
      track("tool_copy", { tool: ID, form: kind, as });
    } catch {
      setCopied("failed");
    }
  };
  // Prints the form alone, on one page. Boxes left empty print empty, to finish by hand.
  const print = () => {
    track("tool_print", { tool: ID, form: kind });
    window.addEventListener("afterprint", () => setPrinting(false), { once: true });
    flushSync(() => setPrinting(true));
    window.print();
  };

  const text = (k: Field, label: string, span: string, extra: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <label className={`block min-w-0 text-[0.9rem] font-semibold text-navy-950 ${span}`}>
      {label}
      <input value={v[k]} onChange={(e) => set(k)(e.target.value)} maxLength={120} autoComplete="off" className={`${CONTROL} font-normal ${extra.type === "date" || extra.type === "time" ? "max-sm:px-2" : ""}`} {...extra} />
    </label>
  );
  const pick = (k: Field, label: string, span: string, options: string[], empty?: string) => (
    <label className={`block min-w-0 text-[0.9rem] font-semibold text-navy-950 ${span}`}>
      {label}
      <select value={v[k]} onChange={(e) => set(k)(e.target.value)} className={`${CONTROL} font-normal`}>
        {empty && <option value="">{empty}</option>}
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </label>
  );
  const area = (k: Field, label: string, help?: string) => (
    <label className="col-span-6 block text-[0.9rem] font-semibold text-navy-950">
      {label}
      <textarea value={v[k]} onChange={(e) => set(k)(e.target.value)} rows={2} maxLength={400} className={`${CONTROL} h-auto resize-y py-2 font-normal`} />
      {help && <span className="mt-1 block text-sm font-normal text-slate-ink">{help}</span>}
    </label>
  );
  const day = { type: "date", min: "2020-01-01", max: "2099-12-31" };
  const half = "col-span-3";
  const third = "col-span-3 sm:col-span-2";
  const request = kind === "request";
  const other = v.position === "Other";
  const notices = wrong.map((w) => (
    <p key={w} className="rounded-xl bg-gold-300 px-4 py-2.5 text-sm font-semibold text-navy-950">Check this: {w}</p>
  ));
  const quiet = "inline-flex h-11 items-center gap-2 rounded-full border border-white/30 px-5 text-sm font-semibold text-white transition hover:border-teal-300";

  return (
    <div id="tool" className="scroll-mt-28 overflow-clip rounded-3xl border border-cloud bg-white shadow-[0_40px_80px_-50px_rgba(6,10,31,0.35)]">
      <div className="grid lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.9fr)]">
        <div data-tool-inputs className="px-5 pt-6 sm:px-8 sm:pt-7 lg:pb-7">
          <fieldset>
            <legend className="sr-only">Which form?</legend>
            <div className="inline-flex max-w-full rounded-full bg-mist p-1">
              {KINDS.map((k) => (
                <label key={k.key} className={`cursor-pointer whitespace-nowrap rounded-full px-2.5 py-2 text-[0.8rem] font-semibold transition sm:text-sm has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-teal-600 sm:px-5 ${kind === k.key ? "bg-navy-950 text-white" : "text-navy-950 hover:bg-cloud"}`}>
                  <input type="radio" name="form-kind" className="sr-only" checked={kind === k.key} onChange={() => change(k.key)} />
                  {k.label}
                </label>
              ))}
            </div>
            <p className="mt-2 text-[0.95rem] text-slate-ink">
              {KINDS.find((k) => k.key === kind)!.who}
            </p>
          </fieldset>

          <div className="mt-5 grid grid-cols-6 gap-x-4 gap-y-4">
            {!request && text("out", "Your name", half)}
            {!request && pick("type", "Type of absence", half, ABSENCE_TYPES, "Choose one")}
            {text("first", request ? "First day needed" : "First day out", third, day)}
            {text("last", "Last day", third, day)}
            {pick("length", "Length of day", "col-span-6 sm:col-span-2", LENGTHS, "Choose one")}
            {text("school", "School or building", "col-span-6 sm:col-span-2")}
            {text("start", "Start time", third, { type: "time" })}
            {text("end", "End time", third, { type: "time" })}
            {pick("position", request ? "Position needed" : "Your position", "col-span-6 sm:col-span-2", POSITIONS)}
            {other && text("otherPosition", "Which position?", "col-span-6 sm:col-span-4", { placeholder: "School nurse" })}
            {/* On a phone the message panel is far below, so the notices also show here. */}
            {wrong.length > 0 && <div className="col-span-6 -mt-1 space-y-2 lg:hidden">{notices}</div>}
            {text("grade", "Grade and subject", `col-span-4 ${other ? "" : "sm:col-span-3"}`)}
            {text("room", "Room", `col-span-2 ${other ? "" : "sm:col-span-1"}`)}
            {request && text("out", "Who is out", "col-span-6 sm:col-span-3")}
            {request && text("report", "Report to (person and place)", "col-span-6 sm:col-span-3")}
            {!request && pick("needSub", "Is a substitute needed?", "col-span-6 sm:col-span-3", ["Yes", "No"])}
            {text("plans", "Where the lesson plans are", `col-span-6 ${request ? "" : "sm:col-span-3"}`)}
            {area("duties", request ? "Duties that day (bus, lunch, recess)" : "Classes and duties to cover, with times")}
            {area("notes", "Anything else they need to know", "Leave out student names and health details.")}
            {request && text("by", "Requested by", half)}
            {request && text("answerBy", "Please answer by", half, { placeholder: "Today, 3 PM" })}
            {request && text("phone", "Phone", half, { type: "tel" })}
            {request && text("email", "Email", half, { type: "email" })}
          </div>
          {!blank && (
            <button type="button" onClick={clear} className="mt-5 text-sm font-semibold text-teal-700 underline underline-offset-2">
              Clear the form
            </button>
          )}
          {/* Phones and tablets: the message is below the form. This bar keeps its own space at the end of the form, so
              it never sits over the message, the page below or the last field. */}
          <div data-see-message className={`sticky bottom-0 z-10 -mx-5 mt-4 border-t border-cloud bg-white px-5 py-3 sm:-mx-8 sm:px-8 lg:hidden ${blank || messageInView ? "invisible" : ""}`}>
            <button type="button" onClick={showMessage} className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-teal-500 px-5 text-sm font-semibold text-navy-950">
              See your message <ArrowDown className="size-4" strokeWidth={2} aria-hidden />
            </button>
          </div>
        </div>

        {/* On a wide screen the message is a card that stays beside the fields as the form scrolls. */}
        <div className="text-white lg:py-4 lg:pr-4">
          <div ref={panel} tabIndex={-1} className="bg-navy-950 px-5 py-6 outline-none sm:px-8 sm:py-7 lg:sticky lg:top-24 lg:rounded-2xl lg:px-6 lg:py-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-300">{blank ? "Example message" : "Your message"}</h2>
              <fieldset className="inline-flex rounded-full bg-white/10 p-1">
                <legend className="sr-only">Write it as</legend>
                {(["email", "text"] as const).map((k) => (
                  <label key={k} className={`cursor-pointer rounded-full px-3.5 py-1.5 text-sm font-semibold has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-teal-300 ${as === k ? "bg-white text-navy-950" : "text-white"}`}>
                    <input type="radio" name="form-as" className="sr-only" checked={as === k} onChange={() => { setAs(k); setCopied(""); }} />
                    {k === "email" ? "Email" : "Text"}
                  </label>
                ))}
              </fieldset>
            </div>
            <p ref={messageBox} data-message className="mt-4 whitespace-pre-line break-words rounded-2xl bg-white/[0.07] p-4 text-[0.95rem] leading-relaxed text-white/90">{message}</p>
            <div aria-live="polite">
              {wrong.length > 0 && <div className="mt-3 space-y-2">{notices}</div>}
              {days > 0 && (
                <p className="mt-3 text-sm leading-relaxed text-white/80">
                  Counted Monday to Friday: {days} {days === 1 ? "day" : "days"}. If one is a holiday, say so under &ldquo;Anything else they need to know&rdquo;.
                </p>
              )}
              {left.length > 0 && (
                <p className="mt-3 text-sm leading-relaxed text-white/80">
                  <span className="font-semibold text-white">{request ? "A sub will ask for: " : "Still to add: "}</span>
                  {left.join(", ")}.
                </p>
              )}
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              {!blank && (
                <button type="button" onClick={copy} className="inline-flex h-11 items-center gap-2 rounded-full bg-teal-500 px-5 text-sm font-semibold text-navy-950 transition hover:bg-teal-400">
                  <Copy className="size-4" strokeWidth={2} aria-hidden /> {as === "email" ? "Copy email" : "Copy text"}
                </button>
              )}
              <button type="button" onClick={print} className={quiet}>
                <Printer className="size-4" strokeWidth={2} aria-hidden /> {blank ? "Print a blank form" : "Print the form"}
              </button>
            </div>
            <p role="status" className="mt-3 text-sm text-white/80">
              {copied === "done" ? "Copied. Paste it into your email or messages." : copied === "failed" ? "Your browser blocked the copy. Select the message above and copy it by hand." : blank ? "Type in the form and your own message replaces this one." : ""}
            </p>
          </div>
        </div>
      </div>
      {printing && createPortal(<Sheet kind={kind} v={v} blank={blank} />, document.body)}
    </div>
  );
}

/** The paper form. Close to the Word version, holding what was typed. */
function Sheet({ kind, v, blank }: { kind: FormKind; v: FormValues; blank: boolean }) {
  const request = kind === "request";
  const box = (label: string, value: string, span: number, tall = false) => (
    <div style={{ gridColumn: `span ${span}`, border: "1px solid #9aa5b1", margin: "-1px 0 0 -1px", padding: "4px 7px", minHeight: tall ? 58 : 42 }}>
      <div style={{ fontSize: 10, color: "#444" }}>{label}</div>
      <div style={{ fontSize: 13, whiteSpace: "pre-line", overflowWrap: "anywhere" }}>{value}</div>
    </div>
  );
  const ticks = (label: string, options: string[], chosen: string, span = 12) => (
    <div style={{ gridColumn: `span ${span}`, border: "1px solid #9aa5b1", margin: "-1px 0 0 -1px", padding: "4px 7px 6px", minHeight: 42 }}>
      <div style={{ fontSize: 10, color: "#444" }}>{label}</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 18px", fontSize: 12.5, marginTop: 3 }}>
        {options.map((o) => (
          <span key={o} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
              <rect x="0.5" y="0.5" width="11" height="11" fill="none" stroke="#000" />
              {o === chosen && <path d="M2.5 6.2 5 8.8 9.6 3" fill="none" stroke="#000" strokeWidth="1.8" />}
            </svg>
            {o}
          </span>
        ))}
      </div>
    </div>
  );
  const part = (title: string, children: React.ReactNode) => (
    <section style={{ marginTop: 13 }}>
      <h2 style={{ fontSize: 13, fontWeight: 700, margin: "0 0 5px" }}>{title}</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(12, minmax(0, 1fr))", paddingLeft: 1, paddingTop: 1 }}>{children}</div>
    </section>
  );
  const date = (iso: string) => dateLine({ ...EMPTY_FORM, first: iso });
  const other = positionOf(v) && v.position === "Other" ? `Other: ${positionOf(v)}` : "Other";
  // A choice nobody made prints unticked.
  const chose = (x: string) => (blank ? "" : x);
  return (
    <div data-print-sheet className="hidden">
      <style>{`@media print{@page{size:letter;margin:0.5in}body>*:not([data-print-sheet]){display:none!important}html,body{background:#fff!important}body>[data-print-sheet]{display:block!important;color:#000;font-family:Arial,Helvetica,sans-serif}}`}</style>
      <h1 style={{ fontSize: 23, fontWeight: 700, margin: 0 }}>{request ? "Substitute teacher request form" : "Teacher absence form"}</h1>
      {!request && part("About you", <>
        {box("Name", v.out, 5)}{box("Position", chose(positionOf(v)), 4)}{box("Room", v.room, 3)}
        {box("School or building", v.school, 7)}{box("Grade and subject", v.grade, 5)}
      </>)}
      {part("When", <>
        {request && box("School or building", v.school, 8)}
        {request && box("Date of this request", "", 4)}
        {box(request ? "First day needed" : "First day out", date(v.first), 3)}{box("Last day", [date(v.last || v.first), schoolDaysLine(v)].filter(Boolean).join("\n"), 3)}
        {box("Start time", clock(v.start), 3)}{box("End time", clock(v.end), 3)}
        {ticks("Length of day", LENGTHS, chose(v.length))}
        {!request && ticks("Type of absence", ABSENCE_TYPES, v.type)}
      </>)}
      {request ? part("The assignment", <>
        {ticks("Position needed", [...POSITIONS.slice(0, -1), other], v.position === "Other" ? other : chose(v.position))}
        {box("Who is out", v.out, 6)}{box("Grade and subject", v.grade, 4)}{box("Room", v.room, 2)}
        {box("Duties that day", v.duties, 12, true)}
      </>) : part("Covering your classes", <>
        {ticks("Is a substitute needed?", ["Yes", "No"], chose(v.needSub), 4)}{box("Where the lesson plans are", v.plans, 8)}
        {box("Classes and duties to cover, with times", v.duties, 12, true)}
        {box("Anything else they need to know", v.notes, 12, true)}
      </>)}
      {request && part("When the substitute arrives", <>
        {box("Report to (person and place)", v.report, 6)}{box("Where the lesson plans are", v.plans, 6)}
        {box("Anything else they need to know", v.notes, 12, true)}
      </>)}
      {request ? part("Who is asking", <>
        {box("Requested by", v.by, 5)}{box("Phone", v.phone, 3)}{box("Email", v.email, 4)}
        {box("Please answer by", v.answerBy, 5)}{box("Approved by (signature)", "", 4)}{box("Date", "", 3)}
      </>) : part("Sign and approve", <>
        {box("Your signature", "", 8)}{box("Date", "", 4)}{box("Approved by (signature)", "", 8)}{box("Date", "", 4)}
      </>)}
      {part("Office use", request ? <>
        {ticks("How the day ended", ["Filled by a sub", "Covered by staff", "Not covered", "Cancelled"], "")}
        {box("Name of the substitute, or the staff who covered", "", 7)}{box("Confirmed by", "", 5)}
      </> : <>
        {box("Substitute request sent (date and time)", "", 5)}{box("Name of the substitute", "", 7)}
      </>)}
      <p style={{ marginTop: 14, fontSize: 9, color: "#555" }}>Form from focusedu-staffing.com/tools/substitute-teacher-request-form</p>
    </div>
  );
}
