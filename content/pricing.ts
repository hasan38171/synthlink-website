import { config } from "@/lib/config";
import type { Locale } from "@/lib/i18n";
import { planHref, type PlanParam } from "@/lib/lead-constants";
import { planPrices, usd, usdShort, zhe, type PlanKey } from "@/lib/pricing";

const p = config.pricing;
const prices = planPrices(p);
const n = p.minimum;

/** The refund rule. The same words are used on every page. */
export const refundRule: Record<Locale, string> = {
  en: "Cancel any time. Refund = what you paid − submissions already made × the price you paid per submission. No setup or service fee. Referrals already agreed and résumés or cover letters already delivered are not refunded.",
  zh: "随时可取消。退款 = 已付金额 − 已完成投递数 × 你的单价。无开户费、无手续费。已同意的内推和已交付的简历、求职信不退。",
};

/** Heading and line under it on /pricing and /zh#pricing. */
export const pricingHead: Record<Locale, { title: string; sub: string }> = {
  en: {
    title: "Pay only for submissions made",
    sub: `Start with ${n}. No setup fee. Stop any time and get back what wasn't used.`,
  },
  zh: { title: "只为已完成的投递付费", sub: `${n} 次起投。无开户费。随时可停，未使用部分按比例退款。` },
};

/** One-line price summary for the home pages, the FAQ and llms.txt. */
export const priceSummary: Record<Locale, string> = {
  en: `${usd(prices.solo.unit)} per submission, from ${n} · groups of 2 or 3 save ${p.group2Discount}% or ${p.group3Discount}% · referrals and premium service by quote`,
  zh: `每次投递 ${usd(prices.solo.unit)}，${n} 次起投 · 两人或三人拼团享 ${zhe(p.group2Discount)}或 ${zhe(p.group3Discount)} · 内推与高端服务单独报价`,
};

export type PriceCardText = {
  key: PlanKey;
  name: string;
  sub: string;
  flag?: string;
  featured?: boolean;
  price: string;
  per: string;
  start: string;
  boxStrong: string;
  boxRest: string;
  boxPrice: string;
  listTitle: string;
  list: string[];
  button: string;
  href: string;
};

export function priceCards(locale: Locale): PriceCardText[] {
  const { solo, group2, group3 } = prices;
  const zh = locale === "zh";
  const base = (key: PlanKey, param: PlanParam) => ({
    key,
    price: usd(prices[key].unit),
    per: zh ? "/ 每次投递" : "per submission",
    boxPrice: zh ? `${n} 次 ${usdShort(prices[key].minimumTotal)}` : `${usdShort(prices[key].minimumTotal)} for ${n}`,
    href: planHref(param),
  });

  if (zh) {
    const plus = "包含“单人”全部内容，另加";
    return [
      {
        ...base("solo", "solo"),
        name: "单人",
        sub: "简历投递 · 标准版",
        start: `${n} 次起投 = ${usdShort(solo.minimumTotal)}`,
        boxStrong: `${n}+`,
        boxRest: " 次投递",
        listTitle: "每次投递包括",
        list: ["按你的要求核对岗位", "由真人在雇主官网投递", "每次投递都有截图", "在学员中心可查看"],
        button: `${n} 次起投`,
      },
      {
        ...base("group2", "group-2"),
        name: "两人拼团",
        sub: `两位学员，每人 ${n} 次起`,
        flag: `两人拼团 · ${zhe(group2.discount)}`,
        featured: true,
        start: `${n} 次 = 每人 ${usdShort(group2.minimumTotal)}`,
        boxStrong: "2 位学员",
        boxRest: `，每人 ${n}+`,
        listTitle: plus,
        list: [`两人各享 ${zhe(group2.discount)}`, "同一周内付款", "队友提前停止，你的折扣不变"],
        button: "发起两人拼团",
      },
      {
        ...base("group3", "group-3"),
        name: "三人拼团",
        sub: `三位学员，每人 ${n} 次起`,
        flag: "最划算",
        start: `${n} 次 = 每人 ${usdShort(group3.minimumTotal)}`,
        boxStrong: "3 位学员",
        boxRest: `，每人 ${n}+`,
        listTitle: plus,
        list: [`三人各享 ${zhe(group3.discount)}`, "同一周内付款", "队友提前停止，你的折扣不变"],
        button: "发起三人拼团",
      },
    ];
  }

  const plus = 'Everything in "On your own", plus';
  return [
    {
      ...base("solo", "solo"),
      name: "On your own",
      sub: "Résumé submission · Standard",
      start: `Start from ${n} = ${usdShort(solo.minimumTotal)}`,
      boxStrong: `${n}+`,
      boxRest: " submissions",
      listTitle: "Every submission includes",
      list: [
        "A position checked against your requirements",
        "Submitted by a real person on the employer's site",
        "A screenshot of the submission",
        "Shown in your student portal",
      ],
      button: `Start with ${n}`,
    },
    {
      ...base("group2", "group-2"),
      name: "Join with a friend",
      sub: `Two students, each buys ${n}+`,
      flag: `Group of 2 · ${group2.discount}% off`,
      featured: true,
      start: `${n} = ${usdShort(group2.minimumTotal)} each`,
      boxStrong: "2 students",
      boxRest: `, ${n}+ each`,
      listTitle: plus,
      list: [`${group2.discount}% off for both of you`, "Both pay in the same week", "Your discount stays if your friend stops early"],
      button: "Start a group of 2",
    },
    {
      ...base("group3", "group-3"),
      name: "Group of 3",
      sub: `Three students, each buys ${n}+`,
      flag: "Best value",
      start: `${n} = ${usdShort(group3.minimumTotal)} each`,
      boxStrong: "3 students",
      boxRest: `, ${n}+ each`,
      listTitle: plus,
      list: [`${group3.discount}% off for all three`, "All pay in the same week", "Your discount stays if a friend stops early"],
      button: "Start a group of 3",
    },
  ];
}
