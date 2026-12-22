import { config } from "@/lib/config";
import type { Locale } from "@/lib/i18n";
import { planPrices, refund, usd } from "@/lib/pricing";

/** Worked refund example (invented student): a group of 3, minimum order paid, stopped after 40%. */
export function RefundExample({ locale = "en" }: { locale?: Locale }) {
  const { minimum } = config.pricing;
  const r = refund(planPrices(config.pricing).group3.unit, minimum, Math.round(minimum * 0.4));
  const zh = locale === "zh";
  const rows = zh
    ? [
        ["已付金额", usd(r.paid)],
        [`已完成 ${r.made} 次投递 × ${usd(r.unit)}`, `−${usd(r.used)}`],
        ["开通费或服务费", "$0"],
      ]
    : [
        ["You paid", usd(r.paid)],
        [`${r.made} submissions made × ${usd(r.unit)}`, `−${usd(r.used)}`],
        ["Setup or service fee", "$0"],
      ];
  return (
    <div data-refund className="flex flex-col gap-4 rounded-card border border-line bg-white p-[clamp(20px,3vw,32px)]">
      <h3 className="text-[22px] font-bold tracking-[-0.02em]">{zh ? "随时可停，不收任何费用" : "Stop any time. No fee."}</h3>
      <p className="text-[15px] leading-normal text-stone">
        {zh
          ? `退款 = 已付金额 − 已完成投递数 × 你的单价。示例：三人拼团，已付 ${r.bought} 次，完成 ${r.made} 次后停止。`
          : `Refund = what you paid − submissions made × your price. Example: group of 3, paid for ${r.bought}, stopped after ${r.made}.`}
      </p>
      <dl className="m-0 flex flex-col">
        {rows.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4 border-b border-line-soft py-3 text-base">
            <dt>{k}</dt>
            <dd className="m-0 font-semibold whitespace-nowrap">{v}</dd>
          </div>
        ))}
        <div className="flex items-baseline justify-between gap-4 pt-4 text-lg">
          <dt>{zh ? "你的退款" : "Your refund"}</dt>
          <dd className="m-0 font-heading text-[28px] font-extrabold tracking-[-0.02em] text-green">{usd(r.refund)}</dd>
        </div>
      </dl>
    </div>
  );
}
