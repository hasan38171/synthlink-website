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
  // Filled in with the Chinese home page (Part 9).
  return enChrome();
}
