import { ogCard, OG_SIZE, OG_TYPE } from "@/lib/og-card";

export const size = OG_SIZE;
export const contentType = OG_TYPE;
export const alt = "FocusedEDU tools for school leaders";

export default function Image() {
  return ogCard({ kicker: "Tools for school leaders", title: "Work out your staffing numbers" });
}
