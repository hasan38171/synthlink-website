import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { ArrowLink, ButtonLink, Container, PageHero, Section, SectionHead } from "@/components/ui";
import { ChatButtons } from "@/components/contact-buttons";
import { CompareTable, compareTitle } from "@/components/compare-table";
import { ExtraCards, LevelCards } from "@/components/level-cards";
import { refundLine } from "@/content/pricing";
import { services } from "@/content/services";
import { breadcrumbLd, pageMetadata, serviceLd } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/services",
  title: "Services and levels · SynthLink",
  description:
    "Résumé submission in three levels: Standard, Precision and Premium. Plus internal referrals, Fresh Combo, ATS résumés and cover letters.",
});

export default function ServicesPage() {
  return (
    <PageShell
      current="services"
      jsonLd={[
        breadcrumbLd([{ name: "Services", path: "/services" }]),
        ...services.map((s) => serviceLd({ name: s.name, description: s.summary, counted: s.counted })),
      ]}
    >
      <PageHero
        eyebrow="Services"
        title="Three levels of résumé submission"
        lead="Choose how closely we match each job; you pay only for what was done."
        className="pb-10"
      />

      <Section id="services" label="The three levels" className="pt-2 pb-12">
        <Container className="flex flex-col items-center gap-4">
          <LevelCards />
          <ArrowLink href="/pricing">See pricing for the US and Hong Kong →</ArrowLink>
        </Container>
      </Section>

      <Section id="compare" className="py-12">
        <Container className="flex flex-col gap-8">
          <SectionHead title={compareTitle.en} />
          <CompareTable />
        </Container>
      </Section>

      <Section id="more" className="py-12">
        <Container className="flex flex-col gap-8">
          <SectionHead title="Referrals and documents" />
          <ExtraCards />
          <p className="text-center text-base leading-normal text-stone">
            Pay by card, WeChat Pay or Alipay. {refundLine.en} <Link href="/refund-policy">Refund policy →</Link>
          </p>
        </Container>
      </Section>

      <Section id="start" className="pt-12 pb-[88px]">
        <Container className="flex flex-wrap items-center justify-between gap-x-10 gap-y-6 rounded-band bg-mint p-[clamp(28px,5vw,56px)]">
          <div className="flex min-w-0 flex-[999_1_420px] flex-col gap-2.5">
            <h2 className="text-band font-extrabold">Get a quote in one message</h2>
            <p className="text-lg text-text-2">Tell us your market, target roles and how many applications you want.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ChatButtons fallback={<ButtonLink href="/contact#start">Get a quote</ButtonLink>} />
          </div>
        </Container>
      </Section>
    </PageShell>
  );
}
