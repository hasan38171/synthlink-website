import { PageShell } from "@/components/page-shell";
import { ButtonLink, Container, Section, SectionHead, StepNumber } from "@/components/ui";
import { WhatsAppButton } from "@/components/contact-buttons";
import { PartnerSection } from "@/components/partner-section";
import { config } from "@/lib/config";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/agencies",
  title: "For study-abroad and career agencies · SynthLink",
  description:
    "Your students' job search, run by our team: matching, submissions, referrals and a student portal for each student, with no SynthLink name on it.",
});

const steps = [
  ["Send us the student", "Résumé, requirements and the package you sold."],
  ["We confirm the sheet", "Every requirement becomes a rule, confirmed with you first."],
  ["We match, submit and refer", "A screenshot for each submission; referrals counted when agreed."],
  ["You follow every student", "Each student's portal shows every position and its status."],
];

const benefits = [
  ["A student portal for each student", "Every position, company and status against the package, with no SynthLink name on it."],
  ["Unbranded pages", "No SynthLink name on what your students see. You stay their adviser."],
  ["A screenshot for each submission", "So you can answer any student question with proof."],
  ["Referrals charged when agreed", "You pay for referrals employees agreed to give, not for messages sent."],
];

export default function AgenciesPage() {
  return (
    <PageShell current="agencies" jsonLd={[breadcrumbLd([{ name: "For agencies", path: "/agencies" }])]}>
      <Section id="top" className="pt-[clamp(28px,4vw,40px)]">
        <Container className="on-dark flex flex-col items-center gap-5 rounded-band bg-deep-green p-[clamp(32px,6vw,72px)] text-center text-white">
          <span className="rounded-pill border border-footer-line px-4 py-2 text-sm font-semibold text-light-green">For study-abroad and career agencies</span>
          <h1 className="max-w-[900px] text-h1page font-extrabold text-balance">Your students&apos; job search, run by our team</h1>
          <p className="max-w-[700px] text-lead text-footer-text">
            You bring the student and their requirements. We do the matching, submissions, referrals and a student portal for each student,
            with no SynthLink name on it.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <ButtonLink href="#partner-form" variant="light" className="px-7">
              Become a partner
            </ButtonLink>
            <WhatsAppButton variant="darkOutline" className="px-6" />
          </div>
        </Container>
      </Section>

      <Section className="pt-20 pb-12">
        <Container className="flex flex-col gap-8">
          <SectionHead title="How a partnership works" />
          <ol className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))] gap-4 p-0">
            {steps.map(([title, text], i) => (
              <li key={title} className="flex flex-col gap-2.5 rounded-[20px] bg-off-white p-6">
                <StepNumber n={i + 1} />
                <strong className="text-lg">{title}</strong>
                <span className="text-base leading-[1.55] text-text-2">{text}</span>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Section className="py-12">
        <Container className="flex flex-col gap-8">
          <SectionHead title="What partners get" />
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-4">
            {benefits.map(([title, text]) => (
              <article key={title} className="flex flex-col gap-2.5 rounded-card border border-line p-[26px]">
                <h3 className="text-xl font-bold">{title}</h3>
                <p className="text-base leading-[1.55] text-text-2">{text}</p>
              </article>
            ))}
          </div>
          <p className="text-center text-[15px] text-stone">
            Partner prices depend on volume and market.
            {config.partnerTermsUrl ? (
              <>
                {" "}
                <a href={config.partnerTermsUrl} target="_blank" rel="noopener noreferrer">
                  Read the partner terms
                </a>
                .
              </>
            ) : null}
          </p>
        </Container>
      </Section>

      <PartnerSection />
    </PageShell>
  );
}
