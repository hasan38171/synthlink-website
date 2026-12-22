import { config } from "@/lib/config";
import { premiumLines } from "./levels";

/** The services, for the Service JSON-LD on /services and for llms.txt. Prices: site.config.ts. */
export type ServiceItem = { name: string; counted: string; summary: string };

export const services: ServiceItem[] = [
  ...config.levels.map((l) => ({
    name: `Résumé submission · ${l.name.en}`,
    counted: "Per submission",
    summary: l.id === "premium" ? `${l.line.en} ${premiumLines.en.join(" ")}` : l.line.en,
  })),
  {
    name: "Internal referral",
    counted: "Per agreed referral",
    summary:
      "Employees at the company are contacted with a personal message about the exact role the student applied for, until one agrees to refer the student.",
  },
  { name: "Fresh Combo", counted: "Per pack", summary: "Submissions and agreed referrals together in one pack." },
  {
    name: "ATS résumé and cover letter",
    counted: "Per résumé or letter",
    summary:
      "A résumé tailored to each job description in the student's own layout, using only true facts, and a cover letter written for each role.",
  },
];
