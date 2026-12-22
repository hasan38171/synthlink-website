import type { Metadata } from "next";
import { config, SITE_URL, socialLinks, whatsappUrl } from "./config";
import { levelUnit, minimumOrder } from "./pricing";

export const SITE_NAME = "SynthLink";

export function absolute(path: string) {
  return path === "/" ? SITE_URL : `${SITE_URL}${path}`;
}

/** Per-page metadata: title (≤60), description (≤155), canonical, Open Graph, Twitter. */
export function pageMetadata({
  path,
  title,
  description,
  locale = "en_US",
  languages,
}: {
  path: string;
  title: string;
  description: string;
  locale?: string;
  languages?: Record<string, string>;
}): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: absolute(path), ...(languages ? { languages } : {}) },
    openGraph: {
      type: "website",
      url: absolute(path),
      siteName: SITE_NAME,
      title,
      description,
      locale,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

/** Removes keys whose value is empty ("" / null / undefined / []). */
function clean<T extends Record<string, unknown>>(o: T): T {
  return Object.fromEntries(
    Object.entries(o).filter(([, v]) => !(v === "" || v === null || v === undefined || (Array.isArray(v) && v.length === 0))),
  ) as T;
}

export function organizationLd() {
  const contactPoint = [];
  if (config.whatsappNumber) {
    contactPoint.push(
      clean({
        "@type": "ContactPoint",
        contactType: "customer support",
        name: "WhatsApp",
        telephone: config.whatsappNumber,
        url: whatsappUrl(""),
        availableLanguage: ["en", "zh"],
        areaServed: ["US", "HK"],
      }),
    );
  }
  if (config.wechatId) {
    contactPoint.push({
      "@type": "ContactPoint",
      contactType: "customer support",
      name: "WeChat",
      identifier: config.wechatId,
      availableLanguage: ["en", "zh"],
      areaServed: ["US", "HK"],
    });
  }
  if (config.email) {
    contactPoint.push({
      "@type": "ContactPoint",
      contactType: "customer support",
      email: config.email,
      availableLanguage: ["en", "zh"],
      areaServed: ["US", "HK"],
    });
  }
  return clean({
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    legalName: config.legalName,
    url: SITE_URL,
    logo: `${SITE_URL}/brand/synthlink-mark-512.png`,
    email: config.email,
    address: config.registeredAddress,
    areaServed: [
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "Hong Kong" },
    ],
    availableLanguage: ["en", "zh"],
    contactPoint,
    sameAs: socialLinks().map((s) => s.url),
  });
}

export function websiteLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: ["en", "zh-Hans"],
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}

export function breadcrumbLd(items: Array<{ name: string; path: string }>) {
  const all = [{ name: "Home", path: "/" }, ...items];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absolute(it.path),
    })),
  };
}

export type QA = { q: string; a: string };

export function faqLd(items: QA[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((it) => ({
      "@type": "Question",
      name: it.q,
      acceptedAnswer: { "@type": "Answer", text: it.a },
    })),
  };
}

export function serviceLd(s: { name: string; description: string; counted: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    serviceType: s.name,
    description: `${s.description} Counted: ${s.counted.toLowerCase()}.`,
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: [
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "Hong Kong" },
    ],
    audience: { "@type": "Audience", audienceType: "International students and graduates" },
    url: `${SITE_URL}/services#services`,
  };
}

/** /pricing: one Offer per level that has a United States price. */
export function submissionOfferLd() {
  return config.levels.flatMap((l) => {
    const unit = levelUnit(l, "us");
    if (unit === null) return [];
    const name = `Résumé submission · ${l.name.en}`;
    return {
    "@context": "https://schema.org",
    "@type": "Offer",
    name,
    price: (unit / 100).toFixed(2),
    priceCurrency: "USD",
    eligibleQuantity: { "@type": "QuantitativeValue", minValue: minimumOrder(config.pricing, "us"), unitText: "submission" },
    url: absolute("/pricing"),
    itemOffered: { "@type": "Service", name, provider: { "@id": `${SITE_URL}/#organization` } },
    offeredBy: { "@id": `${SITE_URL}/#organization` },
    };
  });
}

export function webPageLd(type: "AboutPage" | "ContactPage", path: string, name: string, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": type,
    name,
    description,
    url: absolute(path),
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#organization` },
  };
}
