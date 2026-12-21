import { PageShell } from "@/components/page-shell";
import { LegalPage } from "@/components/legal-page";
import { refundPolicyDate } from "@/content/legal";
import { config } from "@/lib/config";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/refund-policy",
  title: "Refund policy · SynthLink",
  description:
    "Cancel at any time. How SynthLink refunds résumé submission, internal referral and ATS résumé services, and how to ask for a refund.",
});

export default function RefundPolicyPage() {
  const fee = config.setupFee ? ` of ${config.setupFee}` : "";
  return (
    <PageShell jsonLd={[breadcrumbLd([{ name: "Refund policy", path: "/refund-policy" }])]}>
      <LegalPage eyebrow="Legal" title="Refund policy" date={refundPolicyDate}>
        <p>You can cancel at any time.</p>
        <ul>
          <li>
            <strong>Résumé submission:</strong> we refund what you paid, minus the submissions already made (at your package&apos;s price
            per submission) and a one-time setup fee{fee}. The setup fee covers onboarding, your requirement sheet and payment costs.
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
        <h2>Example</h2>
        <p>
          You paid for 200 submissions and cancel after 50. Refund = amount paid − (50 × your price per submission) − setup fee.
        </p>
      </LegalPage>
    </PageShell>
  );
}
