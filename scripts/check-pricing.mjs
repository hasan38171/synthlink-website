#!/usr/bin/env node
/** Price maths (lib/pricing.ts) with the real config and with invented numbers. No build needed. */
import assert from "node:assert/strict";
import { discounted, levelUnit, minimumOrder, refund, toCents, usd, usdShort, zhe } from "../lib/pricing.ts";
import siteConfig from "../site.config.ts";

// the levels and the real Standard price
assert.deepEqual(siteConfig.levels.map((l) => [l.id, l.groupDiscount]), [["standard", true], ["precision", false], ["premium", false]]);
const [standard] = siteConfig.levels;
const p = siteConfig.pricing;
const unit = levelUnit(standard, "us");
assert.deepEqual([minimumOrder(p, "us"), minimumOrder(p, "hk")], [100, 50]);
assert.deepEqual([unit, discounted(unit, p.group2Discount), discounted(unit, p.group3Discount)].map(usd), ["$1.20", "$0.96", "$0.84"]);
assert.deepEqual([unit, discounted(unit, p.group2Discount), discounted(unit, p.group3Discount)].map((u) => usdShort(u * 100)), ["$120", "$96", "$84"]);

// refund: group of 3, paid for 100, stopped after 40; and one student, 200 paid, 50 made
const r = refund(84, 100, 40);
assert.deepEqual([usd(r.paid), usd(r.used), usd(r.refund)], ["$84.00", "$33.60", "$50.40"]);
assert.equal(usdShort(refund(120, 200, 50).refund), "$180");

// rounding to cents (0.99 − 15% = 0.8415 → 0.84; 0.99 − 35% = 0.6435 → 0.64), US and Hong Kong prices kept apart
const other = { ...standard, priceUsdPerSubmission: 0.99, priceUsdPerSubmissionHk: "1.15" };
assert.deepEqual([levelUnit(other, "us"), levelUnit(other, "hk"), discounted(99, 15), discounted(99, 35)], [99, 115, 84, 64]);
assert.equal(usdShort(99 * 50), "$49.50");
assert.equal(minimumOrder({ ...p, packs: { us: [300, 60, 170], hk: [40] } }, "us"), 60);

// empty or not a price → null ("Price on request")
assert.deepEqual(["", " ", 0, "abc", "12 or so", 2.5, "2.50"].map(toCents), [null, null, null, null, null, 250, 250]);
assert.deepEqual([20, 30, 15].map(zhe), ["8 折", "7 折", "8.5 折"]);
console.log("Pricing checks passed.");
