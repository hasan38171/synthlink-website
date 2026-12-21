import siteConfig from "@/site.config";
import emptyConfig from "@/tests/fixtures/empty.config";
import sampleConfig from "@/tests/fixtures/sample.config";
import type { SiteConfig } from "./config-types";

/**
 * The config the site renders with. CI sets SITE_CONFIG_FIXTURE=empty|sample
 * at build time to prove the site works with an empty and a filled config.
 */
function pick(): SiteConfig {
  switch (process.env.SITE_CONFIG_FIXTURE) {
    case "empty":
      return emptyConfig;
    case "sample":
      return sampleConfig;
    default:
      return siteConfig;
  }
}

const raw = pick();

const trim = (v: string) => (v ?? "").trim();

export const config: SiteConfig = {
  ...raw,
  whatsappNumber: trim(raw.whatsappNumber),
  wechatId: trim(raw.wechatId),
  wechatQrImage: trim(raw.wechatQrImage),
  email: trim(raw.email),
};

export const SITE_URL = "https://synthlinkglobal.com";

/** wa.me link, or "" when no number is set. */
export function whatsappUrl(message = config.whatsappMessage): string {
  const digits = config.whatsappNumber.replace(/\D/g, "");
  if (!digits) return "";
  const text = trim(message);
  return `https://wa.me/${digits}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}

export const hasWhatsapp = () => whatsappUrl() !== "";
export const hasWechat = () => config.wechatId !== "" || config.wechatQrImage !== "";
export const hasEmail = () => config.email !== "";

/** Joins the non-empty parts. */
export function joinParts(parts: Array<string | null | undefined>, sep = " · "): string {
  return parts.map((p) => (p ?? "").trim()).filter(Boolean).join(sep);
}

export function socialLinks(): Array<{ key: string; label: string; url: string }> {
  const s = config.social;
  return [
    { key: "xiaohongshu", label: "Xiaohongshu", url: s.xiaohongshu },
    { key: "wechatOfficialAccount", label: "WeChat Official Account", url: s.wechatOfficialAccount },
    { key: "zhihu", label: "Zhihu", url: s.zhihu },
    { key: "linkedin", label: "LinkedIn", url: s.linkedin },
  ].filter((l) => trim(l.url) !== "");
}
