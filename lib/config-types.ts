export type Counters = {
  offers: number | null;
  interviews: number | null;
  referralsAgreed: number | null;
  studentsServed: number | null;
};

/** Prices in US dollars. Every number on the pricing parts is worked out from these. */
export type PricingConfig = {
  /** Price of one submission, e.g. 1.2 */
  perSubmission: number;
  /** Smallest order per student, e.g. 100 */
  minimum: number;
  /** % off for each student in a group of 2 / a group of 3 */
  group2Discount: number;
  group3Discount: number;
  /** Premium price of one submission; "" shows "Price on request". */
  premiumPerSubmission: number | string;
};

export type SiteConfig = {
  /** E.164, e.g. "+85212345678". Empty hides every WhatsApp button. */
  whatsappNumber: string;
  /** Text pre-filled in the WhatsApp chat. */
  whatsappMessage: string;
  wechatId: string;
  /** Path in /public, e.g. "/wechat-qr.png". */
  wechatQrImage: string;
  /** WeCom "Contact me" link (https://work.weixin.qq.com/ca/…). When set, every WeChat button opens it. */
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
