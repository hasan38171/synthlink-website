/**
 * Brand tokens: the single source of every colour, radius and size on the site.
 * Values come from synthlink-design-reference/brand/tokens.json. Extra entries
 * (marked "render") are colours the approved render uses that tokens.json does
 * not list; brand marks (WhatsApp, WeChat) use each brand's official colour.
 * Tailwind reads this file (tailwind.config.ts); OG images and the web manifest
 * import it directly. Do not write colour values anywhere else.
 */
export const colors = {
  green: "#007A23",
  "green-hover": "#005C1A",
  "bright-green": "#008A27",
  "deep-green": "#10261A",
  mint: "#EEF7F0",
  "mint-line": "#CFE9D6",
  "light-green": "#9BE3AE",
  highlight: "#BFE8CB",
  ink: "#1C1917",
  "text-2": "#44403C",
  stone: "#57534E",
  "stone-light": "#78716C",
  "off-white": "#FAFAF9",
  line: "#E7E5E4",
  "line-soft": "#F0EFED",
  white: "#FFFFFF",
  "queued-amber": "#8A4B00",
  "error-red": "#B42318",
  "footer-text": "#D6E3DA",
  "footer-muted": "#A9C2B1",
  "footer-line": "#2F5A3D",
  // render: outline-button border
  "line-strong": "#D6D3D1",
  // render: hero card border, SynthLink table column lines
  "mint-line-soft": "#DCEFE1",
  // render: SynthLink table column cells
  "mint-soft": "#F5FBF7",
  // official brand colours for the WhatsApp and WeChat marks
  whatsapp: "#25D366",
  wechat: "#07C160",
  transparent: "transparent",
  current: "currentColor",
  black: "#000000",
} as const;

export const radius = {
  button: "999px",
  pill: "999px",
  card: "22px",
  band: "28px",
  input: "12px",
} as const;

export const layout = {
  containerMax: "1240px",
  sidePadding: "clamp(16px, 4vw, 32px)",
} as const;

export const themeColor = colors.green;
