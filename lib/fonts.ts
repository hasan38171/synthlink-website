import localFont from "next/font/local";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";

/** Inter (headings, 600–800), self-hosted. Chinese text uses system fonts only. */
export const inter = localFont({
  src: [
    { path: "../app/fonts/inter-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "../app/fonts/inter-latin-700-normal.woff2", weight: "700", style: "normal" },
    { path: "../app/fonts/inter-latin-800-normal.woff2", weight: "800", style: "normal" },
  ],
  variable: "--font-inter",
  display: "swap",
});

/** Geist (body, 400–700), self-hosted from the `geist` package. */
export const geist = GeistSans;

/** Geist Mono (small labels only), self-hosted from the `geist` package. */
export const geistMono = GeistMono;

export const fontVars = `${inter.variable} ${geist.variable} ${geistMono.variable}`;
