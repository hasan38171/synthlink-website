import Image from "next/image";
import { PageShell } from "@/components/page-shell";
import { ButtonLink, Container, PageHero, Section } from "@/components/ui";
import { MailIcon, WhatsAppIcon } from "@/components/icons";
import { CopyButton } from "@/components/copy-button";
import { WeChatButton } from "@/components/contact-buttons";
import { LeadSection } from "@/components/lead-section";
import { config, hasEmail, hasWechat, whatsappUrl } from "@/lib/config";
import { breadcrumbLd, pageMetadata, webPageLd } from "@/lib/seo";

const description =
  "Message SynthLink on WhatsApp, WeChat or email, in English or Chinese, or send your résumé for 5 free sample positions within 48 hours.";

export const metadata = pageMetadata({ path: "/contact", title: "Contact SynthLink · WhatsApp, WeChat, email", description });

export default function ContactPage() {
  const wa = whatsappUrl();
  const hours = config.replyHours ? `, ${config.replyHours}` : "";
  const zone = config.timeZone ? ` (${config.timeZone})` : "";
  const cards = [wa, hasWechat(), hasEmail()].filter(Boolean).length;

  return (
    <PageShell
      current="contact"
      jsonLd={[breadcrumbLd([{ name: "Contact", path: "/contact" }]), webPageLd("ContactPage", "/contact", "Contact SynthLink", description)]}
    >
      <PageHero
        eyebrow="Contact"
        title="Talk to us on the app you use"
        lead={`WhatsApp, WeChat or email. We reply in English or Chinese${hours}${zone}.`}
      />

      {cards ? (
        <Section className="pt-4 pb-14">
          <Container className="grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-4">
            {wa ? (
              <div id="whatsapp" className="flex flex-col gap-3 rounded-[24px] border-2 border-green p-7">
                <span className="flex h-[52px] w-[52px] items-center justify-center rounded-[14px] bg-mint">
                  <WhatsAppIcon size={26} />
                </span>
                <h2 className="text-2xl font-bold">WhatsApp</h2>
                <span className="text-lg font-semibold">{config.whatsappNumber}</span>
                <span className="text-base leading-normal text-stone">Best for students in Hong Kong, the UK and anywhere outside China.</span>
                <ButtonLink href={wa} className="mt-auto w-full">
                  Open WhatsApp chat
                </ButtonLink>
              </div>
            ) : null}
            {hasWechat() ? (
              <div id="wechat" className="flex flex-col gap-3 rounded-[24px] border border-line p-7">
                <div className="flex items-center gap-4">
                  {config.wechatQrImage ? (
                    <Image src={config.wechatQrImage} alt="WeChat QR code for SynthLink" width={120} height={120} className="h-[120px] w-[120px] shrink-0 rounded-[14px] object-contain" />
                  ) : null}
                  <div className="flex flex-col gap-1.5">
                    <h2 className="text-2xl font-bold">
                      WeChat · <span lang="zh-Hans">微信</span>
                    </h2>
                    {config.wechatId ? <span className="text-lg font-semibold select-all">{config.wechatId}</span> : null}
                  </div>
                </div>
                {config.wechatQrImage || config.wechatId ? (
                  <span className="text-base leading-normal text-stone">
                    {config.wechatQrImage && config.wechatId
                      ? "Scan the code in WeChat, or search the ID."
                      : config.wechatId
                        ? "Search the ID in WeChat."
                        : "Scan the code in WeChat."}{" "}
                    <span lang="zh-Hans">{config.wechatQrImage ? "扫码添加微信。" : "搜索微信号添加。"}</span>
                  </span>
                ) : null}
                {config.wechatId ? <CopyButton text={config.wechatId} label="Copy WeChat ID" done="WeChat ID copied" /> : null}
                {config.wecomContactUrl ? <WeChatButton className="mt-auto w-full" /> : null}
              </div>
            ) : null}
            {hasEmail() ? (
              <div id="email" className="flex flex-col gap-3 rounded-[24px] border border-line p-7">
                <span className="flex h-[52px] w-[52px] items-center justify-center rounded-[14px] bg-mint">
                  <MailIcon />
                </span>
                <h2 className="text-2xl font-bold">Email</h2>
                <span className="text-lg font-semibold break-all">{config.email}</span>
                <span className="text-base leading-normal text-stone">For agencies, invoices and anything with attachments.</span>
                <ButtonLink href={`mailto:${config.email}`} variant="outline" className="mt-auto w-full">
                  Write an email
                </ButtonLink>
              </div>
            ) : null}
          </Container>
        </Section>
      ) : null}

      <LeadSection />
    </PageShell>
  );
}
