import { ogCard, OG_SIZE, OG_TYPE } from "@/lib/og-card";

export const size = OG_SIZE;
export const contentType = OG_TYPE;
export const alt = "The Tuesday Brief from FocusedEDU";

export default function Image() {
  return ogCard({ kicker: "Every Tuesday", title: "The Tuesday Brief: three things for school HR" });
}
