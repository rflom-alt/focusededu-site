// Watching real behaviour (plan 8, raised addition 5): the events the site sends about how a page is read
// and how the free tools are used. They go through the GA4 tag the site already loads (layout.tsx), and
// nowhere else: no new tracker, no session recorder. A visitor whose browser sends Global Privacy Control
// is not sent these extra events. Nothing typed into a form or a tool's fields is ever sent as an event,
// except the poll's own short note, which is cleaned of anything that looks like an email or a phone number.

type Gtag = (...args: unknown[]) => void;

export function track(name: string, params: Record<string, string | number> = {}) {
  try {
    if ((navigator as unknown as { globalPrivacyControl?: boolean }).globalPrivacyControl === true) return;
    const g = (window as unknown as { gtag?: Gtag }).gtag;
    if (g) g("event", name, { page_path: window.location.pathname, ...params });
  } catch {
    /* analytics is never worth an error */
  }
}

/** A visitor's short note, made safe to keep: no emails, no phone numbers, no long digit runs, 100 characters. */
export function cleanNote(raw: string): string {
  return raw
    .replace(/\S+@\S+/g, "[email removed]")
    .replace(/\+?\d[\d\s().-]{6,}\d/g, "[number removed]")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 100);
}

// The page counts as "acted on" once the visitor starts a form, opens a booking link or asks for a tool's
// fuller version. The poll never shows after that.
let acted = false;
export const markActed = () => {
  acted = true;
};
export const hasActed = () => acted;

// An event that should count once per page load (a tool's first use, its first answer).
const sentOnce = new Set<string>();
export function trackOnce(name: string, params: Record<string, string | number> = {}) {
  const key = name + "|" + String(params.tool ?? "");
  if (sentOnce.has(key)) return;
  sentOnce.add(key);
  track(name, params);
}
