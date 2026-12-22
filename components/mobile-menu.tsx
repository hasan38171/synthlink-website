"use client";

import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import type { NavItem } from "@/lib/i18n";
import { SmartLink } from "./ui";
import { CloseIcon, MenuIcon, WeChatIcon, WhatsAppIcon } from "./icons";

/** Phone menu (below 760 px): 44×44 button, aria-expanded, Esc closes. */
export function MobileMenu({
  openLabel,
  closeLabel,
  nav,
  current,
  whatsapp,
  wechatHref,
  wechatLabel,
  cta,
  ctaHref,
  login,
  loginHref,
}: {
  openLabel: string;
  closeLabel: string;
  nav: NavItem[];
  current?: string;
  whatsapp: string;
  wechatHref: string;
  wechatLabel: string;
  cta: string;
  ctaHref: string;
  login: string;
  loginHref: string;
}) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);

  const close = useCallback((focusButton = false) => {
    setOpen(false);
    if (focusButton) buttonRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close(true);
    };
    const onResize = () => {
      if (window.innerWidth >= 760) close();
    };
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open, close]);

  const chip =
    "flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-pill border border-mint-line px-4 text-[15px] font-semibold text-green no-underline";

  return (
    <div className="desk:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-label={open ? closeLabel : openLabel}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
        className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-input border border-line bg-white text-ink"
      >
        {open ? <CloseIcon /> : <MenuIcon />}
      </button>
      <div
        id={panelId}
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-72px)] overflow-y-auto border-b border-line bg-white px-side pt-2 pb-6 shadow-[0_16px_30px] shadow-deep-green/10"
      >
        <nav aria-label="Main" className="flex flex-col">
          {nav.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              onClick={() => close()}
              aria-current={item.key === current ? "page" : undefined}
              className={`flex min-h-[48px] items-center border-b border-line-soft text-[17px] no-underline ${
                item.key === current ? "font-semibold text-green" : "font-medium text-ink"
              }`}
            >
              {item.label}
            </Link>
          ))}
          {loginHref ? (
            <SmartLink
              href={loginHref}
              onClick={() => close()}
              className="flex min-h-[48px] items-center border-b border-line-soft text-[17px] font-medium text-ink no-underline"
            >
              {login}
            </SmartLink>
          ) : null}
        </nav>
        {whatsapp || wechatHref ? (
          <div className="mt-4 flex gap-2.5">
            {whatsapp ? (
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={chip}>
                <WhatsAppIcon size={18} />
                WhatsApp
              </a>
            ) : null}
            {wechatHref ? (
              <SmartLink href={wechatHref} onClick={() => close()} className={chip}>
                <WeChatIcon size={18} />
                {wechatLabel}
              </SmartLink>
            ) : null}
          </div>
        ) : null}
        <Link
          href={ctaHref}
          onClick={() => close()}
          className="mt-3 flex min-h-[52px] items-center justify-center rounded-pill bg-green px-5 text-[17px] font-semibold text-white no-underline hover:bg-green-hover hover:text-white"
        >
          {cta}
        </Link>
      </div>
    </div>
  );
}
