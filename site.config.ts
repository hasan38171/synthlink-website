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
  email: "",

  legalName: "",
  registeredAddress: "",
  officeLocations: "",

  replyHours: "", // e.g. "9:00–21:00, Monday to Saturday"
  timeZone: "", // e.g. "Hong Kong time"
  replyTime: "", // partner form, e.g. "one working day"
  startTimeline: "", // e.g. "Within 2 working days"

  setupFee: "", // e.g. "US$100" — must be set before the production launch
  refundTime: "", // e.g. "7 working days"

  counters: { offers: null, interviews: null, referralsAgreed: null, studentsServed: null },
  countersCaption: "", // e.g. "Counted from our records · December 2026"
  lastUpdated: "December 2026",

  social: { xiaohongshu: "", wechatOfficialAccount: "", zhihu: "", linkedin: "" },

  termsUrl: "",
  partnerTermsUrl: "",

  privacyRetention: "", // e.g. "12 months after our last message, unless you ask us to delete it sooner"
};

export default siteConfig;
