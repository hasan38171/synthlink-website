/**
 * Results shown on Home and the Wall of Wins. Owner edits this file.
 * No student data: company, role and outcome only — never names.
 * Unknown values stay empty (""): an empty tag is hidden, an empty table cell shows "—".
 */

export type ResultKind = "offer" | "interview" | "referral";
export type Market = "United States" | "Hong Kong" | "";
export type Service = "Résumé submission" | "Internal referral" | "ATS résumé" | "";
export type Visa = "F-1 OPT" | "STEM OPT" | "H-1B" | "";

export type ResultCase = {
  /** Card label, e.g. "Written offer" (shown in capitals). */
  result: string;
  kind: ResultKind;
  company: string;
  /** Role, or for the dark highlight card a one-line story. */
  role: string;
  /** Dark green highlight card (the reference uses it for the written offer). */
  highlight?: boolean;
  tags: { market: Market; service: Service; visa: Visa };
  /** Chinese home (/zh): label and, if different, role text. */
  zh?: { result: string; role?: string };
};

export const cases: ResultCase[] = [
  {
    result: "Written offer",
    kind: "offer",
    company: "Deluxe",
    role: "From referral to written offer; the referrer confirmed and congratulated.",
    highlight: true,
    tags: { market: "United States", service: "Internal referral", visa: "" },
    zh: { result: "书面录用", role: "从内推到书面录用；内推人确认并表示祝贺。" },
  },
  {
    result: "3rd-round interview",
    kind: "interview",
    company: "Citi",
    role: "Regulatory Loss Forecasting Model Development Analyst",
    tags: { market: "United States", service: "", visa: "" },
    zh: { result: "第三轮面试" },
  },
  {
    result: "2nd-round interview",
    kind: "interview",
    company: "Wolverine Trading",
    role: "Quantitative Trading Analyst",
    tags: { market: "United States", service: "", visa: "" },
    zh: { result: "第二轮面试" },
  },
  {
    result: "1st-round interview",
    kind: "interview",
    company: "JPMorgan Chase",
    role: "Analyst, Risk Oversight, Strategic Investments and Apple Card Portfolio",
    tags: { market: "United States", service: "", visa: "" },
    zh: { result: "第一轮面试", role: "Analyst, Risk Oversight, Strategic Investments & Apple Card Portfolio" },
  },
];

export type RecentResult = {
  date: string;
  result: string;
  role: string;
  company: string;
  /** "US" or "HK" */
  market: string;
  service: string;
};

export const recentResults: RecentResult[] = [
  { date: "", result: "Written offer", role: "", company: "Deluxe", market: "US", service: "Internal referral" },
  {
    date: "",
    result: "3rd-round interview",
    role: "Regulatory Loss Forecasting Model Development Analyst",
    company: "Citi",
    market: "US",
    service: "",
  },
  { date: "", result: "2nd-round interview", role: "Quantitative Trading Analyst", company: "Wolverine Trading", market: "US", service: "" },
  {
    date: "",
    result: "1st-round interview",
    role: "Analyst, Risk Oversight, Strategic Investments and Apple Card Portfolio",
    company: "JPMorgan Chase",
    market: "US",
    service: "",
  },
];

/** "Referrals employees agreed to give" — exactly as in the reference. */
export const referralCompanies: string[] = [
  "NVIDIA",
  "Walmart",
  "Visa",
  "Boeing",
  "Sun Life",
  "Zebra",
  "Avangrid",
  "GM Financial",
  "Trane Technologies",
  "Vertiv",
  "Stryker",
  "KeyBank",
  "First Solar",
  "TikTok",
  "BAE Systems",
  "MITRE",
];

/** "Interviews students received" — exactly as in the reference. */
export const interviewCompanies: string[] = [
  "BMW",
  "IBM",
  "PNC",
  "Johnson & Johnson",
  "7-Eleven",
  "UBS",
  "Visa",
  "Stellantis",
  "Munich Re",
  "Zebra",
  "JPMorgan Chase",
  "URBN",
];

export type Logo = { company: string; file: string; width: number; height: number };

/** The 11 employer logos in /public/logos, at their display size (Part 10). */
export const logos: Logo[] = [
  { company: "NVIDIA", file: "/logos/nvidia.png", width: 67, height: 52 },
  { company: "JPMorgan Chase", file: "/logos/jpmorgan-chase.png", width: 181, height: 26 },
  { company: "Citi", file: "/logos/citi.png", width: 68, height: 40 },
  { company: "Visa", file: "/logos/visa.png", width: 124, height: 40 },
  { company: "Walmart", file: "/logos/walmart.png", width: 133, height: 32 },
  { company: "Boeing", file: "/logos/boeing.png", width: 140, height: 32 },
  { company: "IBM", file: "/logos/ibm.png", width: 100, height: 40 },
  { company: "UBS", file: "/logos/ubs.png", width: 110, height: 40 },
  { company: "BMW", file: "/logos/bmw.png", width: 52, height: 52 },
  { company: "TikTok", file: "/logos/tiktok.png", width: 52, height: 52 },
  { company: "Stryker", file: "/logos/stryker.png", width: 127, height: 32 },
];

/**
 * Optional monthly round-up card on the Wall of Wins. null hides it.
 * e.g. { month: "December 2026", summary: "120 submissions, 6 referrals agreed, 4 interviews" }
 */
export const monthlyRoundup: { month: string; summary: string } | null = null;

/** Screenshot cards of student messages (names hidden). Section shows only when not empty. */
export type StudentMessage = { image: string; width: number; height: number; alt: string };
export const studentMessages: StudentMessage[] = [];

/**
 * Student videos. `src` is a file in /public (e.g. "/videos/a.mp4") or a link to a
 * player page that allows embedding (no YouTube). Section shows only when not empty.
 */
export type StudentVideo = { initial: string; role: string; company: string; cover: string; src: string };
export const videos: StudentVideo[] = [];
