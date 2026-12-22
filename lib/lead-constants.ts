/** Form options and limits, shared by the forms (client) and /api/lead (server). */
export const MAX_RESUME_BYTES = 5 * 1024 * 1024;
export const MIN_FILL_MS = 3000;
export const RESUME_EXT = [".pdf", ".doc", ".docx"] as const;

export const IAM = ["Student", "Parent", "Agency"] as const;
export const MARKETS = ["United States", "Hong Kong", "Other"] as const;
export const REPLY = ["WhatsApp", "WeChat", "Email"] as const;
export const STUDENTS_PER_MONTH = ["1–5", "6–20", "21–50", "50+"] as const;

/** Plan choice in the lead form. The pricing buttons open the form with ?plan=<param>. */
export const PLANS = [
  "Standard",
  "Standard with friends (2 or 3 students)",
  "Precision",
  "Premium",
  "Internal referral",
  "Fresh Combo",
  "ATS résumé or cover letter",
] as const;
export type Plan = (typeof PLANS)[number];
export const PLAN_ZH: Record<Plan, string> = {
  Standard: "标准",
  "Standard with friends (2 or 3 students)": "标准 · 两人或三人拼团",
  Precision: "精准",
  Premium: "国际生专享",
  "Internal referral": "员工内推",
  "Fresh Combo": "投递 + 内推",
  "ATS résumé or cover letter": "ATS 简历或求职信",
};
export const PLAN_PARAMS = {
  standard: "Standard",
  group: "Standard with friends (2 or 3 students)",
  precision: "Precision",
  premium: "Premium",
  referral: "Internal referral",
  combo: "Fresh Combo",
  documents: "ATS résumé or cover letter",
} as const satisfies Record<string, Plan>;
export type PlanParam = keyof typeof PLAN_PARAMS;

export const planHref = (param: PlanParam, market: "us" | "hk" = "us") => `/contact?plan=${param}${market === "hk" ? "&market=hk" : ""}#start`;
export const isGroupPlan = (plan: string) => plan === PLAN_PARAMS.group;
/** Reads the plan from a query string such as "?plan=premium"; "" when there is none. */
export function planFromSearch(search: string): Plan | "" {
  const param = new URLSearchParams(search).get("plan") ?? "";
  return Object.hasOwn(PLAN_PARAMS, param) ? PLAN_PARAMS[param as PlanParam] : "";
}
/** "?market=hk" (the Hong Kong prices) → "Hong Kong". */
export const marketFromSearch = (search: string): (typeof MARKETS)[number] =>
  new URLSearchParams(search).get("market") === "hk" ? "Hong Kong" : "United States";
