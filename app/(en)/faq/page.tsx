import { PageShell } from "@/components/page-shell";
import { ButtonLink, CtaBand, PageHero, Section } from "@/components/ui";
import { ChatButtons } from "@/components/contact-buttons";
import { FaqList } from "@/components/faq-list";
import { faqGroups } from "@/content/faq";
import { breadcrumbLd, faqLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/faq",
  title: "FAQ · Common questions · SynthLink",
  description:
    "Answers on how SynthLink works: who submits, how referrals are charged, F-1 OPT and STEM OPT, payment by card, WeChat Pay or Alipay, refunds and privacy.",
});

export default function FaqPage() {
  const groups = faqGroups();
  return (
    <PageShell
      current="faq"
      jsonLd={[breadcrumbLd([{ name: "FAQ", path: "/faq" }]), faqLd(groups.flatMap((g) => g.items.map((i) => ({ q: i.q, a: i.a }))))]}
    >
      <PageHero id="faq" eyebrow="Questions and answers" title="Common questions" lead="Can't find yours? Ask us on WhatsApp or WeChat." />

      <Section className="pt-4 pb-[72px]">
        <div className="mx-auto flex max-w-[1160px] flex-wrap items-start gap-x-14 gap-y-8">
          <nav aria-label="Topics" className="flex flex-[1_1_220px] flex-wrap content-start gap-2 lg2:sticky lg2:top-[96px]">
            {groups.map((g) => (
              <a key={g.id} href={`#${g.id}`} className="flex min-h-[44px] items-center rounded-pill border border-line px-4 font-medium text-ink no-underline hover:border-green hover:text-green">
                {g.title}
              </a>
            ))}
          </nav>
          <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-9">
            {groups.map((g) => (
              <div key={g.id} id={g.id} className="flex scroll-mt-24 flex-col gap-2.5">
                <h2 className="mb-1.5 text-2xl font-bold">{g.title}</h2>
                <FaqList items={g.items} />
              </div>
            ))}
          </div>
        </div>
      </Section>

      <CtaBand
        tone="mint"
        title="Still have questions? Message us."
        text="We reply in English or Chinese."
        className="pb-[88px]"
        titleClass="text-[clamp(26px,3.2vw,34px)] tracking-[-0.03em]"
        padding="p-[clamp(28px,5vw,48px)]"
      >
        <ChatButtons fallback={<ButtonLink href="/contact">Contact us</ButtonLink>} />
      </CtaBand>
    </PageShell>
  );
}
