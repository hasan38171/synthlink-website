import { config } from "@/lib/config";
import { pendingRoutes } from "@/lib/routes";
import { f1Note, premiumLines, progressLink } from "./levels";
import { priceSummary, refundRule } from "./pricing";

export type FaqItem = {
  id: string;
  q: string;
  a: string;
  /** Optional link shown after the answer. */
  link?: { href: string; label: string };
};

export type FaqGroup = { id: string; title: string; items: FaqItem[] };

/** All FAQ groups, in page order. Items whose config value is empty are left out. */
export function faqGroups(): FaqGroup[] {
  const groups: FaqGroup[] = [
    {
      id: "start-q",
      title: "Getting started",
      items: [
        {
          id: "what",
          q: "What is SynthLink?",
          a: "A job application and internal referral service for international students looking for internships and graduate jobs in the United States and Hong Kong. Our team checks every job against your requirements, applies on the employer's own site and keeps a screenshot of every submission.",
        },
        {
          id: "start",
          q: "How do I start?",
          a: "Send your résumé and target roles on WhatsApp, WeChat or through the form. We send 5 free sample positions within 48 hours so you can see how we match.",
        },
        { id: "countries", q: "Which countries do you cover?", a: "The United States and Hong Kong. Ask us about other markets." },
        {
          id: "guarantee",
          q: "Is anything guaranteed?",
          a: "No. No one can honestly promise interviews or offers. We promise that every job is checked against your requirements and every submission is on record.",
        },
      ],
    },
    {
      id: "submit-q",
      title: "Submissions",
      items: [
        {
          id: "who",
          q: "Who submits my applications?",
          a: "Our team, on each employer's own website, using your résumé and the details you confirm with us.",
        },
        { id: "progress", q: "How do I see progress?", a: `${progressLink.en}${config.studentLoginUrl ? " Prefer an account? Use Student log in, at the top of every page, with the details from your manager." : ""}` },
        {
          id: "exclude",
          q: "Can I leave out some companies?",
          a: "Yes, in Precision and Premium: companies you leave out, and their subsidiaries, are never applied to. In every level, the same job is never submitted twice.",
        },
        ...(config.startTimeline
          ? [
              {
                id: "soon",
                q: "How soon do submissions start?",
                a: `${config.startTimeline} after your requirement sheet is confirmed.`,
              },
            ]
          : []),
        {
          id: "interview",
          q: "What happens when an employer invites me to interview?",
          a: "In Precision and Premium, we pass invitations and online assessments to you the same day, with a short summary and the deadline.",
        },
      ],
    },
    {
      id: "refer-q",
      title: "Referrals and résumés",
      items: [
        {
          id: "referral",
          q: "What is an internal referral?",
          a: "An employee of the company recommends you for a specific role. We contact employees with a personal message about that role and count a referral only when one agrees.",
        },
        { id: "charged", q: "How are referrals charged?", a: "Only when an employee agrees to refer you, never for messages sent." },
        {
          id: "resume",
          q: "Will you change my résumé?",
          a: "Only if you choose the ATS résumé service. Each version keeps your layout and page count and uses only true facts from your experience.",
        },
      ],
    },
    {
      id: "visa-q",
      title: "Visas",
      items: [
        {
          id: "f1",
          q: "Do you help students on F-1 CPT, OPT or STEM OPT?",
          a: "Yes. Most of our students are international. Premium only applies to employers that sponsor visas.",
        },
        { id: "f1-premium", q: f1Note.en.title, a: f1Note.en.text },
        { id: "premium", q: "What does Premium mean?", a: premiumLines.en.join(" ") },
        {
          id: "sponsor",
          q: "Can you get me visa sponsorship?",
          a: "Sponsorship is the employer's decision. In Premium, we apply only to employers that sponsor.",
        },
      ],
    },
    {
      id: "pay-q",
      title: "Payment and privacy",
      items: [
        {
          id: "cost",
          q: "How much does it cost?",
          a: `${priceSummary("en")}.`,
          link: { href: "/pricing", label: "See pricing →" },
        },
        { id: "pay", q: "How do I pay?", a: "By card, WeChat Pay or Alipay." },
        {
          id: "refund",
          q: "What is your refund policy?",
          a: `${refundRule.en} Refunds go back to the card, WeChat Pay or Alipay account you paid with.`,
          ...(pendingRoutes.refundPolicy ? { link: { href: "/refund-policy", label: "Read the full refund policy →" } } : {}),
        },
        {
          id: "privacy",
          q: "What do you do with my details?",
          a: "We use them only for your applications and referrals. See our privacy policy for how long we keep them and how to ask us to delete them.",
          ...(pendingRoutes.privacy ? { link: { href: "/privacy", label: "Read the privacy policy →" } } : {}),
        },
      ],
    },
  ];
  return groups;
}

/** The five questions on the home page. */
export function homeFaq(): FaqItem[] {
  const all = faqGroups().flatMap((g) => g.items);
  const pick = (id: string) => all.find((i) => i.id === id)!;
  return [
    pick("guarantee"),
    pick("who"),
    pick("charged"),
    pick("f1"),
    {
      id: "contact",
      q: "How do I contact you?",
      a: "On WhatsApp, on WeChat, by email or through the form. We reply in English or Chinese.",
    },
  ];
}
