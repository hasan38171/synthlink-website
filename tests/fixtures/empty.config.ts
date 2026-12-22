import type { SiteConfig } from "../../lib/config-types";

/** CI fixture: every value empty. The site must render with no contact items and no brackets. */
const emptyConfig: SiteConfig = {
  whatsappNumber: "",
  whatsappMessage: "",
  wechatId: "",
  wechatQrImage: "",
  wecomContactUrl: "",
  studentLoginUrl: "",
  email: "",
  legalName: "",
  registeredAddress: "",
  officeLocations: "",
  replyHours: "",
  timeZone: "",
  replyTime: "",
  startTimeline: "",
  // every price empty: "Price on request" everywhere
  levels: [
    {
      id: "standard",
      name: { en: "Standard", zh: "标准" },
      line: {
        en: "Matched by title: title, location, job type and experience level.",
        zh: "按职位名、地点、岗位类型与经验级别匹配投递。",
      },
      priceUsdPerSubmission: "",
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
    packs: { us: [100, 200, 300], hk: [50, 100, 150] },
    group2Discount: 20,
    group3Discount: 30,
    extras: {
      referral: "",
      freshCombo: [
        { submissions: 100, referrals: 10, priceUsd: "" },
        { submissions: 200, referrals: 15, priceUsd: "" },
        { submissions: 300, referrals: 20, priceUsd: "" },
      ],
      atsResume: "",
      coverLetter: "",
    },
  },
  refundTime: "",
  counters: { offers: null, interviews: null, referralsAgreed: null, studentsServed: null },
  countersCaption: "",
  countersCaptionZh: "",
  lastUpdated: "",
  social: { xiaohongshu: "", wechatOfficialAccount: "", zhihu: "", linkedin: "" },
  termsUrl: "",
  partnerTermsUrl: "",
  privacyRetention: "",
};

export default emptyConfig;
