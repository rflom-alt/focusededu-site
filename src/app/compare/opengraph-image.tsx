import { ogCard, OG_SIZE, OG_TYPE } from "@/lib/og-card";

export const size = OG_SIZE;
export const contentType = OG_TYPE;
export const alt = "Alternatives to ESS, Kelly Education, Swing and Edustaff, compared by FocusedEDU";

export default function Image() {
  return ogCard({ kicker: "Compare staffing agencies", title: "Alternatives to ESS, Kelly Education, Swing and Edustaff", titleSize: 62 });
}
