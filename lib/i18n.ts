import { config } from "./config";
import { routes, pendingRoutes } from "./routes";

export type Locale = "en" | "zh";

export type NavItem = { label: string; href: string; key: string };

export type Chrome = {
  announcement: string;
  announcementCta: string;
  announcementHref: string;
  homeHref: string;
  homeLabel: string;
  nav: NavItem[];
  langLabel: string;
  langHref: string;
  langCode: string;
  cta: string;
  ctaHref: string;
  wechat: string;
  /** "Student log in" link; "" when no portal address is set. */
  login: string;
  loginHref: string;
  menuOpen: string;
  menuClose: string;
  tagline: string;
  email: string;
  footerCols: Array<{ title: string; links: NavItem[] }>;
  disclaimer: string;
  chat: string;
  chatAria: string;
  contactHref: string;
};

export function chrome(locale: Locale): Chrome {
  if (locale === "zh") return zhChrome();
  return enChrome();
}

function enChrome(): Chrome {
  const legal: NavItem[] = [];
  if (pendingRoutes.privacy) legal.push({ key: "privacy", label: "Privacy policy", href: "/privacy" });
  if (config.termsUrl) legal.push({ key: "terms", label: "Terms of service", href: config.termsUrl });
  if (pendingRoutes.refundPolicy) legal.push({ key: "refund", label: "Refund policy", href: "/refund-policy" });
  if (config.partnerTermsUrl) legal.push({ key: "partner", label: "Partner terms", href: config.partnerTermsUrl });

  return {
    announcement: "Free: 5 sample positions matched to your requirements, within 48 hours.",
    announcementCta: "Get yours →",
    announcementHref: "/contact#start",
    homeHref: routes.home,
    homeLabel: "SynthLink home",
    nav: [
      { key: "services", label: "Services", href: routes.services },
      { key: "pricing", label: "Pricing", href: routes.pricing },
      { key: "how", label: "How it works", href: routes.howItWorks },
      { key: "wins", label: "Wall of Wins", href: routes.wallOfWins },
      { key: "agencies", label: "For agencies", href: routes.agencies },
      { key: "blog", label: "Blog", href: routes.blog },
      { key: "faq", label: "FAQ", href: routes.faq },
    ],
    langLabel: pendingRoutes.zh ? "中文" : "",
    langHref: "/zh",
    langCode: "zh-Hans",
    cta: "Get 5 free positions",
    ctaHref: "/contact#start",
    wechat: "WeChat",
    login: "Student log in",
    loginHref: config.studentLoginUrl,
    menuOpen: "Open menu",
    menuClose: "Close menu",
    tagline:
      "Résumé submission, internal referrals and ATS résumés for international students. Real people apply; every submission is on record.",
    email: "Email",
    footerCols: [
      {
        title: "Services",
        links: [
          { key: "s1", label: "Résumé submission", href: "/services#services" },
          { key: "s2", label: "Internal referral", href: "/services#services" },
          { key: "s3", label: "ATS résumé + cover letter", href: "/services#services" },
          { key: "s4", label: "Packages", href: "/services#packages" },
          { key: "s5", label: "Pricing", href: routes.pricing },
        ],
      },
      {
        title: "Company",
        links: [
          { key: "about", label: "About us", href: routes.about },
          { key: "wins", label: "Wall of Wins", href: routes.wallOfWins },
          { key: "agencies", label: "For agencies", href: routes.agencies },
          { key: "blog", label: "Blog", href: routes.blog },
          { key: "faq", label: "FAQ", href: routes.faq },
          { key: "contact", label: "Contact", href: routes.contact },
          ...(config.studentLoginUrl ? [{ key: "login", label: "Student log in", href: config.studentLoginUrl }] : []),
        ],
      },
      ...(legal.length ? [{ title: "Legal", links: legal }] : []),
    ],
    disclaimer:
      "Company names show where students received referrals, interviews or offers; they do not endorse SynthLink.",
    chat: "Chat with us",
    chatAria: "Chat with us on WhatsApp",
    contactHref: routes.contact,
  };
}

function zhChrome(): Chrome {
  const legal: NavItem[] = [
    { key: "privacy", label: "隐私政策", href: "/privacy" },
    ...(config.termsUrl ? [{ key: "terms", label: "服务条款", href: config.termsUrl }] : []),
    { key: "refund", label: "退款政策", href: "/refund-policy" },
    ...(config.partnerTermsUrl ? [{ key: "partner", label: "合作条款", href: config.partnerTermsUrl }] : []),
  ];
  return {
    announcement: "免费：48小时内，按你的要求匹配 5 个职位样本。",
    announcementCta: "立即领取 →",
    announcementHref: "/zh#start",
    homeHref: "/zh",
    homeLabel: "SynthLink 首页",
    nav: [
      { key: "services", label: "服务", href: "/zh#services" },
      { key: "pricing", label: "价格", href: "/zh#pricing" },
      { key: "how", label: "流程", href: "/zh#how" },
      { key: "wins", label: "喜报墙", href: routes.wallOfWins },
      { key: "agencies", label: "机构合作", href: "/zh#agencies" },
      { key: "blog", label: "博客", href: routes.blog },
      { key: "faq", label: "常见问题", href: "/zh#faq" },
    ],
    langLabel: "English",
    langHref: "/",
    langCode: "en",
    cta: "免费领取 5 个职位",
    ctaHref: "/zh#start",
    wechat: "微信",
    login: "学员登录",
    loginHref: config.studentLoginUrl,
    menuOpen: "打开菜单",
    menuClose: "关闭菜单",
    tagline: "面向留学生的简历投递、内推与 ATS 简历服务。真人投递，每一次投递都有记录。",
    email: "邮箱",
    footerCols: [
      {
        title: "服务",
        links: [
          { key: "s1", label: "简历投递", href: "/zh#services" },
          { key: "s2", label: "内推", href: "/zh#services" },
          { key: "s3", label: "ATS 简历与求职信", href: "/zh#services" },
          { key: "s4", label: "套餐", href: "/zh#packages" },
          { key: "s5", label: "价格", href: "/zh#pricing" },
        ],
      },
      {
        title: "公司",
        links: [
          { key: "about", label: "关于我们", href: routes.about },
          { key: "wins", label: "喜报墙", href: routes.wallOfWins },
          { key: "agencies", label: "机构合作", href: "/zh#agencies" },
          { key: "blog", label: "博客", href: routes.blog },
          { key: "faq", label: "常见问题", href: "/zh#faq" },
          { key: "contact", label: "联系我们", href: "/zh#start" },
          ...(config.studentLoginUrl ? [{ key: "login", label: "学员登录", href: config.studentLoginUrl }] : []),
        ],
      },
      { title: "条款", links: legal },
    ],
    disclaimer: "公司名称仅表示学员获得内推、面试或录用的雇主，不代表其为 SynthLink 背书。",
    chat: "联系我们",
    chatAria: "通过 WhatsApp 联系我们",
    contactHref: "/zh#start",
  };
}
