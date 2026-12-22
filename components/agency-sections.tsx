import { config } from "@/lib/config";
import type { Locale } from "@/lib/i18n";
import { ChatCards } from "./chat-cards";
import { CheckIcon } from "./icons";
import { Container, Section, StepNumber } from "./ui";

/** For agencies: the /agencies page and /zh#agencies. */
export const agencyHero: Record<Locale, { title: string; text: string }> = {
  en: {
    title: "Job-search operations, done for agencies",
    text: "You bring the student and their requirements; we run the search end to end: matching, submission, referral and live progress, in the United States and Hong Kong.",
  },
  zh: {
    title: "为合作机构提供求职执行服务",
    text: "机构提供学生与需求，我们负责求职全流程：岗位匹配、投递、内推与实时进度，覆盖美国与香港。",
  },
};

const text = {
  en: {
    numbers: [
      ["US · HK", "two markets"],
      ["100%", "submissions with a screenshot"],
      ["0", "duplicate jobs"],
      ["24–48h", "fresh positions in Premium"],
    ],
    how: "How a partnership works",
    steps: [
      ["You send the student", "Résumé, requirements and the package you sold."],
      ["We write the requirement sheet", "Every requirement becomes a rule, confirmed with you first."],
      ["We find and check", "Each position is checked against the sheet before we apply."],
      ["We submit and refer", "A screenshot for each submission; referrals counted when agreed."],
      ["Everyone stays updated", "A live link, interview emails and daily lists, depending on the level."],
    ],
    referralTitle: "A referral is counted only when it's agreed",
    referral: [
      "We find employees inside the target company.",
      "The first message names the exact role and is written for that person. Nothing is mass-sent.",
      "“Ready for referral” is marked only from the employee's real reply.",
      "You pay only when the employee agrees.",
    ],
    updatesTitle: "Students never miss what matters",
    updates: [
      "Interview and assessment emails are passed on the same day with a short summary, in Precision and Premium.",
      "Premium students get a daily list of new positions.",
    ],
    contact: "Talk to our partner team",
  },
  zh: {
    numbers: [
      ["US · HK", "两个市场"],
      ["100%", "投递附有截图"],
      ["0", "重复岗位"],
      ["24–48h", "国际生专享的新发布岗位"],
    ],
    how: "合作流程",
    steps: [
      ["你们提交学生", "简历、求职要求和已售套餐。"],
      ["我们整理需求表", "每一条要求都变成规则，并先与你们确认。"],
      ["我们寻找并核对岗位", "投递前，每个岗位都对照需求表核对。"],
      ["我们投递与内推", "每次投递都有截图；内推同意后才计数。"],
      ["各方随时掌握进度", "实时进度链接、面试邮件与每日清单，视所选级别而定。"],
    ],
    referralTitle: "内推只有在同意后才计数",
    referral: [
      "我们在目标公司内部寻找合适的员工。",
      "第一条消息就写明具体岗位，并为对方单独撰写，绝不群发。",
      "只有收到员工的真实回复，才标记为“可内推”。",
      "员工同意后，合作机构才付费。",
    ],
    updatesTitle: "学生不会错过重要信息",
    updates: ["精准版与国际生专享：面试与测评邮件当天转达，并附简要说明。", "国际生专享学员每天收到新岗位清单。"],
    contact: "联系我们的合作团队",
  },
} satisfies Record<Locale, unknown>;

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="flex flex-col gap-4 rounded-card border border-line bg-white p-[clamp(22px,3vw,32px)]">
      <h3 className="text-2xl font-bold tracking-[-0.02em]">{title}</h3>
      <ul className="m-0 flex list-none flex-col gap-3 p-0">
        {items.map((t) => (
          <li key={t} className="flex items-start gap-2.5 text-[17px] leading-[1.5] text-text-2">
            <CheckIcon size={20} className="mt-0.5" />
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Number strip, five steps, referral rule, updates and the WeCom card. */
export function AgencySections({ locale = "en" }: { locale?: Locale }) {
  const t = text[locale];
  return (
    <Section label={t.how} className="py-14">
      <Container className="flex flex-col gap-12">
        <dl className="m-0 grid grid-cols-2 gap-4 lg2:grid-cols-4">
          {t.numbers.map(([n, label]) => (
            <div key={label} className="flex flex-col-reverse justify-end gap-1 rounded-[20px] bg-mint p-[clamp(16px,2.4vw,24px)]">
              <dt className="text-[15px] leading-normal text-text-2">{label}</dt>
              <dd className="m-0 font-heading text-[clamp(24px,3.4vw,38px)] font-extrabold tracking-[-0.03em] whitespace-nowrap text-green-hover">{n}</dd>
            </div>
          ))}
        </dl>
        <div className="flex flex-col gap-8">
          <h2 className="text-center text-h2 font-extrabold text-balance">{t.how}</h2>
          <ol className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(200px,100%),1fr))] gap-4 p-0">
            {t.steps.map(([title, body], i) => (
              <li key={title} className="flex flex-col gap-2.5 rounded-[20px] bg-off-white p-6">
                <StepNumber n={i + 1} />
                <strong className="text-lg">{title}</strong>
                <span className="text-base leading-[1.55] text-text-2">{body}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="grid gap-5 lg2:grid-cols-2">
          <List title={t.referralTitle} items={t.referral} />
          <List title={t.updatesTitle} items={t.updates} />
        </div>
        {config.wecomContactUrl ? (
          <div className="flex flex-col items-center gap-5">
            <h3 className="text-2xl font-bold tracking-[-0.02em]">{t.contact}</h3>
            <div className="flex w-full max-w-[380px]">
              <ChatCards only="wecom" />
            </div>
          </div>
        ) : null}
      </Container>
    </Section>
  );
}
