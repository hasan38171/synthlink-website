import type { PricingConfig } from "./config-types";

/**
 * Price maths. Everything on the site comes from `pricing` in site.config.ts and is
 * calculated here, in whole cents, so no page ever shows a rounding error.
 * (No "@/" imports: scripts/check-pricing.mjs loads this file directly in Node.)
 */
export type PlanKey = "solo" | "group2" | "group3";

export type PlanPrice = {
  key: PlanKey;
  students: number;
  discount: number;
  /** Price of one submission, in cents, rounded. */
  unit: number;
  /** Price of the minimum order for one student, in cents. */
  minimumTotal: number;
};

const cents = (dollars: number) => Math.round(dollars * 100);

export function planPrices(p: PricingConfig): Record<PlanKey, PlanPrice> {
  const plan = (key: PlanKey, students: number, discount: number): PlanPrice => {
    const unit = Math.round((cents(p.perSubmission) * (100 - discount)) / 100);
    return { key, students, discount, unit, minimumTotal: unit * p.minimum };
  };
  return {
    solo: plan("solo", 1, 0),
    group2: plan("group2", 2, p.group2Discount),
    group3: plan("group3", 3, p.group3Discount),
  };
}

/** Refund = what was paid − submissions made × the price paid per submission. */
export function refund(unit: number, bought: number, made: number) {
  const paid = unit * bought;
  const used = unit * made;
  return { bought, made, unit, paid, used, refund: paid - used };
}

/** Premium price per submission in cents, or null when it is not set ("Price on request"). */
export function premiumUnit(p: PricingConfig): number | null {
  const n = typeof p.premiumPerSubmission === "number" ? p.premiumPerSubmission : Number.parseFloat(p.premiumPerSubmission);
  return Number.isFinite(n) && n > 0 ? cents(n) : null;
}

/** 120 → "$1.20" */
export const usd = (c: number) => `$${(c / 100).toFixed(2)}`;

/** 12000 → "$120", 9650 → "$96.50" */
export const usdShort = (c: number) => (c % 100 === 0 ? `$${c / 100}` : usd(c));

/** 20 (% off) → "8 折", 15 → "8.5 折" */
export const zhe = (discount: number) => `${Number(((100 - discount) / 10).toFixed(1))} 折`;
