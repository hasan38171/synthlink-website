import { config, hasWechat, whatsappUrl } from "@/lib/config";
import { services } from "@/content/services";
import { faqGroups } from "@/content/faq";
import { priceSummary, refundRule } from "@/content/pricing";
import { getPosts } from "@/lib/blog";
import { pendingRoutes } from "@/lib/routes";
import { absolute } from "@/lib/seo";

export const dynamic = "force-static";

/** /llms.txt — a short Markdown summary for AI search, built from config and content. */
export function GET() {
  const lines: string[] = [];
  lines.push("# SynthLink", "");
  lines.push(
    "> SynthLink is a job application and internal referral service for international students looking for internships and graduate jobs in the United States and Hong Kong. Our team submits applications on each employer's own website after checking every job against the student's written requirements, keeps a screenshot of every submission, and asks employees for referrals that are charged only when the employee agrees.",
    "",
  );
  if (config.lastUpdated) lines.push(`Last updated: ${config.lastUpdated}`, "");
  lines.push("- Markets: United States, Hong Kong");
  lines.push("- Languages: English, Chinese (中文)");
  lines.push("- Free start: 5 sample positions matched to your requirements, within 48 hours");
  lines.push(`- Prices (US dollars): ${priceSummary("en")}. Hong Kong is priced separately from the US.`);
  lines.push(`- Refunds: ${refundRule.en}`);
  lines.push("- Payment: card, WeChat Pay or Alipay.");
  lines.push("- No service can honestly guarantee interviews or offers, and we don't.", "");

  lines.push("## Services and how each is counted", "");
  for (const s of services) lines.push(`- **${s.name}** (${s.counted.toLowerCase()}): ${s.summary}`);
  lines.push("");

  const contact: string[] = [];
  if (whatsappUrl()) contact.push(`- WhatsApp: ${config.whatsappNumber} (${whatsappUrl("")})`);
  if (hasWechat() && config.wechatId) contact.push(`- WeChat ID: ${config.wechatId}`);
  if (config.email) contact.push(`- Email: ${config.email}`);
  contact.push(`- Contact page and form: ${absolute("/contact")}`);
  lines.push("## Contact", "", ...contact, "");

  lines.push("## Pages", "");
  const pages: Array<[string, string, string]> = [
    ["Home", "/", "What SynthLink is, services, process, results"],
    ["Services", "/services", "Every service, the three levels compared: Standard, Precision and Premium"],
    ["Pricing", "/pricing", "Prices for the US and Hong Kong, group discounts and the three levels compared"],
    ["How it works", "/how-it-works", "Five steps from résumé to first submissions"],
    ["Wall of Wins", "/wall-of-wins", "Offers, interviews and referrals students received"],
    ["For agencies", "/agencies", "Partnerships for study-abroad and career agencies"],
    ["Blog", "/blog", "Articles for international job seekers"],
    ["FAQ", "/faq", "Common questions"],
    ["About", "/about", "Our team and standards"],
    ["Contact", "/contact", "WhatsApp, WeChat, email and the free sample form"],
  ];
  if (pendingRoutes.zh) pages.push(["中文首页", "/zh", "Chinese home page"]);
  if (pendingRoutes.privacy) pages.push(["Privacy policy", "/privacy", "What we collect and why"]);
  if (pendingRoutes.refundPolicy) pages.push(["Refund policy", "/refund-policy", "Cancellations and refunds"]);
  for (const [name, path, note] of pages) lines.push(`- [${name}](${absolute(path)}): ${note}`);
  for (const p of getPosts()) lines.push(`- [${p.title}](${absolute(`/blog/${p.slug}`)}): ${p.description}`);
  lines.push("");

  lines.push("## Common questions", "");
  for (const g of faqGroups()) for (const i of g.items) lines.push(`- **${i.q}** ${i.a}`);
  lines.push("");

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
