import { siWechat, siWhatsapp } from "simple-icons";

type IconProps = { size?: number; className?: string };

/** SynthLink mark: two linked rings. */
export function Mark({ size = 36, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" className={className}>
      <rect width="48" height="48" rx="12" className="fill-green" />
      <rect x="8" y="17" width="20" height="14" rx="7" fill="none" className="stroke-white" strokeWidth="4" />
      <rect x="20" y="17" width="20" height="14" rx="7" fill="none" className="stroke-light-green" strokeWidth="4" />
    </svg>
  );
}

/**
 * Official WhatsApp / WeChat glyphs (simple-icons). Per each brand's rules the
 * glyph is shown unaltered, in the brand colour or in plain white/black.
 * `tone="brand"` = brand colour, `tone="white"` = white (on green/dark buttons).
 */
type BrandProps = IconProps & { tone?: "brand" | "white" };

export function WhatsAppIcon({ size = 18, className = "", tone = "brand" }: BrandProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={`${tone === "brand" ? "fill-whatsapp" : "fill-white"} shrink-0 ${className}`}>
      <path d={siWhatsapp.path} />
    </svg>
  );
}

export function WeChatIcon({ size = 18, className = "", tone = "brand" }: BrandProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={`${tone === "brand" ? "fill-wechat" : "fill-white"} shrink-0 ${className}`}>
      <path d={siWechat.path} />
    </svg>
  );
}

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function CheckIcon({ size = 18, className = "" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...stroke} strokeWidth="2.4" aria-hidden="true" className={`shrink-0 text-green ${className}`}>
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

export function CrossIcon({ size = 22, className = "" }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...stroke} strokeWidth="2.2" aria-hidden="true" className={`shrink-0 text-error-red ${className}`}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export function SendIcon({ size = 26 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...stroke} strokeWidth="1.9" aria-hidden="true" className="text-green">
      <path d="M21 3 10 14" />
      <path d="M21 3l-7 18-4-7-7-4z" />
    </svg>
  );
}

export function PeopleIcon({ size = 26 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...stroke} strokeWidth="1.9" aria-hidden="true" className="text-green">
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5" />
      <path d="M16 4.5a3.5 3.5 0 0 1 0 7" />
      <path d="M18 14.8c1.8.7 3 2.4 3.5 5.2" />
    </svg>
  );
}

export function DocIcon({ size = 26 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...stroke} strokeWidth="1.9" aria-hidden="true" className="text-green">
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
      <path d="M14 3v5h5" />
      <path d="M9 13h6M9 17h6" />
    </svg>
  );
}

export function MailIcon({ size = 26 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...stroke} strokeWidth="1.9" aria-hidden="true" className="text-green">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3.5 6.5 12 13l8.5-6.5" />
    </svg>
  );
}

export function SearchIcon({ size = 20 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...stroke} strokeWidth="2" aria-hidden="true" className="shrink-0 text-stone">
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-3.5-3.5" />
    </svg>
  );
}

export function MenuIcon({ size = 22 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...stroke} strokeWidth="2" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function CloseIcon({ size = 22 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...stroke} strokeWidth="2" aria-hidden="true">
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export function ChatIcon({ size = 20 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...stroke} strokeWidth="1.9" aria-hidden="true">
      <path d="M20.5 11.5a8.5 8.5 0 0 1-12.4 7.6L3.5 20.5l1.4-4.4A8.5 8.5 0 1 1 20.5 11.5z" />
      <circle cx="8.5" cy="11.5" r="0.6" />
      <circle cx="12" cy="11.5" r="0.6" />
      <circle cx="15.5" cy="11.5" r="0.6" />
    </svg>
  );
}
