import type { ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { Chip, FlowChips, MonoLabel } from "./flow-chips";
import { CheckIcon } from "./icons";

const text = {
  en: {
    head: "SynthLink · how your search runs",
    list: "Daily list",
    find: {
      label: "Find",
      title: "Positions that fit you, checked by a person",
      chips: ["Your résumé", "Your requirements", "US / HK"],
      bar: "Precision and Premium: full job description read · years, visa, company checked",
      fits: "Fits",
    },
    apply: {
      label: "Apply",
      title: "We apply on the employer's own website",
      from: "New position",
      to: "Submitted",
      caption: "A screenshot of every submission · in your portal",
    },
    refer: {
      label: "Refer",
      title: "An employee at the company refers you",
      from: "Your position",
      to: "Employee agreed",
      caption: "You pay only when an employee agrees",
    },
  },
  zh: {
    head: "SynthLink · 求职如何进行",
    list: "每日清单",
    find: {
      label: "找岗位",
      title: "适合你的岗位，由专人核对",
      chips: ["你的简历", "你的要求", "美国 / 香港"],
      bar: "精准与国际生专享：完整阅读职位描述 · 核对年限、签证、公司",
      fits: "符合",
    },
    apply: {
      label: "投递",
      title: "我们在雇主官网为你投递",
      from: "新岗位",
      to: "已投递",
      caption: "每次投递都有截图 · 在学员中心查看",
    },
    refer: { label: "内推", title: "公司员工为你内推", from: "你的岗位", to: "员工同意", caption: "员工同意后才收费" },
  },
} satisfies Record<Locale, unknown>;

function Step({ n, label, title, children }: { n: string; label: string; title: string; children: ReactNode }) {
  return (
    <li className="flex gap-x-4 border-t border-line-soft py-5 last:pb-0 sm:gap-x-6">
      <div className="flex w-12 shrink-0 flex-col gap-1.5">
        <span className="font-heading text-[30px] leading-none font-extrabold text-green">{n}</span>
        <MonoLabel className="text-stone">{label}</MonoLabel>
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <h2 className="text-lg leading-[1.25] font-bold tracking-[-0.015em]">{title}</h2>
        {children}
      </div>
    </li>
  );
}

function Track({ from, to, caption }: { from: string; to: string; caption: string }) {
  return (
    <div className="flex flex-col gap-2.5">
      <p className="flex items-center gap-3">
        <Chip>{from}</Chip>
        <span aria-hidden="true" className="relative h-px min-w-6 flex-1 bg-mint-line">
          <span className="absolute top-1/2 left-1/3 h-2.5 w-2.5 -translate-y-1/2 rounded-pill bg-green" />
        </span>
        <Chip green>
          <span className="inline-flex items-center gap-1">
            {to}
            <CheckIcon size={14} />
          </span>
        </Chip>
      </p>
      <MonoLabel className="text-green">{caption}</MonoLabel>
    </div>
  );
}

/** Home hero card: how a search runs, in three steps. */
export function StepCard({ locale = "en" }: { locale?: Locale }) {
  const t = text[locale];
  return (
    <div className="rounded-card border border-ink bg-white p-[clamp(18px,3vw,28px)] text-left shadow-[12px_12px_0] shadow-mint">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 pb-4">
        <MonoLabel className="text-stone">{t.head}</MonoLabel>
        <MonoLabel className="flex items-center gap-2 text-stone">
          <span aria-hidden="true" className="h-2 w-2 rounded-pill bg-green" />
          {t.list}
        </MonoLabel>
      </div>
      <ol className="m-0 flex list-none flex-col p-0">
        <Step n="01" label={t.find.label} title={t.find.title}>
          <FlowChips items={t.find.chips} joins="×" />
          <p className="flex items-center justify-between gap-3 rounded-[10px] border border-mint-line bg-mint-soft px-3.5 py-2.5 text-sm leading-[1.45] text-text-2">
            <span>{t.find.bar}</span>
            <MonoLabel className="inline-flex shrink-0 items-center gap-1 font-semibold text-green">
              {t.find.fits}
              <CheckIcon size={14} />
            </MonoLabel>
          </p>
        </Step>
        <Step n="02" label={t.apply.label} title={t.apply.title}>
          <Track from={t.apply.from} to={t.apply.to} caption={t.apply.caption} />
        </Step>
        <Step n="03" label={t.refer.label} title={t.refer.title}>
          <Track from={t.refer.from} to={t.refer.to} caption={t.refer.caption} />
        </Step>
      </ol>
    </div>
  );
}
