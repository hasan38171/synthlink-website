import type { ReactNode } from "react";
import { Analytics } from "@vercel/analytics/next";
import "../globals.css";
import { fontVars } from "@/lib/fonts";
import { rootMetadata, rootViewport } from "@/lib/root-metadata";

export const metadata = rootMetadata;
export const viewport = rootViewport;

/** Chinese pages: <html lang="zh-Hans">, system Chinese fonts (no Chinese web fonts are downloaded). */
export default function ChineseRootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-Hans" className={fontVars}>
      <body>
        {children}
        {process.env.VERCEL ? <Analytics /> : null}
      </body>
    </html>
  );
}
