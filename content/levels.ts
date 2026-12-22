import type { LevelId } from "@/lib/config-types";
import type { Locale } from "@/lib/i18n";

/** The three levels: names, one-line descriptions and prices are in site.config.ts; the rest is here. */
type Text = Record<Locale, string>;

export const levelIds: LevelId[] = ["standard", "precision", "premium"];

/** Comparison table on /services, /pricing and both home pages. `from` = the lowest level that includes the row. */
export const compareRows: Array<{ label: Text; from: LevelId }> = [
  { from: "standard", label: { en: "Titles, location, job type, experience level", zh: "职位名、地点、岗位类型、经验级别" } },
  { from: "standard", label: { en: "Submitted by a real person on the employer's own site", zh: "真人在雇主官网投递" } },
  { from: "standard", label: { en: "A screenshot of every submission and a live progress link", zh: "每次投递有截图，并有专属实时进度链接" } },
  { from: "standard", label: { en: "No duplicate jobs", zh: "岗位不重复投递" } },
  { from: "precision", label: { en: "Every job description read; duties matched to résumé and LinkedIn", zh: "逐条阅读 JD，职责与简历及 LinkedIn 匹配" } },
  { from: "precision", label: { en: "Degree, roles you don't want, excluded companies and subsidiaries", zh: "学历要求、不想投的岗位、排除的公司及其子公司" } },
  { from: "precision", label: { en: "Salary minimum, language, contract or permanent", zh: "最低薪资、语言要求、合同工或正式岗位" } },
  { from: "precision", label: { en: "Interview and assessment emails sent to you the same day", zh: "面试与测评邮件当天转达" } },
  { from: "premium", label: { en: "Employers that sponsor visas (H-1B in the US)", zh: "支持签证的雇主（美国 H-1B）" } },
  { from: "premium", label: { en: "The hiring company only: no staffing agencies, recruiters or hospitals", zh: "仅限招聘公司本身：不含中介、猎头和医院" } },
  { from: "premium", label: { en: "One role per company, posted in the last 24–48 hours", zh: "一司一岗，24–48 小时内发布" } },
  { from: "premium", label: { en: "A daily list of new positions", zh: "每日新岗位清单" } },
];

/** At most three ticks on each level card. The full list is the table above. */
export const levelTicks: Record<LevelId, Record<Locale, string[]>> = {
  standard: {
    en: ["Submitted by a real person on the employer's own site", "A screenshot of every submission and a live progress link", "No duplicate jobs"],
    zh: ["真人在雇主官网投递", "每次投递有截图，并有专属实时进度链接", "岗位不重复投递"],
  },
  precision: {
    en: ["Everything in Standard", "Excluded companies and salary minimum respected", "Interview and assessment emails sent to you the same day"],
    zh: ["包含标准版全部内容", "遵守排除公司与最低薪资要求", "面试与测评邮件当天转达"],
  },
  premium: {
    en: [
      "Employers that sponsor visas (H-1B in the US)",
      "The hiring company only: no staffing agencies, recruiters or hospitals",
      "One role per company, posted in the last 24–48 hours",
    ],
    zh: ["支持签证的雇主（美国 H-1B）", "仅限招聘公司本身：不含中介、猎头和医院", "一司一岗，24–48 小时内发布"],
  },
};

/** What Premium means, in full: FAQ, /zh and llms.txt. */
export const premiumLines: Record<Locale, string[]> = {
  en: [
    "Employers that sponsor H-1B. We skip ads that say 'no sponsorship', 'US citizens or green card holders only' or need a security clearance. In Hong Kong, we skip 'permanent residents only' roles.",
    "The hiring company only: no staffing agencies, recruiters or hospitals.",
    "One role per company, so your applications reach more employers.",
    "Posted in the last 24–48 hours, so you're among the first to apply. A daily list of new positions.",
  ],
  zh: [
    "支持 H-1B 的雇主：跳过写明“不提供担保”、“仅限美国公民或绿卡”或需安全审查的岗位；香港跳过“仅限永久居民”岗位。",
    "仅限招聘公司本身：不含中介、猎头和医院。",
    "一司一岗，让投递覆盖更多雇主。",
    "24–48 小时内新发布，抢先投递；每日新岗位清单。",
  ],
};

/** Box under the Premium card, and an FAQ entry. */
export const f1Note: Record<Locale, { title: string; text: string }> = {
  en: {
    title: "On an F-1 visa?",
    text: "You can work on CPT or OPT, but to stay after OPT most graduates need an employer to sponsor an H-1B. Premium only applies to employers that sponsor, so your OPT time isn't spent on companies that will say no.",
  },
  zh: {
    title: "持 F-1 签证？",
    text: "你可以通过 CPT 或 OPT 工作，但 OPT 结束后，大多数毕业生需要雇主担保 H-1B。国际生专享只投递支持担保的雇主，不把 OPT 时间浪费在不会担保的公司上。",
  },
};

export const progressLink: Text = {
  en: "A live progress link: every position, its status and the submission screenshot. Opens without a log in.",
  zh: "专属实时进度链接：每个岗位、状态与投递截图，无需登录即可查看。",
};
