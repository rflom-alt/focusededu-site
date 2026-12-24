"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Counts how many times the pages under test are opened, so a test can be judged by requests per visit.
 *
 * What is sent: the page's path and whether it was the first page of the visit, to our own CRM
 * (crm.focused-staffing.com, the same server the site's forms post to). That server adds one to a daily
 * count for that page and keeps nothing else: no cookie is set or read, and no visitor id, IP address,
 * browser name or referrer is stored. No third-party script is involved.
 *
 * Only the pages in COUNTED send anything. The CRM holds the same list and refuses any other page
 * (fsg-crm helpers/page-views.ts); a new test page must be added in both places.
 * Nothing is sent from a preview or a local copy, from an automated browser, or when the browser sends
 * Global Privacy Control. A failure is silent: the count is never worth an error on the page.
 *
 * One test is judged per result, not per page opened: the coverage grader, by grades reached. So that
 * page also says "a grade was reached" once per page load (countResult below), under the same rules and
 * to the same door. Only the fact is sent: not the grade, and nothing typed into the tool. A sign-up inside
 * a state substitute guide is counted the same way (guide_signup).
 */
const DOOR =
  process.env.NEXT_PUBLIC_PAGE_VIEW_DOOR || "https://crm.focused-staffing.com/_api/inbound/page-view";
const HOSTS = ["focusedu-staffing.com", "www.focusedu-staffing.com"];
const COUNTED = ["/", "/start", "/tools/vacancy-cost-per-week", "/tools/substitute-coverage-grader"];

// The one place anything is sent from. `body` is a page ({ path, landing }) or a result ({ event }).
function send(body: Record<string, string | boolean>) {
  // A preview or local copy counts nothing, unless a test points it at a stand-in door.
  if (!HOSTS.includes(window.location.hostname) && !process.env.NEXT_PUBLIC_PAGE_VIEW_DOOR) return;
  const nav = navigator as unknown as { webdriver?: boolean; globalPrivacyControl?: boolean };
  if (nav.webdriver === true || nav.globalPrivacyControl === true) return;
  // text/plain keeps this a "simple" request (no preflight); credentials are never sent.
  void fetch(DOOR, {
    method: "POST",
    mode: "cors",
    credentials: "omit",
    keepalive: true,
    headers: { "Content-Type": "text/plain;charset=UTF-8" },
    body: JSON.stringify(body),
  }).catch(() => {});
}

// The results that are counted, and the page each belongs to. The CRM holds the same list.
const RESULTS = {
  grade_reached: /^\/tools\/substitute-coverage-grader$/,
  guide_signup: /^\/how-to-become-a-substitute-teacher-[a-z-]+$/,
} as const;
const counted = new Set<string>();
/** A result was shown on its page: counted once per page load, however often the result changes after. */
export function countResult(name: keyof typeof RESULTS) {
  try {
    if (counted.has(name)) return;
    if (!RESULTS[name].test(window.location.pathname.replace(/\/+$/, ""))) return;
    counted.add(name);
    send({ event: name });
  } catch {
    /* the count is never worth an error */
  }
}

// True until the first page of this visit has been seen, counted or not.
let firstPage = true;

function cameFromThisSite(): boolean {
  try {
    return !!document.referrer && new URL(document.referrer).hostname === window.location.hostname;
  } catch {
    return false;
  }
}

export function PageCount() {
  const pathname = usePathname();

  useEffect(() => {
    try {
      const landing = firstPage && !cameFromThisSite();
      firstPage = false;
      const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
      if (!COUNTED.includes(path)) return;
      send({ path, landing });
    } catch {
      /* the count is never worth an error */
    }
  }, [pathname]);

  return null;
}
