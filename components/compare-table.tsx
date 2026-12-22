import { compareRows, levelIds } from "@/content/levels";
import { config } from "@/lib/config";
import type { Locale } from "@/lib/i18n";
import { CheckIcon } from "./icons";
import { cx } from "./ui";

export const compareTitle: Record<Locale, string> = { en: "Compare the three levels", zh: "三个级别对比" };

const words = {
  en: { yes: "Yes", no: "No", first: "What you get" },
  zh: { yes: "是", no: "否", first: "你得到什么" },
} satisfies Record<Locale, unknown>;

/** Standard / Precision / Premium. Rows: content/levels.ts. */
export function CompareTable({ locale = "en" }: { locale?: Locale }) {
  const w = words[locale];
  return (
    <div className="relative overflow-x-auto rounded-card border border-line bg-white" tabIndex={0} role="region" aria-label={compareTitle[locale]}>
      <table data-compare className="w-full min-w-[640px] table-fixed border-collapse text-base">
        <thead>
          <tr>
            <th scope="col" className="w-[46%] border-b border-line-soft bg-off-white px-[22px] py-[18px] text-left font-semibold">
              {w.first}
            </th>
            {config.levels.map((l) => (
              <th
                key={l.id}
                scope="col"
                className={cx(
                  "border-b px-3 py-[18px] text-center font-heading",
                  l.id === "premium" ? "border-mint-line-soft bg-mint font-extrabold text-green-hover" : "border-line-soft font-semibold",
                )}
              >
                {l.name[locale]}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {compareRows.map((r, n) => {
            const line = n < compareRows.length - 1 && "border-b";
            return (
              <tr key={r.label.en}>
                <th scope="row" className={cx("border-line-soft bg-off-white px-[22px] py-3.5 text-left leading-[1.4] font-normal text-text-2", line)}>
                  {r.label[locale]}
                </th>
                {config.levels.map((l) => {
                  const yes = levelIds.indexOf(l.id) >= levelIds.indexOf(r.from);
                  return (
                    <td key={l.id} className={cx("px-3 py-3.5 text-center", l.id === "premium" ? "border-mint-line-soft bg-mint" : "border-line-soft", line)}>
                      {yes ? (
                        <CheckIcon size={22} className="mx-auto" />
                      ) : (
                        <span aria-hidden="true" className="text-stone">
                          —
                        </span>
                      )}
                      <span className="sr-only">{yes ? w.yes : w.no}</span>
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
