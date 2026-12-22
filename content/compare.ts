import type { Locale } from "@/lib/i18n";

/** The comparison table on /pricing and on both home pages. One list, both languages. */
export type Text = Record<Locale, string>;
/** "yes" = tick, "no" = cross, "none" = dash, or a few words. */
export type CompareValue = "yes" | "no" | "none" | Text;

export const compareColumns: Text[] = [
  { en: "Doing it yourself", zh: "自己投递" },
  { en: "Auto-apply tools", zh: "自动投递工具" },
  { en: "SynthLink", zh: "SynthLink" },
];

export const compareRows: Array<{ label: Text; values: [CompareValue, CompareValue, CompareValue] }> = [
  { label: { en: "A real person fills every form", zh: "每份申请由真人填写" }, values: ["yes", "no", "yes"] },
  {
    label: { en: "Works on any company website", zh: "任何公司官网都能投" },
    values: ["yes", { en: "some sites only", zh: "仅部分网站" }, "yes"],
  },
  {
    label: { en: "Each job checked: years, visa, company", zh: "逐个核对：年限、签证、公司" },
    values: [{ en: "if you have time", zh: "有时间才做" }, "no", "yes"],
  },
  { label: { en: "Screenshot of every submission", zh: "每次投递都有截图" }, values: ["none", "no", "yes"] },
  { label: { en: "A team on WeChat to ask", zh: "有团队可在微信上咨询" }, values: ["no", "no", "yes"] },
  { label: { en: "Your evenings back", zh: "省下你的晚上时间" }, values: ["no", "yes", "yes"] },
  {
    label: { en: "Refund for anything not done, no fee", zh: "未完成部分可退款，无手续费" },
    values: ["none", { en: "varies", zh: "不一定" }, "yes"],
  },
];
