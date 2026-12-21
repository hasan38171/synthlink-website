import { hasWechat, whatsappUrl } from "@/lib/config";
import { LeadForm } from "./forms";
import { Section } from "./ui";

/** /contact#start: "Get 5 free sample positions" form. */
export function LeadSection() {
  return (
    <Section id="start" className="pt-6 pb-[88px]">
      <div className="mx-auto flex max-w-[920px] flex-col gap-[22px] rounded-band bg-mint p-[clamp(24px,5vw,48px)]">
        <div className="flex flex-col gap-2">
          <h2 className="text-[clamp(28px,3.6vw,38px)] font-extrabold tracking-[-0.03em]">Get 5 free sample positions</h2>
          <p className="text-[17px] text-text-2">
            Send your résumé and target roles. Within 48 hours we send 5 positions matched to your requirements.
          </p>
        </div>
        <LeadForm page="/contact" contact={{ whatsapp: whatsappUrl(), wechatHref: hasWechat() ? "/contact#wechat" : "" }} />
      </div>
    </Section>
  );
}
