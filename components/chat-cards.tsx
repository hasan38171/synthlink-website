import Link from "next/link";
import type { ReactNode } from "react";
import { config, hasWechat, whatsappUrl } from "@/lib/config";
import type { Locale } from "@/lib/i18n";
import { WeChatIcon, WhatsAppIcon } from "./icons";
import { QrCode } from "./qr-code";
import { ButtonLink } from "./ui";

/** Is there anything to show in the "Chat with us" pop-up? If not, the button opens the contact page. */
export const hasChat = () => config.wecomContactUrl !== "" || whatsappUrl() !== "";

function Card({ id, icon, label, qr, hint, button, href }: { id: string; icon: ReactNode; label: ReactNode; qr: ReactNode; hint: ReactNode; button: string; href: string }) {
  return (
    <div data-chat={id} className="flex min-w-0 flex-[1_1_240px] flex-col items-center gap-3 rounded-card border border-line bg-white p-5 text-center text-ink">
      <p className="flex items-center gap-2 text-base font-semibold">
        {icon}
        <span>{label}</span>
      </p>
      {qr}
      <p className="text-sm leading-normal text-stone">{hint}</p>
      <ButtonLink href={href} size="block" className="mt-auto">
        {button}
      </ButtonLink>
    </div>
  );
}

/** WeCom and WhatsApp cards with QR codes; each one shows only when its address is set. */
export function ChatCards({ only }: { only?: "wecom" }) {
  const wa = only ? "" : whatsappUrl();
  return (
    <>
      {config.wecomContactUrl ? (
        <Card
          id="wecom"
          icon={<WeChatIcon size={20} />}
          label={
            <>
              <span lang="zh-Hans">中文</span> · WeCom <span lang="zh-Hans">企业微信</span>
            </>
          }
          qr={<QrCode value={config.wecomContactUrl} label="WeCom QR code for SynthLink" />}
          hint={
            <>
              Scan with WeChat or WeCom · <span lang="zh-Hans">微信或企业微信扫码添加</span>
            </>
          }
          button="Open WeCom"
          href={config.wecomContactUrl}
        />
      ) : null}
      {wa ? (
        <Card
          id="whatsapp"
          icon={<WhatsAppIcon size={20} />}
          label="English · WhatsApp"
          qr={<QrCode value={wa} label="WhatsApp QR code for SynthLink" />}
          hint={config.whatsappNumber}
          button="Open WhatsApp"
          href={wa}
        />
      ) : null}
    </>
  );
}

/** Everything inside the pop-up, under its title. */
export function ChatPanel({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap justify-center gap-4">
        <ChatCards />
      </div>
      {!config.wecomContactUrl && hasWechat() ? (
        <ButtonLink href={zh ? "/zh#start" : "/contact#wechat"} variant="outline" size="block">
          {zh ? "添加微信" : "Add us on WeChat"}
        </ButtonLink>
      ) : null}
      <p className="flex flex-wrap items-center justify-center gap-x-5 text-[15px] text-stone">
        {config.email ? (
          <span>
            {zh ? "更习惯用邮件？" : "Prefer email?"} <a href={`mailto:${config.email}`}>{config.email}</a>
          </span>
        ) : null}
        <Link href="/contact#start" className="inline-flex min-h-[44px] items-center font-semibold">
          {zh ? "免费领取 5 个职位" : "Get 5 free positions"}
        </Link>
      </p>
    </div>
  );
}
