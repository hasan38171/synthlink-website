import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { colors } from "@/design/tokens";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

/** 1200×630 Open Graph image in brand colours: SynthLink mark + page title. */
export async function ogImage(title: string, kicker = "Real people apply for you") {
  const font = await readFile(path.join(process.cwd(), "assets", "inter-latin-800-normal.woff"));
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: colors["deep-green"],
          padding: "72px 80px",
          fontFamily: "Inter",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <svg width="88" height="88" viewBox="0 0 48 48">
            <rect width="48" height="48" rx="12" fill={colors.green} />
            <rect x="8" y="17" width="20" height="14" rx="7" fill="none" stroke={colors.white} strokeWidth="4" />
            <rect x="20" y="17" width="20" height="14" rx="7" fill="none" stroke={colors["light-green"]} strokeWidth="4" />
          </svg>
          <span style={{ color: colors.white, fontSize: 52, letterSpacing: "-0.02em" }}>SynthLink</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <span style={{ color: colors.white, fontSize: 72, lineHeight: 1.06, letterSpacing: "-0.035em", maxWidth: 1000 }}>{title}</span>
          <span style={{ color: colors["light-green"], fontSize: 32 }}>{kicker}</span>
        </div>
        <div style={{ display: "flex", height: 12, borderRadius: 999, background: colors["footer-line"], overflow: "hidden" }}>
          <div style={{ width: "66%", background: colors["bright-green"] }} />
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [{ name: "Inter", data: font, weight: 800, style: "normal" }],
    },
  );
}
