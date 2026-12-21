import type { ResultCase } from "@/content/results";
import { Tag, cx } from "./ui";

export function ResultCard({ item, showTags = false, zh = false }: { item: ResultCase; showTags?: boolean; zh?: boolean }) {
  const dark = !!item.highlight;
  const result = zh && item.zh ? item.zh.result : item.result;
  const role = zh && item.zh?.role ? item.zh.role : item.role;
  const tags = [item.tags.service, item.tags.market, item.tags.visa].filter(Boolean);
  return (
    <article className={cx("flex flex-col gap-2.5 rounded-card p-[26px]", dark ? "bg-deep-green text-white" : "border border-line bg-white")}>
      <p className={cx("text-[13px] font-bold tracking-[0.06em] uppercase", dark ? "text-light-green" : "text-green")}>{result}</p>
      <h3 className="font-heading text-2xl font-bold">{item.company}</h3>
      <p className={cx("text-base leading-normal", dark ? "text-footer-text" : "text-text-2")}>{role}</p>
      {showTags && tags.length ? (
        <div className="mt-1 flex flex-wrap gap-1.5">
          {tags.map((t) => (
            <Tag key={t} dark={dark}>
              {t}
            </Tag>
          ))}
        </div>
      ) : null}
    </article>
  );
}
