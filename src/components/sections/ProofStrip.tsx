import Link from "@/components/AppLink";
import { Clock, Quote } from "lucide-react";
import { cn } from "@/lib/cn";

/**
 * The proof beside the form on /request-staff and /book-a-call (business audit
 * 2026-11-27, finding 6). Nothing here is new: the 48-hour reply is the contact
 * section's own line, the figures are the Odyssey case study's and the home
 * page's, and the quote is from the signed Renaissance Academy letter on
 * /references. No guarantee and no exclusivity wording (contract-terms rule).
 */
const FIGURES = [
  { value: "95%", label: "Day-to-day substitute fill rate at Odyssey Public Charter School." },
  { value: "<10%", label: "Vacancy rate at one partner school, down from 35%." },
];

export function ProofStrip({ className }: { className?: string }) {
  return (
    <aside
      aria-label="Our record with schools"
      className={cn("rounded-2xl border border-cloud bg-white p-6 sm:p-7", className)}
    >
      <p className="flex items-start gap-3 font-semibold text-navy-950">
        <Clock className="mt-0.5 size-5 shrink-0 text-teal-700" aria-hidden />
        We reply to every message within 48 hours.
      </p>
      <dl className="mt-6 grid grid-cols-2 gap-5">
        {FIGURES.map((f) => (
          <div key={f.value} className="border-l-2 border-teal-500 pl-4">
            <dt className="font-display text-3xl font-semibold text-navy-950">{f.value}</dt>
            <dd className="mt-1 text-sm leading-snug text-slate-ink">{f.label}</dd>
          </div>
        ))}
      </dl>
      <figure className="mt-6 border-t border-cloud pt-6">
        <Quote className="size-5 text-teal-600" aria-hidden />
        <blockquote className="mt-3 leading-relaxed text-navy-950">
          &ldquo;They have always been quick to respond to our staffing needs, often providing suitable
          candidates at short notice.&rdquo;
        </blockquote>
        <figcaption className="mt-3 text-sm leading-relaxed text-slate-ink">
          Zavia Herring, Director of Human Resources, Renaissance Academy Charter School.{" "}
          <a href="/letters/renaissance-academy.pdf" className="font-semibold text-teal-700 underline underline-offset-2">
            Read the signed letter
          </a>
          , or{" "}
          <Link href="/references" className="font-semibold text-teal-700 underline underline-offset-2">
            read all eight
          </Link>
          .
        </figcaption>
      </figure>
    </aside>
  );
}
