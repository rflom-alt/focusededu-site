import { ogCard, OG_SIZE, OG_TYPE } from "@/lib/og-card";

export const size = OG_SIZE;
export const contentType = OG_TYPE;
export const alt = "New Jersey substitute teacher staffing agencies compared, from FocusedEDU";

export default function Image() {
  return ogCard({ kicker: "Compare staffing agencies", title: "New Jersey substitute teacher staffing agencies compared", titleSize: 62, foot: "Each fact from the agency's own site" });
}
