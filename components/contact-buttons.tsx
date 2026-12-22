import type { ReactNode } from "react";
import { wechatUrl, whatsappUrl } from "@/lib/config";
import type { Locale } from "@/lib/i18n";
import { ButtonLink } from "./ui";
import { WeChatIcon, WhatsAppIcon } from "./icons";

type Btn = { variant?: "primary" | "outline" | "light" | "darkOutline"; size?: "lg" | "md" | "block"; className?: string; label?: string; icon?: boolean };

/** "Chat on WhatsApp" — renders nothing when no WhatsApp number is set. */
export function WhatsAppButton({ variant = "primary", size = "lg", className, label = "Chat on WhatsApp", icon = false }: Btn) {
  const url = whatsappUrl();
  if (!url) return null;
  return (
    <ButtonLink href={url} variant={variant} size={size} className={className}>
      {icon ? <WhatsAppIcon size={20} tone={variant === "primary" ? "white" : "brand"} /> : null}
      {label}
    </ButtonLink>
  );
}

/** "Add us on WeChat" — opens the WeCom link, else the WeChat ID / QR card; nothing when none is set. */
export function WeChatButton({ variant = "outline", size = "lg", className, label = "Add us on WeChat", icon = false, href = "/contact#wechat" }: Btn & { href?: string }) {
  const url = wechatUrl(href);
  if (!url) return null;
  return (
    <ButtonLink href={url} variant={variant} size={size} className={className}>
      {icon ? <WeChatIcon size={20} tone={variant === "primary" ? "white" : "brand"} /> : null}
      {label}
    </ButtonLink>
  );
}

/**
 * WhatsApp + WeChat buttons for CTA bands. When neither channel is set the band
 * would be empty, so `fallback` is shown instead.
 */
export function ChatButtons({
  primary = "primary",
  secondary = "outline",
  fallback,
  locale = "en",
  size,
}: {
  primary?: Btn["variant"];
  secondary?: Btn["variant"];
  fallback: ReactNode;
  locale?: Locale;
  size?: Btn["size"];
}) {
  const zh = locale === "zh";
  if (!whatsappUrl() && !wechatUrl()) return <>{fallback}</>;
  return (
    <>
      <WhatsAppButton variant={primary} size={size} label={zh ? "WhatsApp 咨询" : undefined} />
      <WeChatButton
        variant={whatsappUrl() ? secondary : primary}
        size={size}
        label={zh ? "添加微信" : undefined}
        href={zh ? "/zh#start" : undefined}
      />
    </>
  );
}
