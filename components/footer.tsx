import Link from "next/link";
import { chrome, type Locale } from "@/lib/i18n";
import { config, hasEmail, joinParts, socialLinks, wechatUrl, whatsappUrl } from "@/lib/config";
import { ChatPanel, hasChat } from "./chat-cards";
import { ChatDialog } from "./chat-dialog";
import { ChatIcon, Mark } from "./icons";
import { SmartLink } from "./ui";

const year = new Date().getFullYear();

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  const cls = "flex min-h-[32px] items-center text-footer-text no-underline hover:text-white";
  return (
    <SmartLink href={href} className={cls}>
      {children}
    </SmartLink>
  );
}

export function Footer({ locale = "en" }: { locale?: Locale }) {
  const t = chrome(locale);
  const wa = whatsappUrl();
  const wechatHref = wechatUrl(locale === "zh" ? "/zh#start" : "/contact#wechat");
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
          {wa || wechatHref || hasEmail() ? (
            <div className="flex flex-wrap gap-2.5">
              {wa ? (
                <a href={wa} target="_blank" rel="noopener noreferrer" className={chip}>
                  WhatsApp
                </a>
              ) : null}
              {wechatHref ? (
                <SmartLink href={wechatHref} className={chip}>
                  {t.wechat}
                </SmartLink>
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

/** Floating "Chat with us" button, bottom-right on every page: opens the QR pop-up. */
export function ChatFab({ locale = "en" }: { locale?: Locale }) {
  const t = chrome(locale);
  const cls =
    "chat-fab fixed z-40 flex h-14 items-center gap-2 rounded-pill bg-green px-5 text-[15px] font-semibold text-white no-underline shadow-[0_10px_24px] shadow-deep-green/30 hover:bg-green-hover hover:text-white";
  if (hasChat()) {
    return (
      <ChatDialog label={t.chat} closeLabel={t.chatClose} className={cls}>
        <ChatPanel locale={locale} />
      </ChatDialog>
    );
  }
  return (
    <Link href={t.contactHref} className={cls}>
      <ChatIcon />
      {t.chat}
    </Link>
  );
}
