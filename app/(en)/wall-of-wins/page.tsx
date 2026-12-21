import Image from "next/image";
import { PageShell } from "@/components/page-shell";
import { ButtonLink, Container, CtaBand, Eyebrow, Section } from "@/components/ui";
import { WhatsAppButton } from "@/components/contact-buttons";
import { CountersRow, LogoGrid } from "@/components/results";
import { WinsExplorer } from "@/components/wins-explorer";
import { VideoWall } from "@/components/video-wall";
import { cases, interviewCompanies, monthlyRoundup, recentResults, referralCompanies, studentMessages, videos } from "@/content/results";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/wall-of-wins",
  title: "Wall of Wins · Student results · SynthLink",
  description:
    "Offers, interviews and referrals SynthLink students received at companies in the US and Hong Kong. Personal details hidden; every result from our records.",
});

const h2 = "text-[clamp(26px,3.2vw,34px)] font-extrabold tracking-[-0.03em]";
const cell = (v: string) => (v.trim() ? v : "—");
const endorse =
  "Company names and logos show where our students received referrals, interviews or offers. They do not mean these companies endorse or work with SynthLink.";

export default function WallOfWinsPage() {
  return (
    <PageShell current="wins" jsonLd={[breadcrumbLd([{ name: "Wall of Wins", path: "/wall-of-wins" }])]}>
      <WinsExplorer
        cases={cases}
        heroTop={
          <>
            <Eyebrow>
              Wall of Wins · <span lang="zh-Hans">喜报墙</span>
            </Eyebrow>
            <h1 className="text-h1 leading-[1.04] font-extrabold">
              Wall of <span className="mark-highlight">Wins</span>
            </h1>
            <p className="max-w-[680px] text-lead text-stone">
              Offers, interviews and referrals our students received. Personal details are hidden, and every result comes from our own
              records.
            </p>
            <CountersRow big={38} minCol={180} padding="px-[22px] py-5" />
          </>
        }
      />

      <Section className="pt-4 pb-14">
        <Container className="flex flex-col gap-[22px]">
          <h2 className={h2}>Where our students got referrals, interviews and offers</h2>
          <LogoGrid />
          <p className="text-sm text-stone">
            Logos show where our students received referrals, interviews or offers. They do not mean these companies endorse or work with
            SynthLink.
          </p>
        </Container>
      </Section>

      {recentResults.length ? (
        <Section className="pt-2 pb-14">
          <Container className="flex flex-col gap-[18px]">
            <div className="flex flex-wrap items-end justify-between gap-2.5">
              <h2 className={h2}>Recent results log</h2>
              <span className="text-sm text-stone">Every row comes from our records · names hidden · updated daily</span>
            </div>
            <div className="overflow-x-auto rounded-card border border-line" tabIndex={0} role="region" aria-label="Recent results log">
              <table className="w-full min-w-[760px] border-collapse text-left text-[15px]">
                <thead>
                  <tr className="bg-off-white">
                    {["Date", "Result", "Role", "Company", "Market", "Service"].map((h) => (
                      <th key={h} scope="col" className="border-b border-line px-5 py-3.5">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {recentResults.map((r, i) => (
                    <tr key={i} className="[&>td]:border-b [&>td]:border-line-soft last:[&>td]:border-b-0">
                      <td className="px-5 py-3.5 whitespace-nowrap text-stone">{cell(r.date)}</td>
                      <td className="px-5 py-3.5">
                        <span className="rounded-pill bg-mint px-2.5 py-1 text-[13px] font-semibold whitespace-nowrap text-green-hover">{cell(r.result)}</span>
                      </td>
                      <td className="px-5 py-3.5">{cell(r.role)}</td>
                      <td className="px-5 py-3.5 font-semibold">{cell(r.company)}</td>
                      <td className="px-5 py-3.5">{cell(r.market)}</td>
                      <td className="px-5 py-3.5 text-stone">{cell(r.service)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Container>
        </Section>
      ) : null}

      {studentMessages.length ? (
        <Section className="pt-2 pb-14">
          <Container className="flex flex-col gap-[22px]">
            <h2 className={h2}>Messages from our students</h2>
            <ul className="m-0 list-none columns-[280px] gap-4 p-0">
              {studentMessages.map((m) => (
                <li key={m.image} className="mb-4 break-inside-avoid overflow-hidden rounded-[20px] border border-line bg-white">
                  <Image src={m.image} alt={m.alt} width={m.width} height={m.height} sizes="(min-width: 760px) 300px, 100vw" className="block h-auto w-full" />
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}

      {videos.length ? (
        <Section className="pt-2 pb-14">
          <Container className="flex flex-col gap-[22px]">
            <h2 className={h2}>Students in their own words</h2>
            <VideoWall videos={videos} />
          </Container>
        </Section>
      ) : null}

      <Section className="pt-14 pb-10">
        <Container className="flex flex-col gap-4">
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(460px,100%),1fr))] gap-4">
            <div className="flex flex-col gap-3 rounded-card border border-line p-7">
              <h2 className="text-xl font-bold text-green-hover">Referrals employees agreed to give</h2>
              <p className="text-lg leading-[1.9] font-semibold">{referralCompanies.join(" · ")}</p>
            </div>
            <div className="flex flex-col gap-3 rounded-card border border-line p-7">
              <h2 className="text-xl font-bold text-green-hover">Interviews students received</h2>
              <p className="text-lg leading-[1.9] font-semibold">{interviewCompanies.join(" · ")}</p>
            </div>
          </div>
          {monthlyRoundup ? (
            <div className="flex flex-wrap items-center justify-between gap-x-7 gap-y-3 rounded-card border border-line p-[26px]">
              <div className="flex flex-col gap-1.5">
                <h2 className="font-heading text-xl font-bold">Monthly round-up · {monthlyRoundup.month}</h2>
                <span className="text-base text-stone">
                  Submissions, referrals agreed and interviews, counted from our records: {monthlyRoundup.summary}
                </span>
              </div>
              <span className="text-sm text-stone">Updated on the 1st of each month</span>
            </div>
          ) : null}
          <p className="text-sm text-stone">{endorse}</p>
        </Container>
      </Section>

      <CtaBand tone="mint" title="Your win could be next on this wall" text="Start with 5 free positions matched to your requirements.">
        <ButtonLink href="/contact#start">Get 5 free positions</ButtonLink>
        <WhatsAppButton variant="outline" />
      </CtaBand>
    </PageShell>
  );
}
