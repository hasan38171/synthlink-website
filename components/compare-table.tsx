import { compareColumns, compareRows, type CompareValue } from "@/content/compare";
import type { Locale } from "@/lib/i18n";
import { CheckIcon, CrossIcon } from "./icons";
import { cx } from "./ui";

const words = {
  en: { yes: "Yes", no: "No", none: "Not applicable", first: "What you get", label: "How we compare" },
  zh: { yes: "是", no: "否", none: "不适用", first: "你得到什么", label: "对比一览" },
} satisfies Record<Locale, unknown>;

function Value({ value, locale }: { value: CompareValue; locale: Locale }) {
  if (typeof value === "object") return <span className="text-[15px] text-stone">{value[locale]}</span>;
  return (
    <>
      {value === "yes" ? <CheckIcon size={22} className="mx-auto" /> : null}
      {value === "no" ? <CrossIcon size={22} className="mx-auto" /> : null}
      {value === "none" ? (
        <span aria-hidden="true" className="text-stone">
          —
        </span>
      ) : null}
      <span className="sr-only">{words[locale][value]}</span>
    </>
  );
}

/** Doing it yourself / auto-apply tools / SynthLink. Rows: content/compare.ts. */
export function CompareTable({ locale = "en" }: { locale?: Locale }) {
  const w = words[locale];
  const us = compareColumns.length - 1;
  return (
    <div className="relative overflow-x-auto rounded-card border border-line bg-white" tabIndex={0} role="region" aria-label={w.label}>
      <table data-compare className="w-full min-w-[680px] table-fixed border-collapse text-base">
        <thead>
          <tr>
            <th scope="col" className="w-[34%] border-b border-line-soft bg-off-white px-[22px] py-[18px] text-left font-semibold">
              {w.first}
            </th>
            {compareColumns.map((c, i) => (
              <th
                key={c.en}
                scope="col"
                className={cx(
                  "border-b px-3 py-[18px] text-center font-heading",
                  i === us ? "border-mint-line-soft bg-mint font-extrabold text-green-hover" : "border-line-soft font-semibold",
                )}
              >
                {c[locale]}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {compareRows.map((r, n) => {
            const line = n < compareRows.length - 1;
            return (
              <tr key={r.label.en}>
                <th scope="row" className={cx("bg-off-white px-[22px] py-4 text-left font-normal text-text-2", line && "border-b border-line-soft")}>
                  {r.label[locale]}
                </th>
                {r.values.map((v, i) => (
                  <td key={i} className={cx("px-3 py-4 text-center", i === us && "bg-mint", line && (i === us ? "border-b border-mint-line-soft" : "border-b border-line-soft"))}>
                    <Value value={v} locale={locale} />
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
