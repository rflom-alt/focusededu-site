"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { FormError, Honeypot, Turnstile } from "@/components/forms/FormParts";
import { newSubmissionId, submitSiteForm } from "@/lib/siteForm";
import { markActed, track } from "@/lib/watch";

/**
 * The fuller version of a free tool, for a work email. The request goes through the site's one form door
 * (lib/siteForm.ts, the CRM's fsg-site-form endpoint) as a "contact" lead whose detail carries the tool's
 * name, so the team sees which tool it came from; the visitor's numbers go in the message. The fuller
 * version opens on the page straight away.
 */
export function ToolAsk({
  tool,
  toolId,
  heading,
  body,
  summary,
  onUnlocked,
}: {
  tool: string;
  toolId: string;
  heading: string;
  body: string;
  summary: string;
  onUnlocked: (who: { name: string; org: string }) => void;
}) {
  const [form, setForm] = useState({ name: "", email: "", org: "", title: "" });
  const [hp, setHp] = useState("");
  const [token, setToken] = useState("");
  const [resetKey, setResetKey] = useState(0);
  const [id, setId] = useState(newSubmissionId);
  const [state, setState] = useState<"idle" | "sending">("idle");
  const [error, setError] = useState("");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (state === "sending") return;
    setError("");
    if (!token) {
      setError("Please wait a moment for the security check to finish, then try again.");
      return;
    }
    setState("sending");
    try {
      await submitSiteForm(id, {
        form: "contact",
        name: form.name,
        email: form.email,
        organization: form.org,
        role: form.title,
        detail: `${tool}: asked for the fuller version`,
        message: [`Used the free tool "${tool}" and asked for the fuller version.`, form.title ? "Their title: " + form.title : "", "", summary]
          .filter((l, i) => l || i === 2)
          .join("\n"),
        website: hp,
        "cf-turnstile-response": token,
      });
      track("tool_full_sent", { tool: toolId });
      onUnlocked({ name: form.name, org: form.org });
    } catch (err) {
      setError((err as Error).message);
      setState("idle");
      setId(newSubmissionId());
      setResetKey((k) => k + 1);
    }
  };

  const field =
    "w-full rounded-xl border border-cloud bg-white px-4 py-3 text-navy-950 placeholder:text-slate-ink/70 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-500/30";

  return (
    <form
      onSubmit={onSubmit}
      onFocus={() => markActed()}
      className="relative rounded-2xl border border-cloud bg-white p-6 shadow-[0_30px_60px_-40px_rgba(6,10,31,0.3)] sm:p-8"
    >
      <Honeypot value={hp} onChange={setHp} />
      <h2 className="font-display text-2xl font-semibold text-navy-950">{heading}</h2>
      <p className="mt-2 max-w-2xl leading-relaxed text-slate-ink">{body}</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1 text-sm font-semibold text-navy-950">
          Full name
          <input required autoComplete="name" maxLength={180} value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })} className={field + " font-normal"} />
        </label>
        <label className="grid gap-1 text-sm font-semibold text-navy-950">
          Work email
          <input required type="email" autoComplete="email" maxLength={250} value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })} className={field + " font-normal"} />
        </label>
        <label className="grid gap-1 text-sm font-semibold text-navy-950">
          School or district
          <input required autoComplete="organization" maxLength={250} value={form.org}
            onChange={(e) => setForm({ ...form, org: e.target.value })} className={field + " font-normal"} />
        </label>
        <label className="grid gap-1 text-sm font-semibold text-navy-950">
          Your title (optional)
          <input autoComplete="organization-title" maxLength={120} value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })} className={field + " font-normal"} />
        </label>
      </div>
      <div className="mt-4">
        <Turnstile onToken={setToken} onFail={() => {}} resetKey={resetKey} />
      </div>
      {error && (
        <div className="mt-4">
          <FormError message={error} />
        </div>
      )}
      <button
        type="submit"
        disabled={state === "sending"}
        className="mt-5 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-teal-500 px-7 font-semibold text-navy-950 transition hover:bg-teal-400 disabled:opacity-60"
      >
        {state === "sending" ? "Sending…" : "Open the fuller version"}
        <ArrowRight className="size-5" strokeWidth={2} />
      </button>
      <p className="mt-3 text-sm text-slate-ink">
        Our team gets your name and these numbers, and one person follows up once. No mailing list.
      </p>
    </form>
  );
}
