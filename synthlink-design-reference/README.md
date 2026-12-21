# SynthLink website — design reference

This folder is the approved design for synthlinkglobal.com. It is a static render, not production code.
Rebuild it in Next.js (see the issue "Website A"). Match layout, spacing, colours, type and copy closely.

## Files

- `pages/` — one HTML file per page, with the shared header and footer already filled in.
  Open them in a browser; resize to 390 px wide to see the phone layout.
  - `home.html` → `/`
  - `services.html` → `/services`
  - `how-it-works.html` → `/how-it-works`
  - `wall-of-wins.html` → `/wall-of-wins`
  - `agencies.html` → `/agencies`
  - `blog.html` → `/blog`
  - `faq.html` → `/faq`
  - `about.html` → `/about`
  - `contact.html` → `/contact`
  - `zh-home.html` → `/zh` (Chinese home)
  - `brand-kit.html` — colours, type, buttons, logo (reference only, not a page)
- `logos/` — 11 employer logos (transparent PNG). Use only these, only where the design shows them.
- `brand/` — SynthLink mark (SVG + 512 px PNG), small-size favicon SVG, 180 px Apple touch icon, `tokens.json` (colours, fonts, sizes).

## Things in the render that are mock-ups

- The phone menu button does not open in these static files; build it (see the issue).
- The hero "Student A · live progress" card is an illustration: label it "Example" in the build.
- Grey boxes labelled "… screenshot" are picture slots the owner will fill. Until filled, show a neutral box with that label.
- Anything in [SQUARE BRACKETS] is a placeholder. Never show brackets on the live site: read the value from `site.config.ts`; when the value is empty, hide the element.
- Fonts load from Google here only for the render. In the build, self-host them (next/font).
