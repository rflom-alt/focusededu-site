"use client";

import { useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { cleanNote, hasActed, markActed, track } from "@/lib/watch";

/**
 * Two ways of watching real behaviour, both through the GA4 tag the site already loads (lib/watch.ts):
 *
 * 1. scroll_depth: 25, 50, 75 and 100 percent of each page, once per page view.
 * 2. "What stopped you today?": a one-question poll shown once per visitor, quietly, in a corner, when
 *    they are leaving a key page without having acted (the pointer leaves through the top of the window
 *    on a computer; a fast scroll back up on a phone). Four plain choices and an optional short note.
 *    No name or email is asked. The answer is sent as the event poll_answer and is not filed in the CRM:
 *    the CRM's form door files every post as a contact, a company and a task, so a poll answer sent there
 *    would become a lead record. See reports/sites/behaviour-watch-runbook.md for the monthly read.
 */

export const POLL_CHOICES = [
  "I'm just looking for now",
  "I want to know the cost first",
  "I couldn't find what I need",
  "I need to check with someone else",
] as const;

// Key pages: the home page, the request and booking pages, and each free tool.
const POLL_PATHS = ["/", "/request-staff", "/book-a-call"];
// The request form has its own fixed button on phones, which the poll would cover.
const isKeyPage = (p: string) =>
  POLL_PATHS.includes(p) || (p.startsWith("/tools/") && p !== "/tools/substitute-teacher-request-form");

const SEEN_KEY = "fsg-poll-v1";
const MIN_MS = 10_000;

function seen(): boolean {
  try {
    return !!localStorage.getItem(SEEN_KEY);
  } catch {
    try {
      return !!sessionStorage.getItem(SEEN_KEY);
    } catch {
      return false;
    }
  }
}
function markSeen() {
  try {
    localStorage.setItem(SEEN_KEY, new Date().toISOString().slice(0, 10));
  } catch {
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      /* storage blocked: the in-memory flag below still stops a second showing */
    }
  }
}

let shownThisLoad = false;

export function WatchBehaviour({ choices = POLL_CHOICES }: { choices?: readonly string[] }) {
  const path = usePathname() || "/";
  const [open, setOpen] = useState(false);

  // Scroll depth and "acted", per page view.
  useEffect(() => {
    const marks = new Set<number>();
    const onScroll = () => {
      const h = document.documentElement.scrollHeight;
      if (h <= 0) return;
      const pct = ((window.scrollY + window.innerHeight) / h) * 100;
      for (const m of [25, 50, 75, 100]) {
        if (!marks.has(m) && pct >= (m === 100 ? 98 : m)) {
          marks.add(m);
          track("scroll_depth", { percent: m });
        }
      }
    };
    const onSubmit = () => markActed();
    const onFocus = (e: FocusEvent) => {
      const t = e.target as HTMLElement | null;
      // A tool's own fields are reading, not acting: only its request form counts.
      if (t?.closest("form") && !t.closest("[data-poll],[data-tool-inputs]")) markActed();
    };
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest("a");
      const href = a?.getAttribute("href") ?? "";
      if (/^(tel:|mailto:)|\/book-a-call|\/request-staff|apply\.focused-staffing\.com/.test(href)) markActed();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("submit", onSubmit, true);
    document.addEventListener("focusin", onFocus, true);
    document.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("submit", onSubmit, true);
      document.removeEventListener("focusin", onFocus, true);
      document.removeEventListener("click", onClick, true);
    };
  }, [path]);

  // The leaving cue, on key pages only.
  useEffect(() => {
    if (!isKeyPage(path)) return;
    const start = Date.now();
    let lastY = window.scrollY;
    let lastT = Date.now();
    let deepest = 0;
    const show = () => {
      if (shownThisLoad || hasActed() || seen() || Date.now() - start < MIN_MS) return;
      shownThisLoad = true;
      markSeen();
      setOpen(true);
      track("poll_shown");
    };
    const onOut = (e: MouseEvent) => {
      if (!e.relatedTarget && e.clientY <= 0) show();
    };
    const onScroll = () => {
      const y = window.scrollY;
      const t = Date.now();
      deepest = Math.max(deepest, y);
      // A quick flick back up after reading a good way down: the usual phone cue for "about to leave".
      if (lastY - y > 250 && t - lastT < 500 && deepest > window.innerHeight && t - start > 20_000) show();
      if (t - lastT > 500) {
        lastY = y;
        lastT = t;
      }
    };
    document.addEventListener("mouseout", onOut);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("mouseout", onOut);
      window.removeEventListener("scroll", onScroll);
    };
  }, [path]);

  if (!open) return null;
  return <Poll choices={choices} onClose={() => setOpen(false)} />;
}

