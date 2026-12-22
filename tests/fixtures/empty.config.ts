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
  // prices are numbers, so they can't be empty; only the Premium price can
  pricing: { perSubmission: 1.2, minimum: 100, group2Discount: 20, group3Discount: 30, premiumPerSubmission: "" },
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
