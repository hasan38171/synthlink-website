import type { Metadata } from "next";
import "./globals.css";
import { fontVars } from "@/lib/fonts";
import { PageShell } from "@/components/page-shell";
import { ButtonLink } from "@/components/ui";
import { rootViewport } from "@/lib/root-metadata";

export const metadata: Metadata = {
  title: "Page not found · SynthLink",
  description: "This page does not exist. Go to the SynthLink home page or contact us.",
  robots: { index: false },
};
export const viewport = rootViewport;

export default function GlobalNotFound() {
  return (
    <html lang="en" className={fontVars}>
      <body>
        <PageShell>
          <section className="px-side pt-[clamp(48px,7vw,96px)] pb-[96px]">
            <div className="mx-auto flex max-w-[720px] flex-col items-center gap-5 text-center">
              <span className="rounded-pill border border-mint-line bg-mint px-4 py-2 text-sm font-semibold text-green-hover">Error 404</span>
              <h1 className="text-h1page font-extrabold text-balance">We can&apos;t find that page</h1>
              <p className="max-w-[560px] text-lead text-stone">The link may be old or mistyped. These pages can help:</p>
              <div className="flex flex-wrap justify-center gap-3">
                <ButtonLink href="/">Go to the home page</ButtonLink>
                <ButtonLink href="/contact" variant="outline">
                  Contact us
                </ButtonLink>
              </div>
            </div>
          </section>
        </PageShell>
      </body>
    </html>
  );
}
