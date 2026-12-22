export type Counters = {
  offers: number | null;
  interviews: number | null;
  referralsAgreed: number | null;
  studentsServed: number | null;
};

export type Market = "us" | "hk";
export type LevelId = "standard" | "precision" | "premium";
/** US dollars, or "" for "Price on request". */
export type Price = number | string;

/** One level of résumé submission. */
export type LevelConfig = {
  id: LevelId;
  name: { en: string; zh: string };
  /** One line under the name. */
  line: { en: string; zh: string };
  /** United States / Hong Kong price of one submission. */
  priceUsdPerSubmission: Price;
  priceUsdPerSubmissionHk: Price;
  /** true = shown in "Apply with friends". */
  groupDiscount: boolean;
};

/** Every number on the pricing parts is worked out from these and from `levels`. */
export type PricingConfig = {
  /** Pack sizes in submissions. The smallest one is the smallest order. */
  packs: Record<Market, number[]>;
  /** % off for each student in a group of 2 / a group of 3 */
  group2Discount: number;
  group3Discount: number;
  extras: {
    /** One agreed referral. */
    referral: Price;
    freshCombo: Array<{ submissions: number; referrals: number; priceUsd: Price }>;
    /** One tailored résumé / one cover letter. */
    atsResume: Price;
    coverLetter: Price;
  };
};

export type SiteConfig = {
  /** E.164, e.g. "+85212345678". Empty hides every WhatsApp button. */
  whatsappNumber: string;
  /** Text pre-filled in the WhatsApp chat. */
  whatsappMessage: string;
  wechatId: string;
  /** Path in /public, e.g. "/wechat-qr.png". */
  wechatQrImage: string;
  /** WeCom "Contact me" link (https://work.weixin.qq.com/…). When set, every WeChat button opens it and "Chat with us" shows its QR code. */
  wecomContactUrl: string;
  /** Student portal address. Empty hides every "Student log in" link. */
  studentLoginUrl: string;
  email: string;
  legalName: string;
  registeredAddress: string;
  officeLocations: string;
  /** e.g. "Monday to Saturday, 9:00–21:00" */
  replyHours: string;
  /** e.g. "Hong Kong time" */
  timeZone: string;
  /** Partner form, e.g. "one working day" */
  replyTime: string;
  /** FAQ "How soon do submissions start?", e.g. "Within 2 working days" */
  startTimeline: string;
  levels: LevelConfig[];
  pricing: PricingConfig;
  /** e.g. "7 working days" */
  refundTime: string;
  counters: Counters;
  /** e.g. "Counted from our records · December 2026" */
  countersCaption: string;
  /** Same caption on the Chinese home, e.g. "数据来自我们的记录 · 2026 年 12 月" */
  countersCaptionZh: string;
  /** Shown under "What is SynthLink?", e.g. "December 2026" */
  lastUpdated: string;
  social: {
    xiaohongshu: string;
    wechatOfficialAccount: string;
    zhihu: string;
    linkedin: string;
  };
  termsUrl: string;
  partnerTermsUrl: string;
  /** Privacy policy: "We keep your details for {privacyRetention}." e.g. "12 months after our last message to you" */
  privacyRetention: string;
};
