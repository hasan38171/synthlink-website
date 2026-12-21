import type { ReactNode } from "react";
import { hasWechat, whatsappUrl } from "@/lib/config";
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

/** "Add us on WeChat" — links to the WeChat ID / QR card; nothing when neither is set. */
export function WeChatButton({ variant = "outline", size = "lg", className, label = "Add us on WeChat", icon = false, href = "/contact#wechat" }: Btn & { href?: string }) {
  if (!hasWechat()) return null;
  return (
    <ButtonLink href={href} variant={variant} size={size} className={className}>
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
}: {
  primary?: Btn["variant"];
  secondary?: Btn["variant"];
  fallback: ReactNode;
}) {
  if (!whatsappUrl() && !hasWechat()) return <>{fallback}</>;
  return (
    <>
      <WhatsAppButton variant={primary} />
      <WeChatButton variant={whatsappUrl() ? secondary : primary} />
    </>
  );
}
