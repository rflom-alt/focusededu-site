import { ogCard, OG_SIZE, OG_TYPE } from "@/lib/og-card";

export const size = OG_SIZE;
export const contentType = OG_TYPE;
export const alt = "FocusedEDU tool: what a vacancy costs a school each week";

export default function Image() {
  return ogCard({ kicker: "Tool for school leaders", title: "What an open seat costs your school each week" });
}
