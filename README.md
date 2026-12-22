# synthlink-website

SynthLink public website — **https://synthlinkglobal.com** — Next.js (App Router) + TypeScript + Tailwind CSS on Vercel.
The approved design is in `synthlink-design-reference/` (reference only; it is not shipped).

## Editing the site (no code changes)

| What | Where |
| --- | --- |
| WhatsApp, WeChat, email, legal name, address, reply hours, prices, student portal address, counters, social links… | `site.config.ts` |
| Result cards, recent results log, company lists, logos, student messages, videos | `content/results.ts` |
| Blog posts (MDX) | `content/blog/` — see `content/blog/README.md` |
| FAQ questions and answers | `content/faq.ts` |
| Services (names, how each is counted) | `content/services.ts` |
| The three levels: names, one-line descriptions, prices | `levels` in `site.config.ts` |
| Pack sizes, group discounts, referral, Fresh Combo and add-on prices | `pricing` in `site.config.ts` |
| Level ticks, comparison table, Premium wording, F-1 note | `content/levels.ts` |
| Wording around the prices and the refund rule | `content/pricing.ts` |
| Privacy policy and refund policy dates | `content/legal.ts` (the text is in `app/(en)/privacy` and `app/(en)/refund-policy`) |
| Chinese home page (`/zh`) | `app/(zh)/zh/page.tsx`; Chinese header and footer labels in `lib/i18n.ts` |

**Rule:** every value in `site.config.ts` may be empty. An empty value hides the element that uses it, so nothing in
`[SQUARE BRACKETS]` ever reaches the live site. Example: with no `whatsappNumber`, every WhatsApp button is hidden and the
floating "Chat with us" button opens `/contact`.

Put the WeChat QR image in `public/` (e.g. `public/wechat-qr.png`) and set `wechatQrImage: "/wechat-qr.png"`.

## Colours and type

All colours, radii and sizes come from `design/tokens.ts` (copied from `brand/tokens.json`), which Tailwind uses as its
whole palette. CI fails if a colour value appears anywhere else. Fonts are self-hosted with `next/font`
(Inter for headings, Geist for body, Geist Mono for small labels); Chinese text uses system fonts only. No Google services are used at runtime.

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
```

## Checks (same as CI)

```bash
npm run lint && npm run typecheck && npm run check:source
npm run build
npm run check:pricing  # price maths from config
npm run check:site     # links + anchors, placeholders, JSON-LD, SEO basics, no-Google, banned words
npm run check:layout   # no sideways scroll 360–1440 px, header fits, phone menu (needs Playwright Chromium)
npm run check:api      # lead/partner form endpoint against a local mock email service
```

CI also builds with two test configs — `SITE_CONFIG_FIXTURE=empty` (everything hidden, no brackets) and
`SITE_CONFIG_FIXTURE=sample` (fake values in every field) — from `tests/fixtures/`. Lighthouse (mobile) runs as a
non-blocking report.

## Forms

"Get 5 free sample positions" (`/contact#start`) and "Become a partner" (`/agencies#partner-form`) post to `/api/lead`,
which checks the fields (and the résumé: PDF, DOC or DOCX, up to 5 MB, checked by file signature) and sends one email
per submission through [Resend](https://resend.com). Nothing is stored and no personal data is logged. Set
`EMAIL_API_KEY`, `LEADS_FROM_EMAIL` (a sender on a domain verified in Resend) and `LEADS_TO_EMAIL` (comma-separated
inboxes). Without them the form shows a message pointing people to WhatsApp, WeChat or email. Spam protection: a hidden
honeypot field and a 3-second minimum fill time; both are answered as if they succeeded and nothing is sent.

## Deploy

Vercel: every pull request gets a preview deployment; `main` deploys to production. `www.synthlinkglobal.com`
redirects (301) to the apex domain. Environment variables: see `.env.example`.
