import type { ReactNode } from "react";
import { Analytics } from "@vercel/analytics/next";
import "../globals.css";
import { fontVars } from "@/lib/fonts";
import { rootMetadata, rootViewport } from "@/lib/root-metadata";

export const metadata = rootMetadata;
export const viewport = rootViewport;

export default function EnglishRootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={fontVars}>
      <body>
        {children}
        {/* Vercel Web Analytics (cookie-free); its script only exists on Vercel deployments */}
        {process.env.VERCEL ? <Analytics /> : null}
      </body>
    </html>
  );
}
