import Link from "next/link";
import { packsLine, refundLine } from "@/content/pricing";
import type { Market } from "@/lib/config-types";
import type { Locale } from "@/lib/i18n";
import { ExtraCards, FriendsStrip, LevelCards } from "./level-cards";
import { MarketSwitch } from "./market-switch";
import { Container } from "./ui";

const text = {
  en: { label: "Market", us: "United States", hk: "Hong Kong", separate: "Hong Kong is priced separately from the US.", refund: "Refund policy →", extras: "Referrals and add-ons" },
  zh: { label: "市场", us: "美国", hk: "香港", separate: "香港套餐单独定价。", refund: "退款政策 →", extras: "内推与附加服务" },
} satisfies Record<Locale, unknown>;

/** /pricing and /zh#pricing: market switch, level cards, friends strip, refund line, extras. */
export function PricingBlock({ locale = "en" }: { locale?: Locale }) {
  const t = text[locale];
  const panel = (market: Market) => ({
    market,
    name: t[market],
    content: (
      <div className="flex flex-col gap-5">
        <p className="text-center text-base text-stone">
          {packsLine(locale, market)} {t.separate}
        </p>
        <LevelCards locale={locale} market={market} />
        <FriendsStrip locale={locale} market={market} />
      </div>
    ),
  });
  return (
    <Container className="flex flex-col gap-8">
      <MarketSwitch label={t.label} panels={[panel("us"), panel("hk")]} />
      <p className="text-center text-lg">
        {refundLine[locale]} <Link href="/refund-policy">{t.refund}</Link>
      </p>
      <div className="flex flex-col gap-5">
        <h3 className="text-center text-2xl font-bold tracking-[-0.02em]">{t.extras}</h3>
        <ExtraCards locale={locale} />
      </div>
    </Container>
  );
}
