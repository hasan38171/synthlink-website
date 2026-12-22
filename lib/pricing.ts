import type { LevelConfig, Market, PricingConfig } from "./config-types";

/**
 * Price maths. Everything on the site comes from `levels` and `pricing` in site.config.ts and is
 * calculated here, in whole cents, so no page ever shows a rounding error.
 * (No "@/" imports: the check scripts load this file directly in Node.)
 */

/** Config price in dollars → cents; null when it is empty or not a price ("Price on request"). */
export function toCents(value: number | string): number | null {
  const n = typeof value === "number" ? value : Number(value.trim() || Number.NaN);
  return Number.isFinite(n) && n > 0 ? Math.round(n * 100) : null;
}

/** Price of one submission in cents, or null. */
export const levelUnit = (level: LevelConfig, market: Market) => toCents(market === "hk" ? level.priceUsdPerSubmissionHk : level.priceUsdPerSubmission);

/** Smallest pack of a market: the smallest order. */
export const minimumOrder = (p: PricingConfig, market: Market) => Math.min(...p.packs[market]);

export const discounted = (unit: number, percent: number) => Math.round((unit * (100 - percent)) / 100);

/** Refund = what was paid − submissions made × the price paid per submission. */
export function refund(unit: number, bought: number, made: number) {
  const paid = unit * bought;
  const used = unit * made;
  return { bought, made, unit, paid, used, refund: paid - used };
}

/** 120 → "$1.20" */
export const usd = (c: number) => `$${(c / 100).toFixed(2)}`;

/** 12000 → "$120", 9650 → "$96.50" */
export const usdShort = (c: number) => (c % 100 === 0 ? `$${c / 100}` : usd(c));

/** 20 (% off) → "8 折", 15 → "8.5 折" */
export const zhe = (discount: number) => `${Number(((100 - discount) / 10).toFixed(1))} 折`;
