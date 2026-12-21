import Link from "next/link";
import { chrome, type Locale } from "@/lib/i18n";
import { hasWechat, whatsappUrl } from "@/lib/config";
import { Mark, WeChatIcon, WhatsAppIcon } from "./icons";
import { MobileMenu } from "./mobile-menu";
import { cx } from "./ui";

export function Header({ current, locale = "en" }: { current?: string; locale?: Locale }) {
  const t = chrome(locale);
  const wa = whatsappUrl();
  const wechatHref = locale === "zh" ? "/zh#start" : "/contact#wechat";
  const showWechat = hasWechat();

  return (
    <>
      <div className="on-dark flex flex-wrap items-center justify-center gap-x-3.5 gap-y-1.5 bg-deep-green px-side py-2.5 text-center text-sm text-white">
        <span>{t.announcement}</span>
        <Link href={t.announcementHref} className="font-semibold text-light-green no-underline hover:text-white">
          {t.announcementCta}
        </Link>
      </div>
      <header className="sticky top-0 z-30 border-b border-line bg-white px-side">
        <div className="mx-auto flex min-h-[72px] max-w-container items-center gap-2 lg2:gap-4">
          <Link href={t.homeHref} aria-label={t.homeLabel} className="flex shrink-0 items-center gap-2.5 text-ink no-underline hover:text-ink">
            <Mark size={36} />
            <span className="font-heading text-[21px] font-extrabold tracking-[-0.02em] desk:max-lg2:sr-only">SynthLink</span>
          </Link>
          <nav aria-label="Main" className="hidden min-w-0 flex-auto items-center justify-center gap-0.5 desk:flex lg2:gap-1">
            {t.nav.map((item) => {
              const active = item.key === current;
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cx(
                    "rounded-pill px-1.5 py-3 text-[14px] whitespace-nowrap no-underline lg2:px-2.5 lg2:text-[15px]",
                    active ? "font-semibold text-green" : "font-medium text-text-2 hover:text-green",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="ml-auto flex shrink-0 items-center gap-1.5 lg2:gap-2">
            {t.langLabel ? (
              <Link
                href={t.langHref}
                hrefLang={t.langCode}
                lang={t.langCode}
                className="flex min-h-[44px] items-center px-2 text-[15px] font-medium text-ink no-underline hover:text-green lg2:px-2.5"
              >
                {t.langLabel}
              </Link>
            ) : null}
            {wa ? (
              <a href={wa} target="_blank" rel="noopener noreferrer" className="hidden min-h-[44px] items-center gap-[7px] rounded-pill border border-mint-line px-3.5 text-sm font-semibold text-green no-underline hover:border-green wide:flex">
                <WhatsAppIcon size={18} />
                WhatsApp
              </a>
            ) : null}
            {showWechat ? (
              <Link href={wechatHref} className="hidden min-h-[44px] items-center gap-[7px] rounded-pill border border-mint-line px-3.5 text-sm font-semibold text-green no-underline hover:border-green wide:flex">
                <WeChatIcon size={18} />
                {t.wechat}
              </Link>
            ) : null}
            <Link
              href={t.ctaHref}
              className="hidden min-h-[44px] items-center rounded-pill bg-green px-4 text-[14px] font-semibold whitespace-nowrap text-white no-underline hover:bg-green-hover hover:text-white desk:flex lg2:px-5 lg2:text-[15px]"
            >
              {t.cta}
            </Link>
            <MobileMenu
              openLabel={t.menuOpen}
              closeLabel={t.menuClose}
              nav={t.nav}
              current={current}
              whatsapp={wa}
              wechatHref={showWechat ? wechatHref : ""}
              wechatLabel={t.wechat}
              cta={t.cta}
              ctaHref={t.ctaHref}
            />
          </div>
        </div>
      </header>
    </>
  );
}
