import { f1Note } from "@/content/levels";
import { extras, friends, levelCards, onRequest } from "@/content/pricing";
import type { Market } from "@/lib/config-types";
import type { Locale } from "@/lib/i18n";
import { CheckIcon } from "./icons";
import { ButtonLink, cx } from "./ui";

type Props = { locale?: Locale; market?: Market };

/** Standard, Precision and Premium side by side, each with one price line. */
export function LevelCards({ locale = "en", market = "us" }: Props) {
  return (
    <div className="flex flex-col gap-5">
      <div className="grid gap-5 lg2:grid-cols-3">
        {levelCards(locale, market).map((c) => {
          const premium = c.id === "premium";
          return (
            <article
              key={c.id}
              data-level={c.id}
              className={cx("flex flex-col gap-4 rounded-card border-2 bg-white p-[clamp(20px,2.6vw,28px)]", premium ? "border-green" : "border-line")}
            >
              <div className="flex min-h-8 flex-wrap items-center justify-between gap-2">
                <h3 className="text-2xl font-bold tracking-[-0.02em]">{c.name}</h3>
                {c.badge ? <span className="rounded-pill bg-mint px-3 py-1.5 text-[13px] font-semibold text-green-hover">{c.badge}</span> : null}
              </div>
              <p className="flex min-h-11 flex-wrap items-baseline gap-x-2 gap-y-1">
                {c.price ? (
                  <>
                    <span className="font-heading text-[40px] leading-none font-extrabold tracking-[-0.035em]">{c.price}</span>
                    <span className="text-[15px] text-stone">{c.priceRest}</span>
                  </>
                ) : (
                  <span className="font-heading text-2xl font-bold">{onRequest[locale]}</span>
                )}
              </p>
              <p className="text-base leading-normal text-text-2">{c.line}</p>
              <ul className="m-0 flex list-none flex-col gap-2 border-t border-line-soft p-0 pt-4">
                {c.ticks.map((t) => (
                  <li key={t} className="flex items-start gap-2 text-[15px] leading-[1.45] text-text-2">
                    <CheckIcon size={18} className="mt-px" />
                    {t}
                  </li>
                ))}
              </ul>
              <ButtonLink href={c.href} variant={premium ? "primary" : "outline"} size="block" className="mt-auto">
                {c.button}
                <span className="sr-only"> · {c.name}</span>
              </ButtonLink>
            </article>
          );
        })}
      </div>
      {market === "us" ? (
        <div className="rounded-card border border-mint-line bg-mint px-[clamp(18px,2.6vw,28px)] py-5">
          <h3 className="text-lg font-bold text-green-hover">{f1Note[locale].title}</h3>
          <p className="mt-1.5 text-base leading-[1.55] text-text-2">{f1Note[locale].text}</p>
        </div>
      ) : null}
    </div>
  );
}

/** Slim "Apply with friends" strip; nothing when no level has both a group discount and a price. */
export function FriendsStrip({ locale = "en", market = "us" }: Props) {
  return friends(locale, market).map((f) => (
    <div
      key={f.id}
      data-friends={f.id}
      className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 rounded-card border border-dashed border-mint-line bg-mint-soft px-[clamp(18px,2.6vw,28px)] py-4"
    >
      <p className="min-w-0 flex-[1_1_420px] text-[15px] leading-[1.6] text-text-2">
        <strong className="block text-base text-green-hover">{f.title}</strong>
        {f.text}
      </p>
      <ButtonLink href={f.href} variant="outline" size="md">
        {f.button}
      </ButtonLink>
    </div>
  ));
}

/** Internal referral, Fresh Combo, ATS résumé and cover letter. */
export function ExtraCards({ locale = "en" }: { locale?: Locale }) {
  return (
    <div className="grid gap-5 lg2:grid-cols-3">
      {extras(locale).map((x) => (
        <article key={x.id} id={x.id} data-extra={x.id} className="flex flex-col gap-3.5 rounded-card border border-line bg-white p-[clamp(20px,2.6vw,28px)]">
          <h3 className="text-xl font-bold tracking-[-0.02em]">{x.title}</h3>
          <p className="text-base leading-normal text-text-2">{x.text}</p>
          <dl className="m-0 flex flex-col">
            {x.rows.map((r) => (
              <div key={r.label} className="flex flex-wrap justify-between gap-x-4 gap-y-0.5 border-t border-line-soft py-2.5 text-[15px]">
                <dt>{r.label}</dt>
                <dd className="m-0 font-semibold">{r.price}</dd>
              </div>
            ))}
          </dl>
          <ButtonLink href={x.href} variant="outline" size="block" className="mt-auto">
            {x.button}
            <span className="sr-only"> · {x.title}</span>
          </ButtonLink>
        </article>
      ))}
    </div>
  );
}
