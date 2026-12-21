export type Counters = {
  offers: number | null;
  interviews: number | null;
  referralsAgreed: number | null;
  studentsServed: number | null;
};

export type SiteConfig = {
  /** E.164, e.g. "+85212345678". Empty hides every WhatsApp button. */
  whatsappNumber: string;
  /** Text pre-filled in the WhatsApp chat. */
  whatsappMessage: string;
  wechatId: string;
  /** Path in /public, e.g. "/wechat-qr.png". */
  wechatQrImage: string;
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
  /** Display string, e.g. "US$100" */
  setupFee: string;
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
