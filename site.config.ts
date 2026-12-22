import type { SiteConfig } from "./lib/config-types";

/**
 * SynthLink site settings. Edit the values; no code changes needed.
 *
 * RULE: every value may be empty ("" or null). An empty value hides the
 * element that uses it — nothing in [SQUARE BRACKETS] ever reaches the site.
 */
const siteConfig: SiteConfig = {
  whatsappNumber: "", // E.164, e.g. "+85212345678"
  whatsappMessage: "Hi SynthLink, I'd like my 5 free sample positions.",
  wechatId: "",
  wechatQrImage: "", // put the file in /public and write its path, e.g. "/wechat-qr.png"
  // WeCom "Contact me" link: every WeChat button opens it, and "Chat with us" shows its QR code
  wecomContactUrl: "https://work.weixin.qq.com/u/vc0387748b8db8d1d7?v=5.0.13.86656&bb=2c0e7aadf1",
  studentLoginUrl: "https://student.synthlinkglobal.com/login", // empty hides every "Student log in" link
  email: "",

  legalName: "",
  registeredAddress: "",
  officeLocations: "",

  replyHours: "", // e.g. "9:00–21:00, Monday to Saturday"
  timeZone: "", // e.g. "Hong Kong time"
  replyTime: "", // partner form, e.g. "one working day"
  startTimeline: "", // e.g. "Within 2 working days"

  // The three levels. Prices in US dollars; "" shows "Price on request". Every price on the site follows.
  levels: [
    {
      id: "standard",
      name: { en: "Standard", zh: "标准" },
      line: {
        en: "Matched by title: title, location, job type and experience level.",
        zh: "按职位名、地点、岗位类型与经验级别匹配投递。",
      },
      priceUsdPerSubmission: 1.2,
      priceUsdPerSubmissionHk: "",
      groupDiscount: true,
    },
    {
      id: "precision",
      name: { en: "Precision", zh: "精准" },
      line: {
        en: "Every job description read in full; duties matched to your résumé and LinkedIn.",
        zh: "逐条阅读 JD，职责与简历及 LinkedIn 匹配。",
      },
      priceUsdPerSubmission: "",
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
      priceUsdPerSubmission: "",
      priceUsdPerSubmissionHk: "",
      groupDiscount: false,
    },
  ],
  pricing: {
    packs: { us: [100, 200, 300], hk: [50, 100, 150] }, // submissions; the smallest is the smallest order
    group2Discount: 20, // % off for each student in a group of 2
    group3Discount: 30, // % off for each student in a group of 3
    extras: {
      referral: "", // one agreed referral
      freshCombo: [
        { submissions: 100, referrals: 10, priceUsd: "" },
        { submissions: 200, referrals: 15, priceUsd: "" },
        { submissions: 300, referrals: 20, priceUsd: "" },
      ],
      atsResume: "", // one tailored résumé
      coverLetter: "", // one cover letter
    },
  },
  refundTime: "", // e.g. "7 working days"

  counters: { offers: null, interviews: null, referralsAgreed: null, studentsServed: null },
  countersCaption: "", // e.g. "Counted from our records · December 2026"
  countersCaptionZh: "", // Chinese home, e.g. "数据来自我们的记录 · 2026 年 12 月"
  lastUpdated: "December 2026",

  social: { xiaohongshu: "", wechatOfficialAccount: "", zhihu: "", linkedin: "" },

  termsUrl: "",
  partnerTermsUrl: "",

  privacyRetention: "", // "We keep your details for …", e.g. "12 months after our last message to you"
};

export default siteConfig;
