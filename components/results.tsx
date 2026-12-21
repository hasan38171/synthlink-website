import Image from "next/image";
import { config } from "@/lib/config";
import { logos } from "@/content/results";
import { cx } from "./ui";
export { ResultCard } from "./result-card";

/** Offers / Interviews / Referrals agreed / Students served — only the filled ones; nothing when all are null. */
const COUNTER_LABELS = {
  en: ["Offers", "Interviews", "Referrals agreed", "Students served"],
  zh: ["录用", "面试", "内推已同意", "服务学员"],
};

export function CountersRow({
  big = 40,
  minCol = 200,
  padding = "px-6 py-[22px]",
  locale = "en",
}: {
  big?: number;
  minCol?: number;
  padding?: string;
  locale?: "en" | "zh";
}) {
  const c = config.counters;
  const L = COUNTER_LABELS[locale];
  const caption = locale === "zh" ? config.countersCaptionZh : config.countersCaption;
  const items = [
    { label: L[0], value: c.offers },
    { label: L[1], value: c.interviews },
    { label: L[2], value: c.referralsAgreed },
    { label: L[3], value: c.studentsServed },
  ].filter((i): i is { label: string; value: number } => typeof i.value === "number");
  if (!items.length) return null;
  return (
    <div className="flex w-full flex-col gap-2">
      <dl
        className="m-0 grid gap-px overflow-hidden rounded-card border border-line bg-line text-left"
        style={{ gridTemplateColumns: `repeat(auto-fit, minmax(min(${minCol}px, 100%), 1fr))` }}
      >
        {items.map((i) => (
          <div key={i.label} className={cx("flex flex-col-reverse gap-1 bg-white", padding)}>
            <dt className="text-[15px] text-stone">{i.label}</dt>
            <dd className="m-0 font-heading font-extrabold tracking-[-0.03em] text-green" style={{ fontSize: big }}>
              {i.value.toLocaleString("en-US")}
            </dd>
          </div>
        ))}
      </dl>
      {caption ? <p className="text-center text-sm text-stone">{caption}</p> : null}
    </div>
  );
}

/** Moving logo strip (Part 10). Second copy is aria-hidden; reduced motion = one centred wrapping row. */
export function LogoStrip({ title, note }: { title: string; note: React.ReactNode }) {
  const row = (copy: boolean) =>
    logos.map((l) => (
      <div key={`${copy ? "b" : "a"}-${l.company}`} aria-hidden={copy || undefined} className={cx("flex h-16 shrink-0 items-center justify-center", copy && "marquee-copy")}>
        <Image src={l.file} alt={copy ? "" : l.company} width={l.width} height={l.height} style={{ width: l.width, height: l.height }} className="block object-contain" />
      </div>
    ));
  return (
    <section aria-label={title} className="border-t border-line-soft px-side py-[52px]">
      <div className="mx-auto flex max-w-container flex-col items-center gap-[22px] text-center">
        <p className="text-sm font-semibold tracking-[0.08em] text-stone-light uppercase">{title}</p>
        <div className="marquee-mask w-full overflow-hidden" tabIndex={0} role="group" aria-label={title}>
          <div className="marquee-track flex w-max items-center gap-16 pr-16">
            {row(false)}
            {row(true)}
          </div>
        </div>
        <p className="text-sm text-stone-light">{note}</p>
      </div>
    </section>
  );
}

/** Static grid of white logo tiles (Wall of Wins). */
export function LogoGrid() {
  return (
    <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(170px,100%),1fr))] gap-3 p-0">
      {logos.map((l) => (
        <li key={l.company} className="flex h-[104px] items-center justify-center rounded-[18px] border border-line bg-white p-4">
          <Image src={l.file} alt={l.company} width={l.width} height={l.height} style={{ width: l.width, height: l.height }} className="block max-w-full object-contain" />
        </li>
      ))}
    </ul>
  );
}
