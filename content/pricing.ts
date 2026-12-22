import { config } from "@/lib/config";
import type { LevelConfig, Market } from "@/lib/config-types";
import type { Locale } from "@/lib/i18n";
import { planHref, type PlanParam } from "@/lib/lead-constants";
import { discounted, levelUnit, minimumOrder, toCents, usd, usdShort, zhe } from "@/lib/pricing";
import { levelTicks } from "./levels";

const p = config.pricing;
export const onRequest: Record<Locale, string> = { en: "Price on request", zh: "价格请咨询" };

/** The refund rule. The same words are used wherever the full rule is given. */
export const refundRule: Record<Locale, string> = {
  en: "Cancel any time. Refund = what you paid − submissions already made × the price you paid per submission. No setup or service fee. Referrals already agreed and résumés or cover letters already delivered are not refunded.",
  zh: "随时可取消。退款 = 已付金额 − 已完成投递数 × 你的单价。无开户费、无手续费。已同意的内推和已交付的简历、求职信不退。",
};

/** The short version, shown once on the pricing parts. */
export const refundLine: Record<Locale, string> = {
  en: "No setup fee. Stop any time and get back what wasn't used.",
  zh: "无开户费。随时可停，未使用部分按比例退款。",
};

export const pricingTitle: Record<Locale, string> = { en: "Pay only for submissions made", zh: "只为已完成的投递付费" };

const packList = (market: Market, or: string, comma: string) => {
  const packs = [...p.packs[market]];
  const last = packs.pop();
  return packs.length ? `${packs.join(comma)}${or}${last}` : `${last}`;
};

/** "Packs of 100, 200 or 300 submissions." */
export const packsLine = (locale: Locale, market: Market) =>
  locale === "zh" ? `套餐：${packList(market, " 或 ", "、")} 次投递。` : `Packs of ${packList(market, " or ", ", ")} submissions.`;

/** One-line price summary for the home pages, the FAQ and llms.txt (United States prices). */
export function priceSummary(locale: Locale): string {
  const zh = locale === "zh";
  const min = minimumOrder(p, "us");
  const parts: string[] = [];
  const asked: string[] = [];
  for (const l of config.levels) {
    const unit = levelUnit(l, "us");
    if (unit === null) {
      asked.push(l.name[locale]);
      continue;
    }
    parts.push(zh ? `${l.name.zh}：每次投递 ${usd(unit)}，${min} 次起` : `${l.name.en}: ${usd(unit)} per submission, from ${min}`);
    if (l.groupDiscount)
      parts.push(
        zh
          ? `两人或三人拼团享 ${zhe(p.group2Discount)}或 ${zhe(p.group3Discount)}`
          : `groups of 2 or 3 save ${p.group2Discount}% or ${p.group3Discount}%`,
      );
  }
  if (asked.length) parts.push(zh ? `${asked.join("、")}：${onRequest.zh}` : `${asked.join(", ")}: price on request`);
  return parts.join(" · ");
}

export type LevelCardText = {
  id: LevelConfig["id"];
  name: string;
  line: string;
  badge?: string;
  /** null = price on request */
  price: string | null;
  priceRest: string;
  ticks: string[];
  button: string;
  href: string;
};

export function levelCards(locale: Locale, market: Market): LevelCardText[] {
  const zh = locale === "zh";
  const min = minimumOrder(p, market);
  return config.levels.map((l) => {
    const unit = levelUnit(l, market);
    return {
      id: l.id,
      name: l.name[locale],
      line: l.line[locale],
      badge: l.id === "premium" ? (zh ? "面向国际学生" : "For international students") : undefined,
      price: unit === null ? null : usd(unit),
      priceRest: unit === null ? "" : zh ? `/ 每次投递 · ${min} 次共 ${usdShort(unit * min)}` : `per submission · ${min} for ${usdShort(unit * min)}`,
      ticks: levelTicks[l.id][locale],
      button: unit === null ? (zh ? "咨询价格" : "Ask for the price") : zh ? `${min} 次起投` : `Start with ${min}`,
      href: planHref(l.id, market),
    };
  });
}

export type FriendsText = { id: string; title: string; text: string; button: string; href: string };

/** "Apply with friends": one entry per level that has a group discount and a price in this market. */
export function friends(locale: Locale, market: Market): FriendsText[] {
  const min = minimumOrder(p, market);
  return config.levels.flatMap((l) => {
    const unit = levelUnit(l, market);
    if (!l.groupDiscount || unit === null) return [];
    const two = usd(discounted(unit, p.group2Discount));
    const three = usd(discounted(unit, p.group3Discount));
    return locale === "zh"
      ? {
          id: l.id,
          title: `和朋友一起投 · ${l.name.zh}`,
          text: `2 位学员：各享 ${zhe(p.group2Discount)}（每次投递 ${two}）· 3 位学员：各享 ${zhe(p.group3Discount)}（${three}）· 每人 ${min} 次起，同一周内付款 · 队友提前停止，你的折扣不变。`,
          button: "发起拼团",
          href: planHref("group", market),
        }
      : {
          id: l.id,
          title: `Apply with friends · ${l.name.en}`,
          text: `2 students: ${p.group2Discount}% off each (${two} per submission) · 3 students: ${p.group3Discount}% off each (${three}) · each buys ${min}+, all pay in the same week · your discount stays if a friend stops early.`,
          button: "Start a group",
          href: planHref("group", market),
        };
  });
}

export type ExtraText = { id: string; title: string; text: string; rows: Array<{ label: string; price: string }>; button: string; href: string };

/** Internal referral, Fresh Combo and the add-ons. */
export function extras(locale: Locale): ExtraText[] {
  const zh = locale === "zh";
  const x = p.extras;
  const price = (v: number | string) => {
    const c = toCents(v);
    return c === null ? onRequest[locale] : usdShort(c);
  };
  const card = (id: PlanParam, title: string, text: string, rows: ExtraText["rows"]): ExtraText => ({
    id,
    title,
    text,
    rows,
    button: rows.every((r) => r.price === onRequest[locale]) ? (zh ? "咨询价格" : "Ask for the price") : zh ? "开始咨询" : "Get started",
    href: planHref(id),
  });
  return [
    card(
      "referral",
      zh ? "员工内推" : "Internal referral",
      zh ? "员工同意内推后才收费。针对你投递的岗位，向该公司员工发送个性化消息。" : "You pay only when the employee agrees to refer. A personal message to employees about the exact role you applied for.",
      [{ label: zh ? "每个已同意的内推" : "Each agreed referral", price: price(x.referral) }],
    ),
    card(
      "combo",
      "Fresh Combo",
      zh ? "投递与已同意的内推，组合成一个套餐。" : "Submissions and agreed referrals together in one pack.",
      x.freshCombo.map((c) => ({
        label: zh ? `${c.submissions} 次投递 + ${c.referrals} 个已同意内推` : `${c.submissions} submissions + ${c.referrals} agreed referrals`,
        price: price(c.priceUsd),
      })),
    ),
    card(
      "documents",
      zh ? "ATS 简历与求职信" : "ATS résumé and cover letter",
      zh ? "按每个岗位定制，保留你的版式，只写真实经历。" : "Tailored to each job in your own layout, using only true facts.",
      [
        { label: zh ? "ATS 简历，每个岗位" : "ATS résumé, per job", price: price(x.atsResume) },
        { label: zh ? "求职信，每个岗位" : "Cover letter, per job", price: price(x.coverLetter) },
      ],
    ),
  ];
}
