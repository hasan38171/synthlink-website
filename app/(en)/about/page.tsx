import { PageShell } from "@/components/page-shell";
import { ArrowLink, Container, Eyebrow, PictureSlot, Section, SectionHead } from "@/components/ui";
import { config } from "@/lib/config";
import { pendingRoutes } from "@/lib/routes";
import { breadcrumbLd, pageMetadata, webPageLd } from "@/lib/seo";

const description =
  "SynthLink is a job application and internal referral service for international students in the US and graduates seeking work in Hong Kong.";

export const metadata = pageMetadata({ path: "/about", title: "About SynthLink · Our team and standards", description });

const teams = [
  ["Search and checks", "Finds positions and checks each one against the student's requirement sheet."],
  ["Submissions", "Finishes each application on the employer's site and saves the screenshot."],
  ["Referrals", "Writes to employees about the exact role and records who agreed."],
  ["Operations", "Follows each student's package and answers your questions on WhatsApp or WeChat."],
];

const standards = [
  ["Every rule checked", "A job that fails one of your rules is never submitted."],
  ["Every submission on record", "A screenshot for each one, on a link you can open any time."],
  ["Charged for what is done", "Submissions made, referrals agreed, résumés written."],
  ["No promises we can't keep", "Nobody can guarantee interviews or offers, so we don't."],
];

export default function AboutPage() {
  const details = [
    ["Legal name", config.legalName],
    ["Registered address", config.registeredAddress],
    ["Offices", config.officeLocations],
    ["Email", config.email],
  ].filter(([, v]) => v);

  const policies: Array<{ href: string; label: string; external?: boolean }> = [];
  if (pendingRoutes.privacy) policies.push({ href: "/privacy", label: "Privacy policy →" });
  if (config.termsUrl) policies.push({ href: config.termsUrl, label: "Terms of service →", external: true });
  if (pendingRoutes.refundPolicy) policies.push({ href: "/refund-policy", label: "Refund policy →" });
  if (config.partnerTermsUrl) policies.push({ href: config.partnerTermsUrl, label: "Partner terms →", external: true });

  return (
    <PageShell
      current="about"
      jsonLd={[breadcrumbLd([{ name: "About us", path: "/about" }]), webPageLd("AboutPage", "/about", "About SynthLink", description)]}
    >
      <Section id="top" className="pt-[clamp(48px,7vw,80px)] pb-10">
        <Container className="flex flex-wrap items-center gap-x-14 gap-y-8">
          <div className="flex min-w-0 flex-[999_1_460px] flex-col gap-5">
            <Eyebrow className="self-start">About us</Eyebrow>
            <h1 className="text-[clamp(36px,5vw,56px)] leading-[1.06] font-extrabold tracking-[-0.035em] text-balance">
              A team that applies the way you would, every time
            </h1>
            <p className="text-[clamp(17px,2vw,19px)] leading-[1.65] text-text-2">
              SynthLink is a job application and internal referral service for international students, most of them Chinese students
              studying in the United States, and for graduates looking for work in Hong Kong. We check every job, follow every rule the
              student gives us, and keep a record of everything we submit.
            </p>
          </div>
          <PictureSlot label="Team photo" className="aspect-[4/3] min-w-0 flex-[1_1_380px] rounded-band" />
        </Container>
      </Section>

      <Section className="bg-off-white py-14">
        <Container className="flex flex-col gap-8">
          <SectionHead title="How our team works" />
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-4">
            {teams.map(([title, text]) => (
              <article key={title} className="flex flex-col gap-2.5 rounded-card border border-line bg-white p-[26px]">
                <h3 className="text-xl font-bold">{title}</h3>
                <p className="text-base leading-[1.55] text-text-2">{text}</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="pt-[72px] pb-12">
        <Container className="flex flex-col gap-8">
          <SectionHead title="What we hold ourselves to" />
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-4">
            {standards.map(([title, text]) => (
              <div key={title} className="flex flex-col gap-2 border-t-[3px] border-green px-1 py-5">
                <h3 className="text-xl font-bold">{title}</h3>
                <p className="text-base leading-[1.55] text-text-2">{text}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {details.length || policies.length ? (
        <Section className="pt-6 pb-[88px]">
          <Container className="grid grid-cols-[repeat(auto-fit,minmax(min(380px,100%),1fr))] gap-4">
            {details.length ? (
              <div className="flex flex-col gap-2.5 rounded-card border border-line p-7 text-base">
                <h2 className="mb-1.5 text-[22px] font-bold">Company details</h2>
                {details.map(([k, v]) => (
                  <p key={k}>
                    <strong>{k}:</strong> {k === "Email" ? <a href={`mailto:${v}`}>{v}</a> : v}
                  </p>
                ))}
              </div>
            ) : null}
            {policies.length ? (
              <div className="flex flex-col gap-1 rounded-card border border-line p-7 text-base">
                <h2 className="mb-2.5 text-[22px] font-bold">Policies</h2>
                {policies.map((p) =>
                  p.external ? (
                    <a key={p.label} href={p.href} target="_blank" rel="noopener noreferrer" className="flex min-h-[44px] items-center font-semibold no-underline">
                      {p.label}
                    </a>
                  ) : (
                    <ArrowLink key={p.label} href={p.href}>
                      {p.label}
                    </ArrowLink>
                  ),
                )}
              </div>
            ) : null}
          </Container>
        </Section>
      ) : (
        <div className="pb-12" />
      )}
    </PageShell>
  );
}
