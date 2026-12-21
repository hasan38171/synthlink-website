import Link from "next/link";
import { chrome, type Locale } from "@/lib/i18n";
import { config, hasEmail, hasWechat, joinParts, socialLinks, whatsappUrl } from "@/lib/config";
import { Mark } from "./icons";

const year = new Date().getFullYear();

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  const cls = "flex min-h-[32px] items-center text-footer-text no-underline hover:text-white";
  if (/^https?:/.test(href)) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

export function Footer({ locale = "en" }: { locale?: Locale }) {
  const t = chrome(locale);
  const wa = whatsappUrl();
  const wechatHref = locale === "zh" ? "/zh#start" : "/contact#wechat";
  const chip = "flex min-h-[44px] items-center rounded-pill border border-footer-line px-4 font-semibold text-white no-underline hover:border-light-green hover:text-white";
  const social = socialLinks();

  return (
    <footer className="on-dark bg-deep-green px-side pt-16 pb-8 text-footer-text">
      <div className="mx-auto grid max-w-container grid-cols-[repeat(auto-fit,minmax(min(200px,100%),1fr))] gap-9 text-[15px]">
        <div className="flex flex-col gap-3.5">
          <div className="flex items-center gap-2.5">
            <Mark size={36} />
            <span className="font-heading text-[21px] font-extrabold tracking-[-0.02em] text-white">SynthLink</span>
          </div>
          <p className="max-w-[380px] leading-[1.6]">{t.tagline}</p>
          {wa || hasWechat() || hasEmail() ? (
            <div className="flex flex-wrap gap-2.5">
              {wa ? (
                <a href={wa} target="_blank" rel="noopener noreferrer" className={chip}>
                  WhatsApp
                </a>
              ) : null}
              {hasWechat() ? (
                <Link href={wechatHref} className={chip}>
                  {t.wechat}
                </Link>
              ) : null}
              {hasEmail() ? (
                <a href={`mailto:${config.email}`} className={chip}>
                  {t.email}
                </a>
              ) : null}
            </div>
          ) : null}
          {social.length ? (
            <ul className="m-0 flex list-none flex-wrap gap-x-4 gap-y-1 p-0">
              {social.map((s) => (
                <li key={s.key}>
                  <FooterLink href={s.url}>{s.label}</FooterLink>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        {t.footerCols.map((col) => (
          <div key={col.title} className="flex flex-col gap-1.5">
            <h2 className="mb-1 font-body text-[15px] font-bold text-white">{col.title}</h2>
            {col.links.map((l) => (
              <FooterLink key={l.key} href={l.href}>
                {l.label}
              </FooterLink>
            ))}
          </div>
        ))}
      </div>
      <div className="mx-auto mt-10 flex max-w-container flex-wrap justify-between gap-x-6 gap-y-2.5 border-t border-footer-line pt-[22px] text-sm text-footer-muted">
        <span>© {joinParts([`${year} SynthLink`, config.legalName, config.registeredAddress])}</span>
        <span>{t.disclaimer}</span>
      </div>
    </footer>
  );
}

/** Floating "Chat with us" button, bottom-right on every page. */
export function ChatFab({ locale = "en" }: { locale?: Locale }) {
  const t = chrome(locale);
  const wa = whatsappUrl();
  const cls =
    "chat-fab fixed z-40 flex h-14 items-center gap-2 rounded-pill bg-green px-5 text-[15px] font-semibold text-white no-underline shadow-[0_10px_24px] shadow-deep-green/30 hover:bg-green-hover hover:text-white";
  if (wa) {
    return (
      <a href={wa} target="_blank" rel="noopener noreferrer" aria-label={t.chatAria} className={cls}>
        <ChatGlyph />
        {t.chat}
      </a>
    );
  }
  return (
    <Link href={t.contactHref} className={cls}>
      <ChatGlyph />
      {t.chat}
    </Link>
  );
}

function ChatGlyph() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20.5 11.5a8.5 8.5 0 0 1-12.4 7.6L3.5 20.5l1.4-4.4A8.5 8.5 0 1 1 20.5 11.5z" />
      <circle cx="8.5" cy="11.5" r="0.6" />
      <circle cx="12" cy="11.5" r="0.6" />
      <circle cx="15.5" cy="11.5" r="0.6" />
    </svg>
  );
}
