import type { Locale } from "@/lib/i18n";
import { planHref } from "@/lib/lead-constants";
import { ChatButtons } from "./contact-buttons";
import { CheckIcon } from "./icons";
import { ButtonLink } from "./ui";

const text = {
  en: {
    title: "Premium service · price by quote",
    sub: "We read your profile first, then quote.",
    list: ["Internal referrals for the jobs you apply to", "A tailored résumé for each job", "A cover letter written for each role"],
    form: "Get a quote",
  },
  zh: {
    title: "高端服务 · 单独报价",
    sub: "先看你的背景，再报价",
    list: ["针对你投递的岗位做员工内推", "每个岗位定制简历", "每个岗位定制求职信"],
    form: "获取报价",
  },
} satisfies Record<Locale, unknown>;

export function QuoteCard({ locale = "en" }: { locale?: Locale }) {
  const t = text[locale];
  return (
    <div className="on-dark flex flex-col gap-4 rounded-card bg-deep-green p-[clamp(20px,3vw,32px)] text-white">
      <h3 className="text-[22px] font-bold tracking-[-0.02em]">{t.title}</h3>
      <p className="text-[15px] text-footer-text">{t.sub}</p>
      <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
        {t.list.map((item) => (
          <li key={item} className="flex items-start gap-2 text-base text-footer-text">
            <CheckIcon size={18} className="mt-px text-light-green!" />
            {item}
          </li>
        ))}
      </ul>
      <div className="mt-auto flex flex-wrap gap-3 pt-2">
        <ChatButtons
          locale={locale}
          size="md"
          primary="light"
          secondary="darkOutline"
          fallback={
            <ButtonLink href={planHref("premium")} variant="light" size="md">
              {t.form}
            </ButtonLink>
          }
        />
      </div>
    </div>
  );
}
