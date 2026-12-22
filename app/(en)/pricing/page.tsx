import { PageShell } from "@/components/page-shell";
import { CompareTable, compareTitle } from "@/components/compare-table";
import { PricingBlock } from "@/components/pricing-block";
import { ButtonLink, Container, CtaBand, PageHero, Section, SectionHead } from "@/components/ui";
import { WhatsAppButton } from "@/components/contact-buttons";
import { pricingTitle, refundLine } from "@/content/pricing";
import { breadcrumbLd, pageMetadata, submissionOfferLd } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/pricing",
  title: "Pricing · SynthLink",
  description: `${pricingTitle.en}, in three levels, for the US and Hong Kong. ${refundLine.en}`,
});

export default function PricingPage() {
  return (
    <PageShell current="pricing" jsonLd={[breadcrumbLd([{ name: "Pricing", path: "/pricing" }]), ...submissionOfferLd()]}>
      <PageHero eyebrow="Pricing" title={pricingTitle.en} lead="Three levels of résumé submission. Pick your market, then the level that fits." />

      <Section id="plans" label="Plans and prices" className="pt-4 pb-14">
        <PricingBlock />
      </Section>

      <Section id="compare" className="py-12">
        <Container className="flex flex-col gap-8">
          <SectionHead title={compareTitle.en} />
          <CompareTable />
        </Container>
      </Section>

      <CtaBand tone="mint" title="Start with 5 free sample positions" text="See how we match before you pay for anything.">
        <ButtonLink href="/contact#start">Get 5 free positions</ButtonLink>
        <WhatsAppButton variant="outline" />
      </CtaBand>
    </PageShell>
  );
}
