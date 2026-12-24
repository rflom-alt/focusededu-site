import { ogCard, OG_SIZE, OG_TYPE } from "@/lib/og-card";
import { comparePages, getComparePage } from "@/lib/compare-pages";

export const size = OG_SIZE;
export const contentType = OG_TYPE;
export const alt = "FocusedEDU compared with another school staffing agency";

export function generateStaticParams() {
  return comparePages.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const page = getComparePage((await params).slug);
  return ogCard({ kicker: "Compare staffing agencies", title: page?.h1 ?? "FocusedEDU compared", titleSize: 84, foot: "Each fact from the agency's own site" });
}
