import { portalRows } from "@/content/portal";
import { config } from "@/lib/config";
import { MonoLabel, MonoPill } from "./flow-chips";
import { ButtonLink, cx } from "./ui";

type Row = { mark: string; name: string; text: string; pill: string };

const core: Row[] = [
  { mark: "F", name: "Job hunting", text: "Positions matched to your requirement sheet · every job description read in full", pill: "Daily list" },
  { mark: "A", name: "Résumé submission", text: "Submitted on the employer's own website · a screenshot of each one", pill: "Per submission" },
  { mark: "R", name: "Internal referral", text: "A personal message to employees about the exact role you applied for", pill: "Pay when agreed" },
];

function MapRow({ row, solid, className }: { row: Row; solid?: boolean; className?: string }) {
  return (
    <li className={cx("flex items-center gap-x-4 py-4", className)}>
      <MonoLabel className="w-5 shrink-0 text-stone">{row.mark}</MonoLabel>
      <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-4 gap-y-2.5">
        <div className="flex min-w-0 flex-[1_1_220px] flex-col gap-1">
          <h4 className="font-heading text-[17px] font-bold">{row.name}</h4>
          <p className="text-[15px] leading-normal text-stone">{row.text}</p>
        </div>
        <MonoPill solid={solid}>{row.pill}</MonoPill>
      </div>
    </li>
  );
}

/** The four things a student sees in the portal. */
export function PortalRows() {
  return (
    <ul className="m-0 flex list-none flex-col p-0">
      {portalRows.map((r, i) => (
        <MapRow key={r.name} row={{ ...r, mark: `0${i + 1}` }} className="border-b border-line-soft" />
      ))}
    </ul>
  );
}

function PartHead({ part, title }: { part: string; title: string }) {
  return (
    <>
      <MonoLabel className="border-b border-line-soft pb-3.5 text-green">{part}</MonoLabel>
      <h3 className="mt-5 mb-4 text-[clamp(24px,2.6vw,30px)] font-extrabold tracking-[-0.025em]">{title}</h3>
    </>
  );
}

/** /services: what we do (left) and what the student sees (right). */
export function ServiceMap() {
  const pad = "flex min-w-0 flex-col p-[clamp(18px,3vw,34px)]";
  return (
    <div className="overflow-hidden rounded-card border border-ink bg-white shadow-[12px_12px_0] shadow-mint">
      <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2 bg-deep-green px-[clamp(18px,3vw,34px)] py-5 text-white">
        <h2 className="flex flex-wrap items-baseline gap-x-3 text-2xl font-bold tracking-[-0.02em]">
          Service map <span className="font-body text-[15px] font-normal tracking-normal text-light-green">SynthLink</span>
        </h2>
        <MonoLabel className="flex items-center gap-2 text-light-green">
          <span aria-hidden="true" className="h-2 w-2 rounded-pill bg-light-green" />
          Find → Apply → Refer
        </MonoLabel>
      </div>
      <div className="grid lg2:grid-cols-2">
        <div className={pad}>
          <PartHead part="Part 01 · What we do" title="Your search, handled" />
          <div className="overflow-hidden rounded-[14px] border border-mint-line bg-mint-soft">
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-mint-line bg-mint px-4 py-3">
              <strong className="font-heading text-[17px] text-green-hover">Core services</strong>
              <MonoLabel className="text-green">Find → apply → refer</MonoLabel>
            </div>
            <ul className="m-0 list-none p-0">
              {core.map((r) => (
                <MapRow key={r.name} row={r} className="border-b border-mint-line px-4 last:border-b-0" />
              ))}
            </ul>
          </div>
          <ul className="m-0 mt-4 list-none p-0">
            <MapRow
              solid
              className="border-l-4 border-green bg-mint pr-4 pl-3"
              row={{
                mark: "04",
                name: "Premium checks",
                text: "Open to international students · direct employers only · one role per company · fresh postings",
                pill: "Premium",
              }}
            />
            <MapRow
              className="border-b border-line-soft pr-4 pl-4"
              row={{
                mark: "05",
                name: "ATS résumé and cover letter",
                text: "Tailored to each job · your own layout kept · only true facts",
                pill: "By quote",
              }}
            />
          </ul>
        </div>
        <div className={cx(pad, "border-t border-ink lg2:border-t-0 lg2:border-l")}>
          <PartHead part="Part 02 · What you see" title="Your student portal" />
          <PortalRows />
          {config.studentLoginUrl ? (
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-[14px] border border-line bg-off-white p-4">
              <p className="flex-[1_1_200px] text-[15px] leading-normal text-text-2">Already a student? Use the login details from your manager.</p>
              <ButtonLink href={config.studentLoginUrl} variant="outline" size="md">
                Student log in →
              </ButtonLink>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
