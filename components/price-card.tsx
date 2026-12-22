import type { PriceCardText } from "@/content/pricing";
import { CheckIcon } from "./icons";
import { ButtonLink, cx } from "./ui";

export function PriceCard({ card }: { card: PriceCardText }) {
  return (
    <article
      data-plan={card.key}
      className={cx("relative flex flex-col gap-4 rounded-card border-2 bg-white p-[clamp(20px,2.6vw,28px)] pt-9", card.featured ? "border-green" : "border-line")}
    >
      {card.flag ? (
        <span
          className={cx(
            "absolute top-0 left-1/2 -translate-x-1/2 rounded-b-[10px] px-3.5 py-1.5 font-mono text-[11px] tracking-[0.08em] whitespace-nowrap uppercase",
            card.featured ? "bg-mint text-green-hover" : "border border-t-0 border-line text-stone",
          )}
        >
          {card.flag}
        </span>
      ) : null}
      <div className="flex flex-col gap-1">
        <h3 className="text-[22px] font-bold tracking-[-0.02em]">{card.name}</h3>
        <p className="text-[15px] text-stone">{card.sub}</p>
      </div>
      <div className="flex flex-col gap-1.5">
        <p className="flex flex-wrap items-baseline gap-x-2">
          <span className={cx("font-heading text-[clamp(40px,4vw,50px)] leading-none font-extrabold tracking-[-0.035em]", card.featured && "text-green")}>{card.price}</span>
          <span className="text-[15px] text-stone">{card.per}</span>
        </p>
        <p className="text-[15px] text-stone">{card.start}</p>
      </div>
      <p className="flex flex-wrap justify-between gap-x-3 gap-y-1 rounded-input border border-line bg-off-white px-4 py-3 text-[15px]">
        <span>
          <strong>{card.boxStrong}</strong>
          {card.boxRest}
        </span>
        <span>{card.boxPrice}</span>
      </p>
      <div className="flex flex-col gap-2.5">
        <p className="text-[15px] font-semibold">{card.listTitle}</p>
        <ul className="m-0 flex list-none flex-col gap-2 p-0">
          {card.list.map((item) => (
            <li key={item} className="flex items-start gap-2 text-[15px] leading-[1.45] text-text-2">
              <CheckIcon size={18} className="mt-px" />
              {item}
            </li>
          ))}
        </ul>
      </div>
      <ButtonLink href={card.href} variant={card.featured ? "primary" : "outline"} size="block" className="mt-auto">
        {card.button}
      </ButtonLink>
    </article>
  );
}
