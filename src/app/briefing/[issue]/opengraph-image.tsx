import { ogCard, OG_SIZE, OG_TYPE } from "@/lib/og-card";
import { ISSUES, issueBySlug } from "@/lib/briefing";

export const size = OG_SIZE;
export const contentType = OG_TYPE;
export const alt = "The Tuesday Brief from FocusedEDU, one issue";

export function generateStaticParams() {
  return ISSUES.map((i) => ({ issue: i.slug }));
}

export default async function Image({ params }: { params: Promise<{ issue: string }> }) {
  const issue = issueBySlug((await params).issue);
  return ogCard({ kicker: `The Tuesday Brief · Issue ${issue?.number ?? ""}`, title: issue?.title ?? "The Tuesday Brief", titleSize: 50, foot: issue?.date ?? "Three things for school HR" });
}
