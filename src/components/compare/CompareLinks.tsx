import Link from "@/components/AppLink";
import { ArrowRight } from "lucide-react";
import { compareLinks } from "@/lib/compare-pages";

/**
 * "Comparing agencies?" link block: the alternatives hub and the four head-to-heads.
 * Shown on state pages, national hubs, /services and /blog. `exclude` drops the page you are on.
 */
export function CompareLinks({
  heading,
  intro,
  exclude,
  lead,
  tone = "mist",
}: {
  heading?: string;
  intro?: string;
  exclude?: string;
  /** href to list first (a state page puts its own state's comparison at the top). */
  lead?: string;
  tone?: "mist" | "white";
}) {
  const links = compareLinks
    .filter((l) => l.href !== exclude)
    .sort((a, b) => Number(b.href === lead) - Number(a.href === lead));
  return (
    <div className={`rounded-2xl border border-cloud p-7 lg:p-8 ${tone === "mist" ? "bg-mist" : "bg-white"}`}>
      <h2 className="text-2xl font-semibold text-navy-950 sm:text-3xl">
        {heading ?? "Comparing staffing agencies?"}
      </h2>
      <p className="mt-3 text-lg leading-relaxed text-slate-ink">
        {intro ??
          "How FocusedEDU compares with ESS, Kelly Education, Edustaff and Swing Education, with every fact about them taken from their own websites."}
      </p>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {links.map((l, i) => (
          <li key={`cmp${i}`}>
            <Link
              href={l.href}
              className="group flex items-center justify-between gap-3 rounded-xl border border-cloud bg-white px-5 py-4 font-medium text-navy-950 transition hover:border-teal-500/40"
            >
              <span>{l.label}</span>
              <ArrowRight
                className="size-4 shrink-0 text-teal-600 transition-transform group-hover:translate-x-0.5"
                aria-hidden
              />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
