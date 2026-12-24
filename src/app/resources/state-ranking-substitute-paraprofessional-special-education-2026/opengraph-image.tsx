import { ogCard, OG_SIZE, OG_TYPE } from "@/lib/og-card";

export const size = OG_SIZE;
export const contentType = OG_TYPE;
export const alt = "FocusedEDU 2026 state ranking: where schools struggle most to fill substitute, paraprofessional and special education roles";

export default function Image() {
  return ogCard({ kicker: "2026 state ranking", title: "Where schools struggle most to fill subs, paras and special ed", titleSize: 56, foot: "50 states and DC · six federal indicators" });
}
