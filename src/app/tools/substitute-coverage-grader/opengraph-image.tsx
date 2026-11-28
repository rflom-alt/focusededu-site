import { ogCard, OG_SIZE, OG_TYPE } from "@/lib/og-card";

export const size = OG_SIZE;
export const contentType = OG_TYPE;
export const alt = "FocusedEDU tool: substitute coverage grader";

export default function Image() {
  return ogCard({ kicker: "Tool for school leaders", title: "Grade your substitute coverage, A to F" });
}
