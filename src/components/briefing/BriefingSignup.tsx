"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { FormError, Honeypot, Turnstile } from "@/components/forms/FormParts";
import { isUnreachable, mailHref, newSubmissionId, submitSiteForm } from "@/lib/siteForm";
import { markActed, track } from "@/lib/watch";

/**
 * Sign-up for The Tuesday Brief. It goes through the site's one form door (lib/siteForm.ts, the CRM's
 * fsg-site-form endpoint) as a "contact" lead. The detail line is always "The Tuesday Brief: signed up", so the
 * CRM note's subject reads "<name> ... · The Tuesday Brief: signed up" and every sign-up can be counted with
 * one search (activity.subject ilike '%Tuesday Brief%'). `place` says which page the form sat on; any utm_ tags
 * on the address ride along in the lead's data (siteForm.ts), which is how a visit from a shared link is traced.
 */
export const BRIEF_DETAIL = "The Tuesday Brief: signed up";

export function BriefingSignup({ place, dark = false }: { place: string; dark?: boolean }) {
  const [form, setForm] = useState({ name: "", email: "", org: "", title: "" });
  const [hp, setHp] = useState("");
  const [token, setToken] = useState("");
  const [resetKey, setResetKey] = useState(0);
  const [id, setId] = useState(newSubmissionId);
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");
  const [mailto, setMailto] = useState("");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (state === "sending") return;
    setError("");
    setMailto("");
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
        detail: BRIEF_DETAIL,
        message: [
          "Signed up for The Tuesday Brief (three items every Tuesday for school HR leaders and principals).",
          form.title ? "Their title: " + form.title : "",
          "Signed up on: " + place,
        ]
          .filter(Boolean)
          .join("\n"),
        website: hp,
        "cf-turnstile-response": token,
      });
      track("brief_signup", { place });
      setState("done");
    } catch (err) {
      if (isUnreachable(err)) {
        setMailto(
          mailHref(
            "hello@focused-staffing.com",
            "Sign me up for The Tuesday Brief",
            `Please add me to The Tuesday Brief.\n\nName: ${form.name}\nWork email: ${form.email}\nSchool or district: ${form.org}\nTitle: ${form.title}`,
          ),
        );
      }
      setError((err as Error).message);
      setState("idle");
      setId(newSubmissionId());
      setResetKey((k) => k + 1);
    }
  };

  const field =
    "w-full rounded-xl border border-cloud bg-white px-4 py-3 font-normal text-navy-950 placeholder:text-slate-ink/70 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-500/30";
  const label = `grid gap-1 text-sm font-semibold ${dark ? "text-white" : "text-navy-950"}`;
  const fid = (k: string) => `brief-${place}-${k}`;

  if (state === "done") {
    return (
      <div role="status" className={`rounded-2xl p-6 sm:p-8 ${dark ? "bg-white/10 text-white" : "border border-cloud bg-white text-navy-950"}`}>
        <p className="flex items-center gap-3 font-display text-2xl font-semibold">
          <Check className="size-6 text-teal-500" strokeWidth={2.5} aria-hidden /> You are on the list.
        </p>
        <p className={`mt-3 leading-relaxed ${dark ? "text-white/80" : "text-slate-ink"}`}>
          The next issue comes to {form.email || "your work email"} on Tuesday. Every past issue is in the archive on this page.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      onFocus={() => markActed()}
      aria-label="Sign up for The Tuesday Brief"
      className={`relative rounded-2xl p-6 sm:p-8 ${dark ? "bg-white/10" : "border border-cloud bg-white shadow-[0_30px_60px_-40px_rgba(6,10,31,0.3)]"}`}
    >
      <Honeypot value={hp} onChange={setHp} />
      <div className="grid gap-4 sm:grid-cols-2">
        <label className={label} htmlFor={fid("name")}>
          Full name
          <input id={fid("name")} required autoComplete="name" maxLength={180} value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })} className={field} />
        </label>
        <label className={label} htmlFor={fid("email")}>
          Work email
          <input id={fid("email")} required type="email" autoComplete="email" maxLength={250} value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })} className={field} />
        </label>
        <label className={label} htmlFor={fid("org")}>
          School or district
          <input id={fid("org")} required autoComplete="organization" maxLength={250} value={form.org}
            onChange={(e) => setForm({ ...form, org: e.target.value })} className={field} />
        </label>
        <label className={label} htmlFor={fid("title")}>
          Your title (optional)
          <input id={fid("title")} autoComplete="organization-title" maxLength={120} value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })} className={field} />
        </label>
      </div>
      <div className="mt-4">
        <Turnstile onToken={setToken} onFail={() => {}} resetKey={resetKey} />
      </div>
      {error && (
        <div className="mt-4">
          <FormError message={error} />
          {mailto && (
            <a href={mailto} className={`mt-2 inline-block font-semibold underline ${dark ? "text-teal-300" : "text-teal-700"}`}>
              Send the sign-up by email instead
            </a>
          )}
        </div>
      )}
      <button
        type="submit"
        disabled={state === "sending"}
        className="mt-5 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-teal-500 px-7 font-semibold text-navy-950 transition hover:bg-teal-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300 disabled:opacity-60"
      >
        {state === "sending" ? "Signing you up…" : "Send me the Tuesday Brief"}
        <ArrowRight className="size-5" strokeWidth={2} aria-hidden />
      </button>
      <p className={`mt-3 text-sm ${dark ? "text-white/75" : "text-slate-ink"}`}>
        One email each Tuesday. Your name goes to our team, and every issue has an unsubscribe link that stops it at once.
      </p>
    </form>
  );
}
