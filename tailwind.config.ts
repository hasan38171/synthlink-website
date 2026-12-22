import type { Config } from "tailwindcss";
import { colors, radius, layout } from "./design/tokens";

// `colors` replaces Tailwind's default palette: only brand colours exist.
const config: Config = {
  content: [],
  theme: {
    colors: { ...colors },
    extend: {
      screens: {
        // header: nav from 760px, chat chips from 1360px (tokens.json layout)
        desk: "760px",
        cta: "960px", // header: green button (the bar above has the same link below this)
        lg2: "1024px",
        name: "1100px", // header: "SynthLink" next to the mark
        wide: "1360px",
      },
      borderRadius: { ...radius },
      maxWidth: { container: layout.containerMax },
      spacing: { side: layout.sidePadding },
      fontFamily: {
        heading: ["var(--font-inter)", "system-ui", "sans-serif"],
        body: [
          "var(--font-geist-sans)",
          "PingFang SC",
          "Microsoft YaHei",
          "Noto Sans SC",
          "system-ui",
          "sans-serif",
        ],
        mono: ["var(--font-geist-mono)", "ui-monospace", "PingFang SC", "Microsoft YaHei", "Noto Sans SC", "monospace"],
        zh: ["PingFang SC", "Microsoft YaHei", "Noto Sans SC", "sans-serif"],
      },
      fontSize: {
        // The render sets font sizes only; line height stays the browser default ("normal").
        xs: ["12px", { lineHeight: "normal" }],
        sm: ["14px", { lineHeight: "normal" }],
        base: ["16px", { lineHeight: "normal" }],
        lg: ["18px", { lineHeight: "normal" }],
        xl: ["20px", { lineHeight: "normal" }],
        "2xl": ["24px", { lineHeight: "normal" }],
        h1: ["clamp(38px, 6vw, 68px)", { lineHeight: "1.05", letterSpacing: "-0.035em" }],
        h1page: ["clamp(36px, 5.4vw, 60px)", { lineHeight: "1.06", letterSpacing: "-0.035em" }],
        h2: ["clamp(30px, 4vw, 46px)", { lineHeight: "normal", letterSpacing: "-0.03em" }],
        band: ["clamp(28px, 3.6vw, 40px)", { lineHeight: "normal", letterSpacing: "-0.03em" }],
        lead: ["clamp(17px, 2vw, 20px)", { lineHeight: "1.6" }],
      },
    },
  },
};

export default config;
