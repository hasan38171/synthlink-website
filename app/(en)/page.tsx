import type { ComponentProps } from "react";
import Image from "next/image";
import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { ArrowLink, ButtonLink, Container, Section, SectionHead, PictureSlot, StepNumber, cx } from "@/components/ui";
import { CheckIcon, CrossIcon, DocIcon, PeopleIcon, SendIcon, WhatsAppIcon } from "@/components/icons";
import { CountersRow, LogoStrip, ResultCard } from "@/components/results";
import { CompareTable } from "@/components/compare-table";
import { FlowChips } from "@/components/flow-chips";
import { WeChatButton } from "@/components/contact-buttons";
import { StepCard } from "@/components/step-card";
import { FaqList } from "@/components/faq-list";
import { priceSummary } from "@/content/pricing";
import { cases } from "@/content/results";
import { homeFaq } from "@/content/faq";
import { config, hasWechat, joinParts, whatsappUrl, SITE_URL } from "@/lib/config";
import { faqLd, pageMetadata, websiteLd } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/",
  title: "SynthLink · Real people apply for you | US and Hong Kong",
  description:
    "Résumé submission and internal referrals for international students in the US and Hong Kong. Every job checked, every submission screenshotted.",
  languages: { en: SITE_URL, "zh-Hans": `${SITE_URL}/zh`, "x-default": SITE_URL },
});

type Step = { title: string; text: string; flow?: ComponentProps<typeof FlowChips> };

const steps: Step[] = [
  { title: "Send your résumé", text: "Your résumé, your requirements and the package you choose." },
  { title: "We write your requirement sheet", text: "Every requirement becomes a rule we check." },
  {
    title: "We find and check",
    text: "Each position is read in full and checked against your rules.",
    flow: { items: ["Search", "Read the full description", "Fits you"] },
  },
  {
    title: "We submit and refer",
    text: "A screenshot for each submission; referrals only from real replies.",
    flow: { items: ["New position", "Team applies on employer's site", "Screenshot saved"] },
  },
  { title: "You stay updated", text: "Your student portal, interview emails passed on the same day, daily lists." },
];

const packages = [
  { name: "Standard", text: "Positions matched to your sheet, core checks, a screenshot for each, student portal." },
  {
    name: "Premium",
    featured: true,
    text: "Standard plus open-to-international checks, direct employers, one role per company, posted in the last 24–48 hours.",
  },
  { name: "Internal referral", text: "A personal message to employees about the role you applied for, counted only when agreed." },
  { name: "ATS résumé + cover letter", text: "Tailored to each job in your own layout, with a letter written per role." },
];

