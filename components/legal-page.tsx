import type { ReactNode } from "react";
import { Eyebrow, Section } from "./ui";

/** Plain-English legal page layout. */
export function LegalPage({ eyebrow, title, date, children }: { eyebrow: string; title: string; date: string; children: ReactNode }) {
  return (
    <Section id="top" className="pt-[clamp(48px,7vw,80px)] pb-[88px]">
      <article className="mx-auto flex max-w-[760px] flex-col gap-5">
        <Eyebrow className="self-start">{eyebrow}</Eyebrow>
        <h1 className="text-h1page font-extrabold text-balance">{title}</h1>
        <p className="text-[15px] text-stone">Last updated {date}</p>
        <div className="legal flex flex-col gap-4 text-[17px] leading-[1.65] text-text-2">{children}</div>
      </article>
    </Section>
  );
}
