import type { SiteConfig } from "../../lib/config-types";

/** CI fixture: every value empty. The site must render with no contact items and no brackets. */
const emptyConfig: SiteConfig = {
  whatsappNumber: "",
  whatsappMessage: "",
  wechatId: "",
  wechatQrImage: "",
  email: "",
  legalName: "",
  registeredAddress: "",
  officeLocations: "",
  replyHours: "",
  timeZone: "",
  replyTime: "",
  startTimeline: "",
  setupFee: "",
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