export default function HomePage() {
  const wa = whatsappUrl();
  const faq = homeFaq();

  return (
    <PageShell current="home" jsonLd={[websiteLd(), faqLd(faq.map((f) => ({ q: f.q, a: f.a })))]}>
      {/* Hero */}
      <Section id="top" className="pt-[clamp(48px,7vw,88px)] pb-[clamp(48px,6vw,80px)]">
        <div className="mx-auto grid max-w-container items-center gap-x-14 gap-y-12 lg2:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <div className="mx-auto flex max-w-[960px] flex-col items-center gap-[22px] text-center lg2:mx-0 lg2:items-start lg2:text-left">
          <span className="rounded-pill border border-mint-line bg-mint px-4 py-2 text-sm font-semibold text-green-hover">
            Résumé submission · Internal referrals · US and Hong Kong
          </span>
          <h1 className="text-h1 font-extrabold text-balance lg2:text-[clamp(44px,4.7vw,60px)]">
            Land interviews faster with <span className="mark-highlight">real people</span> applying for you
          </h1>
          <p className="max-w-[720px] text-lead text-pretty text-stone">
            Our team checks every job against your written requirements, applies on the employer&apos;s own website, and keeps a
            screenshot of every submission. Referrals are charged only when an employee agrees.
          </p>
          <div className="flex flex-wrap justify-center gap-3 lg2:justify-start">
            <ButtonLink href="/contact#start" className="px-7">
              Get 5 free positions
            </ButtonLink>
            {config.studentLoginUrl ? (
              <ButtonLink href={config.studentLoginUrl} variant="outline" className="px-6">
                Student log in
              </ButtonLink>
            ) : null}
            {wa ? (
              <ButtonLink href={wa} variant="outline" className="px-6">
                <WhatsAppIcon size={20} />
                Chat on WhatsApp
              </ButtonLink>
            ) : null}
          </div>
          <ul className="m-0 flex list-none flex-wrap justify-center gap-x-[22px] gap-y-2 p-0 text-[15px] text-stone lg2:justify-start">
            {["Real people apply", "A screenshot for every submission", "Referrals charged only when agreed"].map((t) => (
              <li key={t} className="flex items-center gap-1.5">
                <CheckIcon />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="mx-auto w-full max-w-[620px] min-w-0 pr-3 lg2:max-w-none">
          <StepCard />
        </div>
      </div>
      </Section>

      <LogoStrip
        title="Our students received referrals and interviews at"
        note={
          <>
            Logos show where students were referred or interviewed, not endorsements.{" "}
            <Link href="/wall-of-wins">
              See the Wall of Wins →
            </Link>
          </>
        }
      />

      {/* What is SynthLink */}
      <Section id="what" label="What is SynthLink" className="bg-off-white py-16">
        <Container className="flex flex-wrap items-start gap-x-12 gap-y-6">
          <h2 className="flex-[1_1_280px] text-[clamp(28px,3.4vw,36px)] font-extrabold tracking-[-0.025em]">What is SynthLink?</h2>
          <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-3">
            <p className="text-[19px] leading-[1.65] text-pretty">
              SynthLink is a job application and internal referral service for international students looking for internships and
              graduate jobs in the United States and Hong Kong. Our team submits applications on each employer&apos;s own website
              after checking every job against the student&apos;s written requirements, keeps a screenshot of every submission, and
              asks employees for referrals that are charged only when the employee agrees.
            </p>
            <p className="text-sm text-stone">
              {joinParts([
                config.lastUpdated ? `Last updated ${config.lastUpdated}` : "",
                "Markets: United States, Hong Kong",
                "Languages: English, 中文",
              ])}
            </p>
          </div>
        </Container>
      </Section>

      {/* Services */}
      <Section id="services" className="pt-[88px] pb-10">
        <Container className="flex flex-col gap-8">
          <SectionHead title="Three ways we help you get hired" sub="Three services from one team. Use one, or combine them in a package." />
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-5">
            {[
              {
                icon: <SendIcon />,
                title: "Résumé submission",
                text: "Positions matched to your requirements and submitted on the employer's own site, with a screenshot of every submission.",
                counted: "Counted per submission",
              },
              {
                icon: <PeopleIcon />,
                title: "Internal referral",
                text: "We reach employees at the company with a personal message about the exact role you applied for, until one agrees to refer you.",
                counted: "Charged only when an employee agrees",
              },
              {
                icon: <DocIcon />,
                title: "ATS résumé and cover letter",
                text: "A résumé tailored to each job description in your own layout, and a cover letter written for each role.",
                counted: "Counted per résumé or letter",
              },
            ].map((s) => (
              <article key={s.title} className="flex flex-col gap-3.5 rounded-card border border-line bg-white p-7">
                <span className="flex h-[52px] w-[52px] items-center justify-center rounded-[14px] bg-mint">{s.icon}</span>
                <h3 className="text-[22px] font-bold tracking-[-0.02em]">{s.title}</h3>
                <p className="text-[17px] leading-[1.6] text-text-2">{s.text}</p>
                <span className="self-start rounded-pill border border-line bg-off-white px-3 py-1.5 text-sm text-stone">{s.counted}</span>
                <ArrowLink href="/services#services" className="mt-auto">
                  Learn more<span className="sr-only"> about {s.title.toLowerCase()}</span> →
                </ArrowLink>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      {/* How it works */}
      <Section id="how" className="py-12">
        <Container className="flex flex-col gap-8">
          <SectionHead title="How it works" sub="Five steps, and you can see every one of them." />
          <ol className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(200px,100%),1fr))] gap-4 p-0">
            {steps.map(({ title, text, flow }, i) => (
              <li key={title} className="flex flex-col gap-2.5 rounded-[20px] bg-off-white p-6">
                <StepNumber n={i + 1} />
                <strong className="text-lg">{title}</strong>
                <span className="text-base leading-[1.55] text-text-2">{text}</span>
                {flow ? <FlowChips {...flow} className="mt-auto pt-2" /> : null}
              </li>
            ))}
          </ol>
          <ArrowLink href="/how-it-works" className="self-center">
            See the full process →
          </ArrowLink>
        </Container>
      </Section>

      {/* Why a real person */}
      <Section className="py-14">
        <Container className="flex flex-col gap-8">
          <SectionHead
            title="Why a real person finishes every application"
            sub="Employer sites ask for logins, verification and screening answers. That is where mass-apply tools stop, and where our team carries on."
            subClass="max-w-[680px]"
          />
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(440px,100%),1fr))] gap-5">
            <div className="flex flex-col gap-4 rounded-card border border-line bg-off-white p-[30px]">
              <h3 className="text-xl font-bold text-stone">Where mass-apply tools break</h3>
              <ul className="m-0 flex list-none flex-col gap-4 p-0">
                {[
                  "Stop at sign-ins, verification and manual-review steps",
                  "Skip or guess the screening questions",
                  "Match keywords, not your years, degree and visa needs",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-3 text-[17px] leading-normal">
                    <CrossIcon className="mt-0.5" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-4 rounded-card border border-mint-line bg-mint p-[30px]">
              <h3 className="text-xl font-bold text-green-hover">What our team does instead</h3>
              <ul className="m-0 flex list-none flex-col gap-4 p-0">
                {[
                  "Finishes each application on the employer's own site",
                  "Answers screening questions from your confirmed profile",
                  "Checks every job against every rule in your requirement sheet",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-3 text-[17px] leading-normal">
                    <CheckIcon size={22} className="mt-0.5" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      {/* Proof */}
      <Section className="bg-off-white py-14">
        <Container className="flex flex-col gap-8">
          <SectionHead title="Proof you can check" sub="What you see while we work, without asking for a report." />
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-5">
            {[
              ["Student portal screenshot", "Your student portal", "Every position, its screenshot and status, after you log in with the details from your manager."],
              ["Submission screenshot", "A screenshot at submission", "Taken the moment we submit and kept on the job's row, so every application can be checked."],
              ["Interview email alert", "Interview emails, same day", "Invitations and online assessments reach you with a short summary, so no deadline slips."],
            ].map(([slot, title, text]) => (
              <article key={title} className="flex flex-col gap-3 rounded-card border border-line bg-white p-[22px]">
                <PictureSlot label={slot} className="aspect-[16/10] w-full rounded-[14px]" />
                <h3 className="text-xl font-bold">{title}</h3>
                <p className="text-base leading-[1.55] text-text-2">{text}</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      {/* Results */}
      <Section id="results" className="pt-[88px] pb-12">
        <Container className="flex flex-col gap-8">
          <SectionHead title="Recent results" sub="Recent outcomes for our students, with personal details hidden." />
          <CountersRow />
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-4">
            {cases.map((c) => (
              <ResultCard key={c.company} item={c} />
            ))}
          </div>
          <ArrowLink href="/wall-of-wins" className="self-center">
            See the Wall of Wins →
          </ArrowLink>
        </Container>
      </Section>

      {/* Compare */}
      <Section className="py-12">
        <Container className="flex flex-col gap-8">
          <SectionHead title="How we compare" />
          <CompareTable />
        </Container>
      </Section>

      {/* Packages */}
      <Section id="packages" className="py-14">
        <Container className="flex flex-col gap-8">
          <SectionHead title="Pick what you need" sub={`${priceSummary.en}.`} subClass="max-w-[760px]" />
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-4">
            {packages.map((p) => (
              <article
                key={p.name}
                className={cx("flex flex-col gap-3 rounded-card bg-white p-[26px]", p.featured ? "border-2 border-green" : "border border-line")}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-[22px] font-bold">{p.name}</h3>
                  {p.featured ? (
                    <span className="rounded-pill bg-mint px-2.5 py-[5px] text-[13px] font-bold text-green-hover">Most chosen</span>
                  ) : null}
                </div>
                <p className="text-base leading-[1.55] text-text-2">{p.text}</p>
                <ButtonLink href="/contact#start" variant={p.featured ? "primary" : "outline"} size="block" className="mt-auto">
                  Get a quote<span className="sr-only"> for {p.name}</span>
                </ButtonLink>
              </article>
            ))}
          </div>
          <div className="flex flex-wrap justify-center gap-x-8">
            <ArrowLink href="/pricing">See pricing →</ArrowLink>
            <ArrowLink href="/services#packages">Compare packages →</ArrowLink>
          </div>
        </Container>
      </Section>

      {/* Agencies band */}
      <Section id="agencies" className="pb-14">
        <Container className="on-dark flex flex-wrap items-center gap-x-12 gap-y-8 rounded-band bg-deep-green p-[clamp(28px,5vw,56px)] text-white">
          <div className="flex min-w-0 flex-[999_1_480px] flex-col gap-4">
            <p className="text-[13px] font-bold tracking-[0.08em] text-light-green">FOR STUDY-ABROAD AND CAREER AGENCIES</p>
            <h2 className="text-[clamp(28px,3.6vw,40px)] font-extrabold tracking-[-0.03em]">Job-search operations, done for agencies</h2>
            <p className="text-lg leading-[1.6] text-footer-text">
              You bring the student and their requirements; we run matching, submission, referral and a student portal for each student,
              with no SynthLink name on it.
            </p>
          </div>
          <ButtonLink href="/agencies" variant="light" className="shrink-0">
            Become a partner
          </ButtonLink>
        </Container>
      </Section>

      {/* FAQ */}
      <Section id="faq" className="py-14">
        <div className="mx-auto flex max-w-[860px] flex-col gap-2">
          <h2 className="mb-4 text-center text-h2 font-extrabold">Common questions</h2>
          <FaqList items={faq} />
          <ArrowLink href="/faq" className="mt-4 self-center">
            See all questions →
          </ArrowLink>
        </div>
      </Section>

      {/* Message us */}
      <Section id="start" className="pb-[88px]">
        <Container className="flex flex-col gap-7 rounded-band bg-mint p-[clamp(28px,5vw,56px)]">
          <div className="flex flex-col items-center gap-2.5 text-center">
            <h2 className="text-h2 font-extrabold">Still have questions? Message us.</h2>
            <p className="text-lg text-text-2">Pick the app you use. We reply in English or Chinese.</p>
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-4">
            {wa ? (
              <div className="flex flex-col gap-2.5 rounded-card bg-white p-[26px]">
                <h3 className="text-xl font-bold">WhatsApp</h3>
                <span className="text-base text-text-2">{config.whatsappNumber}</span>
                <ButtonLink href={wa} size="block" className="mt-2">
                  Chat on WhatsApp
                </ButtonLink>
              </div>
            ) : null}
            {hasWechat() ? <WeChatCard /> : null}
            <div className="flex flex-col gap-2.5 rounded-card bg-white p-[26px]">
              <h3 className="text-xl font-bold">5 free positions</h3>
              <span className="text-base text-text-2">Send your résumé and target roles; we reply within 48 hours.</span>
              <ButtonLink href="/contact#start" variant="outline" size="block" className="mt-2">
                Open the form
              </ButtonLink>
            </div>
          </div>
        </Container>
      </Section>
    </PageShell>
  );
}

function WeChatCard() {
  return (
    <div className="flex items-center gap-4 rounded-card bg-white p-[26px]">
      {config.wechatQrImage ? (
        <Image src={config.wechatQrImage} alt="WeChat QR code for SynthLink" width={112} height={112} className="h-28 w-28 shrink-0 rounded-input object-contain" />
      ) : null}
      <div className="flex flex-col gap-2">
        <h3 className="text-xl font-bold">WeChat</h3>
        <span className="text-base text-text-2">
          {config.wechatQrImage && config.wechatId
            ? `Scan, or add ID ${config.wechatId}`
            : config.wechatId
              ? `Add ID ${config.wechatId}`
              : config.wechatQrImage
                ? "Scan the code in WeChat"
                : "Message our team directly"}
        </span>
        {config.wecomContactUrl ? <WeChatButton size="md" className="self-start" /> : null}
      </div>
    </div>
  );
}
