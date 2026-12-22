#!/usr/bin/env node
/** Price maths (lib/pricing.ts) with the real config and with invented numbers. No build needed. */
import assert from "node:assert/strict";
import { planPrices, premiumUnit, refund, usd, usdShort, zhe } from "../lib/pricing.ts";
import siteConfig from "../site.config.ts";

const real = planPrices(siteConfig.pricing);
assert.deepEqual([real.solo, real.group2, real.group3].map((p) => usd(p.unit)), ["$1.20", "$0.96", "$0.84"]);
assert.deepEqual([real.solo, real.group2, real.group3].map((p) => usdShort(p.minimumTotal)), ["$120", "$96", "$84"]);

// refund: group of 3, paid for 100, stopped after 40; and one student, 200 paid, 50 made
const r = refund(real.group3.unit, 100, 40);
assert.deepEqual([usd(r.paid), usd(r.used), usd(r.refund)], ["$84.00", "$33.60", "$50.40"]);
assert.equal(usdShort(refund(real.solo.unit, 200, 50).refund), "$180");

// every price follows the config, rounded to cents (0.99 − 15% = 0.8415 → 0.84; 0.99 − 35% = 0.6435 → 0.64)
const other = planPrices({ perSubmission: 0.99, minimum: 50, group2Discount: 15, group3Discount: 35, premiumPerSubmission: "" });
assert.deepEqual([other.solo.unit, other.group2.unit, other.group3.unit], [99, 84, 64]);
assert.deepEqual([other.solo.minimumTotal, other.group2.minimumTotal, other.group3.minimumTotal], [4950, 4200, 3200]);
assert.equal(usdShort(other.solo.minimumTotal), "$49.50");
for (const dollars of [1.1, 1.15, 2.35, 4.35]) assert.equal(planPrices({ ...siteConfig.pricing, perSubmission: dollars }).solo.unit, Number((dollars * 100).toFixed(0)));

// Premium: empty or not a price → null ("Price on request")
const premium = (premiumPerSubmission) => premiumUnit({ ...siteConfig.pricing, premiumPerSubmission });
assert.deepEqual(["", " ", 0, "abc", 2.5, "2.50"].map(premium), [null, null, null, null, 250, 250]);

assert.deepEqual([20, 30, 15].map(zhe), ["8 折", "7 折", "8.5 折"]);
console.log("Pricing checks passed.");
