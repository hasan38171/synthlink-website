import { PageShell } from "@/components/page-shell";
import { LegalPage } from "@/components/legal-page";
import { refundPolicyDate } from "@/content/legal";
import { refundRule } from "@/content/pricing";
import { config } from "@/lib/config";
import { levelUnit, minimumOrder, refund, usd, usdShort } from "@/lib/pricing";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/refund-policy",
  title: "Refund policy · SynthLink",
  description:
    "Cancel at any time. How SynthLink refunds résumé submission, internal referral and ATS résumé services, and how to ask for a refund.",
});

export default function RefundPolicyPage() {
  const { group2Discount, group3Discount } = config.pricing;
  const minimum = minimumOrder(config.pricing, "us");
  // worked example with the first level that has a price
  const unit = config.levels.map((l) => levelUnit(l, "us")).find((u) => u !== null) ?? null;
  const ex = unit === null ? null : refund(unit, minimum * 2, Math.round(minimum / 2));
  const groupLevels = config.levels.filter((l) => l.groupDiscount).map((l) => l.name.en).join(" and ");
  return (
    <PageShell jsonLd={[breadcrumbLd([{ name: "Refund policy", path: "/refund-policy" }])]}>
      <LegalPage eyebrow="Legal" title="Refund policy" date={refundPolicyDate}>
        <p>{refundRule.en}</p>
        <ul>
          <li>
            <strong>Résumé submission:</strong> every submission you paid for that we have not made is refunded at the price you paid.
          </li>
          <li>
            <strong>Internal referral:</strong> referrals that employees already agreed to give are not refunded; the unused part is
            refunded the same way.
          </li>
          <li>
            <strong>ATS résumés and cover letters:</strong> not refundable once delivered, because you keep them.
          </li>
          <li>
            <strong>The 5 free sample positions</strong> are free.
          </li>
        </ul>
        <p>
          To ask for a refund, message us on WhatsApp or WeChat
          {config.email ? (
            <>
              , or email <a href={`mailto:${config.email}`}>{config.email}</a>
            </>
          ) : null}
          . Refunds go back to the card, WeChat Pay or Alipay account you paid with{config.refundTime ? `, within ${config.refundTime}` : ""}.
        </p>
        {ex ? (
          <>
        <h2>Example</h2>
        <p>
          You paid for {ex.bought} submissions at {usd(ex.unit)} ({usdShort(ex.paid)}) and cancel after {ex.made}. Refund = {usdShort(ex.paid)} −{" "}
          {ex.made} × {usd(ex.unit)} = {usdShort(ex.refund)}.
        </p>
          </>
        ) : null}
        <h2>Group buy</h2>
        <p>
          {groupLevels}: groups of 2 save {group2Discount}% and groups of 3 save {group3Discount}%. Each member buys at least {minimum} submissions, and all
          members pay within the same 7 days. The discount stays for everyone if a member later stops. Refunds use the price you paid.
        </p>
      </LegalPage>
    </PageShell>
  );
}
