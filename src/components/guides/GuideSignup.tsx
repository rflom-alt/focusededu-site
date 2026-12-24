"use client";

import { useId, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import Link from "@/components/AppLink";
import { edu } from "@/lib/content";
import { Honeypot, Turnstile } from "@/components/forms/FormParts";
import { countResult } from "@/components/seo/PageCount";
import { gtag } from "@/lib/gtag";
import { STATES, submitReferral } from "@/lib/referral";

const field =
  "w-full rounded-xl border border-cloud bg-white px-4 py-3 text-base text-navy-950 placeholder:text-slate-ink/60 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-500/30";
const labelCls = "mb-1.5 block text-sm font-medium text-navy-950";
const digits = (p: string) => p.replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "");

/** One box for either: an "@" makes it an email, otherwise it must be a ten-digit US number. */
export function readContact(raw: string): { email: string; phone: string } | null {
  const v = raw.trim();
  if (v.includes("@")) return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? { email: v, phone: "" } : null;
  return digits(v).length === 10 ? { email: "", phone: v } : null;
}

/**
 * The two-field sign-up inside a state guide: a name, and a phone number or email. It goes through the
 * CRM's candidate door (lib/referral.ts) with the guide's page name, so a recruiter gets a call task that
 * says which guide the person was reading. Shown only where we have school jobs open in that state.
 * The security check loads once the reader starts typing, so reading a guide never loads it.
 */
export function GuideSignup({ state, guide }: { state: string; guide: string }) {
  const id = useId();
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [hp, setHp] = useState("");
  const [started, setStarted] = useState(false);
  const [token, setToken] = useState("");
  const [checkFailed, setCheckFailed] = useState(false);
  const [resetKey, setResetKey] = useState(0);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    setError("");
    if (!name.trim()) return setError("Add your name.");
    const reach = readContact(contact);
    if (!reach) return setError("Use a 10-digit US phone number or an email address.");
    if (!token) {
      return setError(
        checkFailed
          ? "Our security check could not load on this network."
          : "Please wait a moment for the security check to finish, then send again.",
      );
    }
    setStatus("sending");
    try {
      await submitReferral({
        code: "",
        mode: "self",
        friend_name: name.trim(),
        friend_email: reach.email,
        friend_phone: reach.phone,
        role: "Substitute teacher",
        state: STATES.find(([, label]) => label === state)?.[0] ?? state,
        note: "",
        referrer_name: "",
        website: hp,
        "cf-turnstile-response": token,
        guide,
      });
      setStatus("sent");
      countResult("guide_signup");
      gtag("event", "guide_signup", { page_path: window.location.pathname });
    } catch (err) {
      setError((err as Error).message);
      setStatus("idle");
      setResetKey((k) => k + 1);
    }
  };

  if (status === "sent") {
    return (
      <div role="status" className="mt-7 flex items-start gap-3 rounded-xl border border-teal-500/30 bg-white p-5">
        <CheckCircle2 className="mt-0.5 size-6 shrink-0 text-teal-600" strokeWidth={1.8} aria-hidden />
        <div>
          <p className="text-lg font-semibold text-navy-950">
            Thanks, {name.trim().split(" ")[0]}. We have your details.
          </p>
          <p className="mt-1 leading-relaxed text-slate-ink">
            A recruiter will call or email you in the next business day or two about school jobs in {state}. You can{" "}
            <Link href="/jobs" className="font-medium text-teal-700 underline underline-offset-2">
              look through the open jobs
            </Link>{" "}
            now.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      onFocus={() => setStarted(true)}
      onChange={() => setStarted(true)}
      noValidate
      className="relative mt-7 rounded-xl border border-cloud bg-white p-5"
    >
      <Honeypot value={hp} onChange={setHp} />
      <h3 className="text-lg font-semibold text-navy-950">Get placed in a school near you</h3>
      <p className="mt-1 text-slate-ink">
        Leave your name and one way to reach you. A recruiter will call or email you about school jobs in {state}.
      </p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className={labelCls}>
            Your name
          </label>
          <input
            id={`${id}-name`}
            required
            maxLength={180}
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={field}
          />
        </div>
        <div>
          <label htmlFor={`${id}-contact`} className={labelCls}>
            Mobile number or email
          </label>
          <input
            id={`${id}-contact`}
            required
            maxLength={250}
            autoComplete="tel"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            className={field}
          />
        </div>
      </div>
      {started && (
        <div className="mt-4">
          <Turnstile onToken={setToken} onFail={setCheckFailed} resetKey={resetKey} />
        </div>
      )}
      {(error || checkFailed) && (
        <p role="alert" className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm leading-relaxed text-red-800">
          {error || "Our security check could not load on this network."} You can also call us at{" "}
          <a href={edu.contact.phoneHref} className="font-semibold underline">
            {edu.contact.phone}
          </a>
          .
        </p>
      )}
      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-4 inline-flex h-12 items-center justify-center rounded-full bg-teal-500 px-7 font-semibold text-navy-950 transition hover:bg-teal-400 disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Send my details"}
      </button>
    </form>
  );
}
