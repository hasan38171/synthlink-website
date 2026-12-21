import { config } from "@/lib/config";
import { ChatButtons } from "./contact-buttons";
import { ButtonLink, Section } from "./ui";

/** /agencies#partner-form. The form itself arrives with the lead API (next PR). */
export function PartnerSection() {
  return (
    <Section id="partner-form" className="pt-12 pb-[88px]">
      <div className="mx-auto flex max-w-[920px] flex-col gap-[22px] rounded-band bg-mint p-[clamp(24px,5vw,48px)]">
        <div className="flex flex-col gap-2">
          <h2 className="text-[clamp(28px,3.6vw,38px)] font-extrabold tracking-[-0.03em]">Become a partner</h2>
          <p className="text-[17px] text-text-2">
            Tell us about your agency. We reply on WhatsApp, WeChat or email{config.replyTime ? ` within ${config.replyTime}` : ""}.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <ChatButtons fallback={<ButtonLink href="/contact">Contact us</ButtonLink>} />
        </div>
      </div>
    </Section>
  );
}
