import type { SiteConfig } from "../../lib/config-types";

/** CI fixture: every value filled with FAKE data (never real contact details). */
const sampleConfig: SiteConfig = {
  whatsappNumber: "+85200000000",
  whatsappMessage: "Hello from the sample config",
  wechatId: "sample-wechat-id",
  wechatQrImage: "/brand/synthlink-mark-512.png",
  email: "hello@example.com",
  legalName: "Sample Company Limited",
  registeredAddress: "1 Sample Road, Sample City",
  officeLocations: "Sample City",
  replyHours: "9:00–18:00",
  timeZone: "Sample time",
  replyTime: "one sample day",
  startTimeline: "Within 2 sample days",
  setupFee: "US$1",
  refundTime: "7 sample days",
  counters: { offers: 1, interviews: 2, referralsAgreed: null, studentsServed: 4 },
  countersCaption: "Sample caption · December 2026",
  countersCaptionZh: "样例说明 · 2026 年 12 月",
  lastUpdated: "December 2026",
  social: {
    xiaohongshu: "https://example.com/xiaohongshu",
    wechatOfficialAccount: "https://example.com/wechat-oa",
    zhihu: "https://example.com/zhihu",
    linkedin: "https://example.com/linkedin",
  },
  termsUrl: "https://example.com/terms",
  partnerTermsUrl: "https://example.com/partner-terms",
  privacyRetention: "12 sample months",
};

export default sampleConfig;
