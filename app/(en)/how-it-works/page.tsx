import type { ReactNode } from "react";
import { PageShell } from "@/components/page-shell";
import { ArrowLink, ButtonLink, CtaBand, PageHero, PictureSlot, Section, StepNumber, cx } from "@/components/ui";
import { WhatsAppButton } from "@/components/contact-buttons";
import { config } from "@/lib/config";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/how-it-works",
  title: "How it works · SynthLink",
  description:
    "Five steps from your résumé to your first submissions: your requirement sheet, checked jobs, screenshots of every submission and a live progress link.",
});

function Step({ n, title, children, aside, mint }: { n: number; title: string; children: ReactNode; aside: ReactNode; mint?: boolean }) {
  return (
    <li className={cx("flex flex-wrap items-center gap-x-12 gap-y-7 rounded-band border p-[clamp(22px,4vw,40px)]", mint ? "border-mint-line bg-mint" : "border-line")}>
      <div className="flex min-w-0 flex-[999_1_380px] flex-col gap-3.5">
        <StepNumber n={n} size={44} />
        <h2 className="text-[clamp(24px,2.6vw,30px)] font-bold tracking-[-0.025em]">
          <span className="sr-only">Step {n}: </span>
          {title}
        </h2>
        {children}
      </div>
      {aside}
    </li>
  );
}

const p = "text-[17px] leading-[1.6] text-text-2";
const ul = "m-0 list-disc pl-5 text-[17px] leading-[1.75] text-text-2";
const slot = "aspect-[4/3] min-w-0 flex-[1_1_360px] rounded-[18px]";

export default function HowItWorksPage() {
  const lead = config.startTimeline
    ? `Five steps. Submissions start ${config.startTimeline.charAt(0).toLowerCase()}${config.startTimeline.slice(1)} after your requirement sheet is confirmed, and you can see every step as it happens.`
    : "Five steps, and you can see every step as it happens.";

  return (
    <PageShell current="how" jsonLd={[breadcrumbLd([{ name: "How it works", path: "/how-it-works" }])]}>
      <PageHero eyebrow="How it works" title="From your résumé to your first submissions" lead={lead} />

      <Section className="pt-6 pb-16">
        <ol className="mx-auto m-0 flex max-w-[1160px] list-none flex-col gap-7 p-0">
          <Step n={1} title="Send your résumé and requirements" aside={<PictureSlot label="Information sheet screenshot" className={slot} />}>
            <p className={p}>Fill in one short information sheet. What we ask for:</p>
            <ul className={ul}>
              <li>Your résumé (PDF or Word)</li>
              <li>Target roles, cities and job type</li>
              <li>Visa status and start date</li>
              <li>Companies to leave out and your salary minimum</li>
            </ul>
          </Step>
          <Step
            n={2}
            title="We write your requirement sheet"
            aside={
              <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-2.5 rounded-[18px] border border-line bg-off-white p-[22px] text-[15px]">
                <p className="font-heading text-base font-bold">Requirement sheet · test student</p>
                <dl className="m-0 flex flex-col gap-2.5">
                  {[
                    ["Titles", "Data Analyst, Business Analyst"],
                    ["Cities", "New York, Chicago, Remote"],
                    ["Years asked", "Up to 2"],
                    ["Visa", "F-1 OPT, open to international"],
                    ["Leave out", "Company A and its subsidiaries"],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-3 border-t border-line pt-2.5">
                      <dt className="text-stone">{k}</dt>
                      <dd className="m-0 text-right">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            }
          >
            <p className={p}>
              Every requirement becomes a rule we check on every job. You confirm the sheet before we start, and you can change it at any
              time.
            </p>
          </Step>
          <Step n={3} title="We find and check" aside={<PictureSlot label="Checked job list screenshot" className={slot} />}>
            <p className={p}>
              We read each job description in full and check it against your sheet: title, location, years, degree, excluded companies,
              salary and, in Premium, whether the role is open to international students and when it was posted. We submit only to jobs
              that match your sheet.
            </p>
            <ArrowLink href="/services#checks" className="self-start">
              See the nine checks →
            </ArrowLink>
          </Step>
          <Step n={4} title="We submit and refer" aside={<PictureSlot label="Submission screenshot" className={slot} />}>
            <p className={p}>
              A person finishes each application on the employer&apos;s own website and takes a screenshot at submission. For referrals, we
              message employees about the exact role and count a referral only when one agrees.
            </p>
          </Step>
          <Step n={5} mint title="You stay updated" aside={<PictureSlot label="Live progress link screenshot" className={slot} bg="bg-white" />}>
            <ul className={ul}>
              <li>A live progress link, no login needed</li>
              <li>Interview invitations and assessments passed on the same day</li>
              <li>A daily list of new positions in Premium</li>
              <li>Chat with us on WhatsApp or WeChat at any time</li>
            </ul>
          </Step>
        </ol>
      </Section>

      <CtaBand tone="dark" title="Start with 5 free sample positions" text="See how we match before you choose a package.">
        <ButtonLink href="/contact#start" variant="light">
          Get 5 free positions
        </ButtonLink>
        <WhatsAppButton variant="darkOutline" />
      </CtaBand>
    </PageShell>
  );
}
