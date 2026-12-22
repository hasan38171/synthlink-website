import { PageShell } from "@/components/page-shell";
import { ServiceMap } from "@/components/service-map";
import { ArrowLink, ButtonLink, Container, PageHero, Section, SectionHead, cx } from "@/components/ui";
import { CheckIcon } from "@/components/icons";
import { ChatButtons, WhatsAppButton } from "@/components/contact-buttons";
import { HoursCalculator } from "@/components/hours-calculator";
import { services } from "@/content/services";
import { priceSummary, refundRule } from "@/content/pricing";
import { breadcrumbLd, pageMetadata, serviceLd } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/services",
  title: "Services and packages · SynthLink",
  description:
    "Résumé submission, internal referrals, ATS résumés and cover letters. See exactly how each service is counted, and the nine checks on every job.",
});

const checks: Array<[string, boolean]> = [
  ["Titles, location and job type", false],
  ["Duties matched to your résumé", false],
  ["Years of experience and degree", false],
  ["Excluded companies and subsidiaries", false],
  ["Salary minimum and language", false],
  ["Open to international students", true],
  ["Direct employers only", true],
  ["One role per company", true],
  ["Posted in the last 24–48 hours", true],
];

const compare: Array<[string, boolean]> = [
  ["Positions matched to your sheet", true],
  ["Five core checks", true],
  ["Screenshot of every submission, student portal", true],
  ["Open to international students", false],
  ["Direct employers, one role per company", false],
  ["Posted in the last 24–48 hours, daily list", false],
];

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
        eyebrow="Services and packages"
        title="Every service, and exactly how it is counted"
        lead="Choose one service or combine them. You pay for what was done: submissions made, referrals agreed, résumés written."
        className="pb-10"
      >
        <div className="flex flex-wrap justify-center gap-3">
          <ButtonLink href="/contact#start" className="px-7">
            Get a quote
          </ButtonLink>
          <WhatsAppButton variant="outline" className="px-6" />
        </div>
      </PageHero>

      <Section id="map" className="pt-2 pb-14">
        <Container>
          <ServiceMap />
        </Container>
      </Section>

      <Section id="services" className="pt-6 pb-16">
        <Container className="grid grid-cols-[repeat(auto-fit,minmax(min(380px,100%),1fr))] gap-5">
          {services.map((s) => (
            <article
              key={s.id}
              id={s.id}
              className={cx("flex flex-col gap-3.5 rounded-card p-7", s.featured ? "border-2 border-green" : "border border-line")}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-2xl font-bold tracking-[-0.02em]">{s.name}</h2>
                <span
                  className={cx(
                    "rounded-pill px-3 py-1.5 text-sm",
                    s.featured ? "bg-mint font-semibold text-green-hover" : "border border-line bg-off-white text-stone",
                  )}
                >
                  {s.counted}
                </span>
              </div>
              <ul className="m-0 list-disc pl-5 text-[17px] leading-[1.75] text-text-2">
                {s.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </article>
          ))}
        </Container>
      </Section>

      <Section id="checks" className="bg-off-white py-16">
        <Container className="flex flex-col gap-8">
          <SectionHead
            title="The nine checks"
            sub="Every job is read in full before we apply. Five checks come with every package; four more come with Premium."
          />
          <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-3 p-0">
            {checks.map(([label, premium]) => (
              <li
                key={label}
                className={cx("flex items-center gap-3 rounded-2xl border bg-white px-5 py-[18px] text-[17px]", premium ? "border-mint-line" : "border-line")}
              >
                <CheckIcon size={20} />
                <strong className="font-semibold">{label}</strong>
                {premium ? (
                  <span className="ml-auto rounded-pill bg-mint px-2.5 py-1 text-xs font-bold text-green-hover">PREMIUM</span>
                ) : null}
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section id="packages" className="pt-[72px] pb-12">
        <div className="mx-auto flex max-w-[1000px] flex-col gap-7">
          <SectionHead title="Standard or Premium?" sub="Premium suits students who need sponsorship-friendly, fresh roles." />
          <div className="overflow-x-auto rounded-card border border-line" tabIndex={0} role="region" aria-label="Standard or Premium">
            <table className="w-full min-w-[340px] border-collapse text-base">
              <thead>
                <tr className="text-left">
                  <td className="border-b border-line px-[22px] py-[18px]" />
                  <th scope="col" className="border-b border-line px-[22px] py-[18px] text-center font-heading">
                    Standard
                  </th>
                  <th scope="col" className="border-b border-mint-line bg-mint px-[22px] py-[18px] text-center font-heading text-green-hover">
                    Premium
                  </th>
                </tr>
              </thead>
              <tbody>
                {compare.map(([label, standard], i) => {
                  const last = i === compare.length - 1;
                  return (
                    <tr key={label}>
                      <th scope="row" className={cx("px-[22px] py-[15px] text-left font-normal", !last && "border-b border-line-soft")}>
                        {label}
                      </th>
                      <td className={cx("px-[22px] py-[15px] text-center", !last && "border-b border-line-soft", standard ? "font-bold text-green" : "text-stone-light")}>
                        {standard ? "Yes" : <span aria-label="No">—</span>}
                      </td>
                      <td className={cx("bg-mint-soft px-[22px] py-[15px] text-center font-bold text-green", !last && "border-b border-mint-line-soft")}>Yes</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="text-center text-[15px] leading-normal text-stone">
            {priceSummary.en}. Pay by card, WeChat Pay or Alipay. {refundRule.en} No service can honestly guarantee interviews or offers,
            and we don&apos;t.
          </p>
          <ArrowLink href="/pricing" className="self-center">
            See pricing →
          </ArrowLink>
        </div>
      </Section>

      <Section className="py-12">
        <div className="mx-auto flex max-w-[1000px] flex-wrap items-center gap-8 rounded-band border border-line p-[clamp(24px,4vw,40px)]">
          <HoursCalculator />
        </div>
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
