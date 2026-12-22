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
  wecomContactUrl: "", // WeCom "Contact me" link, https://work.weixin.qq.com/ca/… — when set, every WeChat button opens it
  studentLoginUrl: "https://student.synthlinkglobal.com/login", // empty hides every "Student log in" link
  email: "",

  legalName: "",
  registeredAddress: "",
  officeLocations: "",

  replyHours: "", // e.g. "9:00–21:00, Monday to Saturday"
  timeZone: "", // e.g. "Hong Kong time"
  replyTime: "", // partner form, e.g. "one working day"
  startTimeline: "", // e.g. "Within 2 working days"

  // US dollars. Change a number here and every price on the site follows.
  pricing: {
    perSubmission: 1.2,
    minimum: 100, // submissions per student
    group2Discount: 20, // % off for each student in a group of 2
    group3Discount: 30, // % off for each student in a group of 3
    premiumPerSubmission: "", // e.g. 2.5 — empty shows "Price on request"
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
