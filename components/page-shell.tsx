import type { ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { Header } from "./header";
import { ChatFab, Footer } from "./footer";
import { JsonLd } from "./json-ld";
import { organizationLd } from "@/lib/seo";

/** Header + main + footer + floating chat button, with the Organization JSON-LD. */
export function PageShell({
  current,
  locale = "en",
  jsonLd = [],
  children,
}: {
  current?: string;
  locale?: Locale;
  jsonLd?: object[];
  children: ReactNode;
}) {
  return (
    <>
      <JsonLd data={[organizationLd(), ...jsonLd]} />
      <Header current={current} locale={locale} />
      <main id="main">{children}</main>
      <Footer locale={locale} />
      <ChatFab locale={locale} />
    </>
  );
}
