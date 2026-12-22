/** Form options and limits, shared by the forms (client) and /api/lead (server). */
export const MAX_RESUME_BYTES = 5 * 1024 * 1024;
export const MIN_FILL_MS = 3000;
export const RESUME_EXT = [".pdf", ".doc", ".docx"] as const;

export const IAM = ["Student", "Parent", "Agency"] as const;
export const MARKETS = ["United States", "Hong Kong", "Other"] as const;
export const REPLY = ["WhatsApp", "WeChat", "Email"] as const;
export const STUDENTS_PER_MONTH = ["1–5", "6–20", "21–50", "50+"] as const;

/** Plan choice in the lead form. The pricing buttons open the form with ?plan=<param>. */
export const PLANS = ["On your own", "Group of 2", "Group of 3", "Premium service (quote)"] as const;
export type Plan = (typeof PLANS)[number];
export const PLAN_ZH: Record<Plan, string> = {
  "On your own": "单人",
  "Group of 2": "两人拼团",
  "Group of 3": "三人拼团",
  "Premium service (quote)": "高端服务报价",
};
export const PLAN_PARAMS = {
  solo: "On your own",
  "group-2": "Group of 2",
  "group-3": "Group of 3",
  premium: "Premium service (quote)",
} as const satisfies Record<string, Plan>;
export type PlanParam = keyof typeof PLAN_PARAMS;

export const planHref = (param: PlanParam) => `/contact?plan=${param}#start`;
export const isGroupPlan = (plan: string) => plan === "Group of 2" || plan === "Group of 3";
/** Reads the plan from a query string such as "?plan=group-2"; "" when there is none. */
export function planFromSearch(search: string): Plan | "" {
  const param = new URLSearchParams(search).get("plan") ?? "";
  return Object.hasOwn(PLAN_PARAMS, param) ? PLAN_PARAMS[param as PlanParam] : "";
}
