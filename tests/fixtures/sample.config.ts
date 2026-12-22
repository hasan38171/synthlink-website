import type { SiteConfig } from "../../lib/config-types";

/** CI fixture: every value filled with FAKE data (never real contact details). */
const sampleConfig: SiteConfig = {
  whatsappNumber: "+85200000000",
  whatsappMessage: "Hello from the sample config",
  wechatId: "sample-wechat-id",
  wechatQrImage: "/brand/synthlink-mark-512.png",
  wecomContactUrl: "https://work.weixin.qq.com/ca/sample",
  studentLoginUrl: "https://student.example.com/login",
  email: "hello@example.com",
  legalName: "Sample Company Limited",
  registeredAddress: "1 Sample Road, Sample City",
  officeLocations: "Sample City",
  replyHours: "9:00–18:00",
  timeZone: "Sample time",
  replyTime: "one sample day",
  startTimeline: "Within 2 sample days",
  // different from the real prices on purpose: proves that every number on the site follows the config
  levels: [
    {
      id: "standard",
      name: { en: "Standard", zh: "标准" },
      line: {
        en: "Matched by title: title, location, job type and experience level.",
        zh: "按职位名、地点、岗位类型与经验级别匹配投递。",
      },
      priceUsdPerSubmission: 2.35,
      priceUsdPerSubmissionHk: 2.05,
      groupDiscount: true,
    },
    {
      id: "precision",
      name: { en: "Precision", zh: "精准" },
      line: {
        en: "Every job description read in full; duties matched to your résumé and LinkedIn.",
        zh: "逐条阅读 JD，职责与简历及 LinkedIn 匹配。",
      },
      priceUsdPerSubmission: 3.15,
      priceUsdPerSubmissionHk: "",
      groupDiscount: false,
    },
    {
      id: "premium",
      name: { en: "Premium", zh: "国际生专享" },
      line: {
        en: "For international students: everything in Precision, on fresh roles from employers that sponsor visas.",
        zh: "包含精准版全部内容：新发布、直接雇主、支持签证的岗位。",
      },
      priceUsdPerSubmission: 4.5,
      priceUsdPerSubmissionHk: 5.25,
      groupDiscount: false,
    },
  ],
  pricing: {
    packs: { us: [60, 170, 280], hk: [40, 90, 130] },
    group2Discount: 10,
    group3Discount: 25,
    extras: {
      referral: 33,
      freshCombo: [
        { submissions: 110, referrals: 11, priceUsd: 410 },
        { submissions: 210, referrals: 16, priceUsd: 720.50 },
        { submissions: 310, referrals: 21, priceUsd: "" },
      ],
      atsResume: 17,
      coverLetter: 8.5,
    },
  },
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
