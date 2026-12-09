// Where a lead came from, recorded with the lead itself: what the visitor says
// ("How did you hear about us?") and, invisibly, the first page of their visit
// and the site that sent them there. The visit is kept in sessionStorage (this
// tab, this session), never a cookie.

export const HEARD_FROM_OPTIONS = [
  "Google search",
  "ChatGPT / AI assistant",
  "Bing / DuckDuckGo",
  "LinkedIn",
  "Referral from a colleague",
  "Conference or association",
  "Email from us",
  "Other",
] as const;

const KEY = "fsg-first-visit";
// The first page's campaign tags, in the order the CRM reads them (at most 8 go).
const TAGS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gclid", "fbclid", "li_fat_id"];
type Visit = { page: string; referrer: string; utm: Record<string, string> };

// A query value that looks like an email address or a phone number is never kept.
const personal = (k: string, v: string) =>
  /e-?mail|phone|mobile|^tel$/i.test(k) || /@|%40/.test(v) || (/^[\s+().\d-]+$/.test(v) && v.replace(/\D/g, "").length >= 7);

function cleanQuery(search: string): string {
  const out: string[] = [];
  try {
    new URLSearchParams(search).forEach((v, k) => {
      if (!personal(k, v)) out.push(encodeURIComponent(k) + "=" + encodeURIComponent(v));
    });
  } catch {
    /* no query */
  }
  return out.length ? "?" + out.join("&") : "";
}

function tagsOf(search: string): Record<string, string> {
  const u: Record<string, string> = {};
  try {
    const p = new URLSearchParams(search);
    for (const k of TAGS) {
      const v = p.get(k);
      if (v && Object.keys(u).length < 8 && !personal(k, v)) u[k] = v.slice(0, 200);
    }
    p.forEach((v, k) => {
      if (/^utm_[a-z_]+$/.test(k) && !(k in u) && v && Object.keys(u).length < 8 && !personal(k, v)) u[k] = v.slice(0, 200);
    });
  } catch {
    /* no tags */
  }
  return u;
}

// Only where the visitor came from, not the query string a referrer may carry.
function referrerOf(raw: string): string {
  try {
    const u = new URL(raw);
    return (u.origin + u.pathname).replace(/\s/g, "").slice(0, 200);
  } catch {
    return "";
  }
}

function currentVisit(): Visit {
  return {
    page: (window.location.pathname + cleanQuery(window.location.search)).slice(0, 300),
    referrer: referrerOf(document.referrer),
    utm: tagsOf(window.location.search),
  };
}

/** Called on every page view; only the session's first one is kept. */
export function rememberFirstVisit() {
  try {
    if (!sessionStorage.getItem(KEY)) sessionStorage.setItem(KEY, JSON.stringify(currentVisit()));
  } catch {
    /* storage blocked: firstVisit() falls back to this page */
  }
}

function firstVisit(): Visit {
  try {
    const v = JSON.parse(sessionStorage.getItem(KEY) || "null") as Partial<Visit> | null;
    if (v && typeof v.page === "string")
      return {
        page: v.page,
        referrer: String(v.referrer ?? ""),
        utm: v.utm && typeof v.utm === "object" ? (v.utm as Record<string, string>) : {},
      };
  } catch {
    /* fall through */
  }
  return currentVisit();
}

/**
 * The lead's `page` for the CRM, at most 300 characters (the CRM keeps 300; fsg-crm
 * helpers/inbound-scoreboard.ts reads the visit's source off the " | first:" half):
 *   "<form page> | ref:<its referrer or direct> | first:<first page> | ref:<its referrer or direct>"
 * Query strings give way first, then referrer paths, then the paths themselves; the
 * " | first:" half is never cut off.
 */
export function leadPage(): string {
  const now = currentVisit();
  const first = firstVisit();
  let a = now.page, ra = now.referrer, b = first.page, rb = first.referrer;
  const s = () => `${a} | ref:${ra || "direct"} | first:${b} | ref:${rb || "direct"}`;
  const originOnly = (r: string) => {
    try {
      return new URL(r).origin;
    } catch {
      return r;
    }
  };
  if (s().length > 300) a = a.split("?")[0];
  if (s().length > 300) b = b.split("?")[0];
  if (s().length > 300) {
    ra = ra && originOnly(ra);
    rb = rb && originOnly(rb);
  }
  if (s().length > 300) a = a.slice(0, Math.max(1, a.length - (s().length - 300)));
  if (s().length > 300) b = b.slice(0, Math.max(1, b.length - (s().length - 300)));
  return s().slice(0, 300);
}

/** The campaign tags of the visit's first page (first touch), for the CRM's `utm`. */
export function leadUtm(): Record<string, string> {
  return firstVisit().utm;
}

/**
 * The visit's first touch for a CRM booking page (2026-12-09; fsg-crm keeps it as the booking's
 * source): first=<first page>, fref=<its referrer or direct>, and the first page's utm_* tags.
 * Browser only: call it after mount.
 */
export function bookingParams(): Record<string, string> {
  const v = firstVisit();
  const out: Record<string, string> = { first: v.page.slice(0, 300), fref: v.referrer || "direct" };
  for (const [k, val] of Object.entries(v.utm)) if (/^utm_[a-z_]+$/.test(k) && val) out[k] = String(val).slice(0, 200);
  return out;
}

/** A booking page address with bookingParams() added; its own params (embed, name, email…) stay. */
export function withBookingParams(url: string): string {
  try {
    const u = new URL(url);
    if (u.searchParams.has("first")) return url;
    for (const [k, v] of Object.entries(bookingParams())) u.searchParams.set(k, v);
    return u.toString();
  } catch {
    return url;
  }
}

/** The listed option chosen, or "" — the value GA4 gets (never the free text). */
export function heardFromChoice(f: FormData): string {
  const v = String(f.get("heard_from") ?? "");
  return (HEARD_FROM_OPTIONS as readonly string[]).includes(v) ? v : "";
}

/** The answer as the team reads it: the option, plus their words for "Other". */
export function heardFromAnswer(f: FormData): string {
  const v = heardFromChoice(f);
  const other = String(f.get("heard_from_other") ?? "").trim().replace(/\s+/g, " ").slice(0, 200);
  return v === "Other" && other ? "Other: " + other : v;
}

/**
 * The lines added to the lead's email / CRM note. `heard` is undefined on a
 * form that does not ask the question.
 */
export function sourceLines(heard?: string): string[] {
  const v = firstVisit();
  return [
    ...(heard === undefined ? [] : ["How they heard about us: " + (heard || "not answered")]),
    "First page: " + (v.page || "unknown"),
    "Referrer: " + (v.referrer || "none (typed, bookmarked or opened from an app)"),
  ];
}
