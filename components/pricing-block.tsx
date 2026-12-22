import { priceCards, refundRule } from "@/content/pricing";
import { config } from "@/lib/config";
import type { Locale } from "@/lib/i18n";
import { planHref } from "@/lib/lead-constants";
import { premiumUnit, usd } from "@/lib/pricing";
import { ChatButtons } from "./contact-buttons";
import { PriceCard } from "./price-card";
import { QuoteCard } from "./quote-card";
import { RefundExample } from "./refund-example";
import { ButtonLink, Container } from "./ui";

/** Premium checks bar: the price when it is set, else "Price on request" with the chat buttons. */
function PremiumBar({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  const unit = premiumUnit(config.pricing);
  return (
    <div data-premium className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 rounded-card border border-dashed border-mint-line bg-mint-soft px-[clamp(18px,2.6vw,28px)] py-4 text-base">
      <p className="flex-[1_1_320px] leading-normal text-text-2">
        <strong className="text-green-hover">{zh ? "高级核对" : "Premium checks"}</strong>
        {zh
          ? " · 接受国际学生 · 仅直招雇主 · 每家公司一个岗位 · 新发布岗位"
          : " · open to international students · direct employers only · one role per company · fresh postings"}
      </p>
      {unit !== null ? (
        <p>
          <strong>{usd(unit)}</strong> {zh ? "/ 每次投递" : "per submission"}
        </p>
      ) : (
        <div className="flex flex-wrap items-center gap-3">
          <strong>{zh ? "价格请咨询" : "Price on request"}</strong>
          <ChatButtons
            locale={locale}
            size="md"
            primary="outline"
            fallback={
              <ButtonLink href={planHref("premium")} variant="outline" size="md">
                {zh ? "获取报价" : "Ask for the price"}
              </ButtonLink>
            }
          />
        </div>
      )}
    </div>
  );
}

/** Price cards, Premium bar, refund example and quote card: /pricing and /zh#pricing. */
export function PricingBlock({ locale = "en" }: { locale?: Locale }) {
  return (
    <Container className="flex flex-col gap-5">
      <div className="grid gap-5 lg2:grid-cols-3">
        {priceCards(locale).map((c) => (
          <PriceCard key={c.key} card={c} />
        ))}
      </div>
      <PremiumBar locale={locale} />
      <div className="grid gap-5 lg2:grid-cols-2">
        <RefundExample locale={locale} />
        <QuoteCard locale={locale} />
      </div>
      <p className="mx-auto max-w-[860px] text-center text-[15px] leading-normal text-stone">{refundRule[locale]}</p>
    </Container>
  );
}