function Poll({ choices, onClose }: { choices: readonly string[]; onClose: () => void }) {
  const id = useId();
  const [choice, setChoice] = useState("");
  const [note, setNote] = useState("");
  const [done, setDone] = useState(false);
  const closed = useRef(false);

  const close = (why: "dismissed" | "sent") => {
    if (closed.current) return;
    closed.current = true;
    if (why === "dismissed") track("poll_dismissed");
    onClose();
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close(done ? "sent" : "dismissed");
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done]);

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    if (!choice) return;
    track("poll_answer", { poll_choice: choice, poll_note: cleanNote(note) });
    setDone(true);
    setTimeout(() => close("sent"), 2500);
  };

  return (
    <div
      data-poll
      role="dialog"
      aria-modal="false"
      aria-labelledby={id + "-q"}
      className="fixed inset-x-4 bottom-4 z-[60] rounded-2xl border border-cloud bg-white p-5 text-navy-950 shadow-[0_30px_60px_-30px_rgba(6,10,31,0.45)] sm:inset-x-auto sm:right-6 sm:bottom-6 sm:w-[23rem]"
    >
      <button
        type="button"
        onClick={() => close("dismissed")}
        aria-label="Close"
        className="absolute right-3 top-3 inline-flex size-9 items-center justify-center rounded-full text-slate-ink transition hover:bg-mist focus-visible:outline-2 focus-visible:outline-teal-600"
      >
        <X className="size-4" strokeWidth={2} />
      </button>
      {done ? (
        <p id={id + "-q"} className="pr-8 font-semibold" role="status">
          Thank you. That helps us fix this page.
        </p>
      ) : (
        <form onSubmit={send}>
          <fieldset>
            <legend id={id + "-q"} className="pr-8 font-display text-lg font-semibold">
              What stopped you today?
            </legend>
            <p className="mt-1 text-sm text-slate-ink">One question. No name or email.</p>
            <div className="mt-3 grid gap-1.5">
              {choices.map((c) => (
                <label key={c} className="flex cursor-pointer items-center gap-3 rounded-lg px-2 py-1.5 text-[0.95rem] hover:bg-mist">
                  <input
                    type="radio"
                    name={id + "-choice"}
                    value={c}
                    checked={choice === c}
                    onChange={() => setChoice(c)}
                    className="size-4 accent-teal-600"
                  />
                  {c}
                </label>
              ))}
            </div>
          </fieldset>
          <label className="mt-3 block text-sm font-semibold">
            Anything to add? (optional)
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              maxLength={200}
              rows={2}
              className="mt-1 block w-full rounded-lg border border-cloud px-3 py-2 text-[0.95rem] font-normal outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/30"
            />
            <span className="mt-1 block text-xs font-normal text-slate-ink">Please leave out names and contact details.</span>
          </label>
          <div className="mt-4 flex gap-2">
            <button
              type="submit"
              disabled={!choice}
              className="inline-flex h-10 items-center rounded-full bg-teal-500 px-5 text-sm font-semibold text-navy-950 transition hover:bg-teal-400 disabled:opacity-50"
            >
              Send
            </button>
            <button
              type="button"
              onClick={() => close("dismissed")}
              className="inline-flex h-10 items-center rounded-full px-4 text-sm font-semibold text-slate-ink hover:bg-mist"
            >
              No thanks
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
