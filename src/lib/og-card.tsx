import { ImageResponse } from "next/og";

// Link-preview cards for the tools and The Tuesday Brief (2026-11-28), in FocusedEDU's look: the navy ground,
// the teal accent, the concentric rings of the brand's cards (fsg-console marketing/design/edu/tokens.json).
// One short headline carries the card; the page title beside it does the explaining.

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_TYPE = "image/png";

export function ogCard({ kicker, title, foot, titleSize = 68 }: { kicker: string; title: string; foot?: string; titleSize?: number }) {
  const ring = (size: number, op: number) => (
    <div
      style={{
        position: "absolute",
        right: 120 - size / 2,
        top: 180 - size / 2,
        width: size,
        height: size,
        borderRadius: size,
        border: `2px solid rgba(36,203,140,${op})`,
        display: "flex",
      }}
    />
  );
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", padding: 72, display: "flex", flexDirection: "column", justifyContent: "space-between", backgroundColor: "#060a1f", position: "relative" }}>
        {ring(220, 0.55)}
        {ring(420, 0.32)}
        {ring(620, 0.18)}
        {ring(820, 0.1)}
        <div style={{ display: "flex", alignItems: "center" }}>
          <div style={{ width: 16, height: 16, borderRadius: 16, backgroundColor: "#24cb8c", marginRight: 16 }} />
          <div style={{ display: "flex", fontSize: 26, fontWeight: 700, letterSpacing: 4, color: "#24cb8c", textTransform: "uppercase" }}>{kicker}</div>
        </div>
        <div style={{ display: "flex", fontSize: titleSize, fontWeight: 800, color: "#ffffff", lineHeight: 1.08, maxWidth: 900 }}>{title}</div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ width: 90, height: 4, backgroundColor: "#24cb8c", marginBottom: 18 }} />
            <div style={{ display: "flex", fontSize: 28, fontWeight: 700, color: "#ffffff" }}>FocusedEDU</div>
          </div>
          <div style={{ display: "flex", fontSize: 24, color: "#9aa4bd" }}>{foot ?? "focusedu-staffing.com"}</div>
        </div>
      </div>
    ),
    { ...OG_SIZE },
  );
}
