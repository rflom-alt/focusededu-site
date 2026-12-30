import { ogCard, OG_SIZE, OG_TYPE } from "@/lib/og-card";

export const size = OG_SIZE;
export const contentType = OG_TYPE;
export const alt = "FocusedEDU tool: substitute teacher request form and tracker";

export default function Image() {
  return ogCard({ kicker: "Tool for school leaders", title: "Substitute teacher request form and tracker" });
}
