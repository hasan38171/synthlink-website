#!/usr/bin/env node
/**
 * Checks the BUILT site (run `next build` first). Starts `next start`, crawls
 * every route in the sitemap and every internal link it finds, then checks:
 *   - internal links: no 404s, every #anchor exists on its target page
 *   - placeholders: no [CAPS PLACEHOLDER], "号]" or "[微信" in any page
 *   - JSON-LD: every ld+json block parses; required types per page
 *   - SEO basics: one <h1>, title <= 60, description <= 155, canonical, og:image
 *   - no Google: built HTML/JS/CSS never references Google runtime services
 *   - banned words in visible copy (Part 5)
 *   - config fixture: SITE_CONFIG_FIXTURE=empty|sample asserts what must (not) render
 *   - levels and prices follow the config, "Price on request", student log-in links, phrases that
 *     must not come back, comparison tables, plan links, "Chat with us" pop-up
 * Exit code 1 on any failure.
 */
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { discounted, levelUnit, minimumOrder, toCents, usd, usdShort } from "../lib/pricing.ts";
import siteConfig from "../site.config.ts";
import emptyConfig from "../tests/fixtures/empty.config.ts";
import sampleConfig from "../tests/fixtures/sample.config.ts";

const ROOT = process.cwd();
const PORT = Number(process.env.CHECK_PORT || 3999);
const BASE = `http://127.0.0.1:${PORT}`;
const SITE = "https://synthlinkglobal.com";
const FIXTURE = process.env.SITE_CONFIG_FIXTURE || "";
const CONFIG = { empty: emptyConfig, sample: sampleConfig }[FIXTURE] ?? siteConfig;
const errors = [];
const fail = (msg) => errors.push(msg);

// ---------- server ----------
const server = spawn(process.execPath, [path.join(ROOT, "node_modules/next/dist/bin/next"), "start", "-p", String(PORT)], {
  stdio: ["ignore", "pipe", "pipe"],
  env: { ...process.env, NODE_ENV: "production" },
});
server.stderr.on("data", (d) => process.stderr.write(d));
const stop = () => server.kill("SIGTERM");
process.on("exit", stop);

async function waitForServer() {
  for (let i = 0; i < 100; i++) {
    try {
      const r = await fetch(`${BASE}/robots.txt`);
      if (r.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error("server did not start");
}

const cache = new Map();
async function get(p) {
  if (!cache.has(p)) {
    cache.set(
      p,
      fetch(BASE + p, { redirect: "manual" }).then(async (r) => ({ status: r.status, type: r.headers.get("content-type") || "", body: await r.text() })),
    );
  }
  return cache.get(p);
}

// ---------- helpers ----------
const decode = (s) => s.replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">");
function internalPath(href, from) {
  href = decode(href.trim());
  if (!href || href.startsWith("mailto:") || href.startsWith("tel:") || href.startsWith("javascript:")) return null;
  if (href.startsWith(SITE)) href = href.slice(SITE.length) || "/";
  if (/^[a-z]+:/i.test(href) || href.startsWith("//")) return null;
  if (href.startsWith("#")) return from + href;
  if (!href.startsWith("/")) return new URL(href, BASE + from).pathname;
  return href;
}
const ids = (html) => new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => decode(m[1])));
function visibleText(html) {
  return decode(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " "),
  ).replace(/\s+/g, " ");
}
function meta(html, attr, name) {
  const re = new RegExp(`<meta[^>]*${attr}="${name}"[^>]*content="([^"]*)"`, "i");
  const re2 = new RegExp(`<meta[^>]*content="([^"]*)"[^>]*${attr}="${name}"`, "i");
  return decode((html.match(re) || html.match(re2) || [])[1] || "");
}

// ---------- page rules ----------
const PLACEHOLDER = /\[[A-Z][A-Z ]{2,}\]/;
const GOOGLE = ["fonts.googleapis.com", "fonts.gstatic.com", "googletagmanager.com", "google-analytics.com", "recaptcha"];
const BANNED = /\b(AI|automation|automated|bots?|software|suppliers?|outsourc\w*)\b/gi;
// Allowed: a job title in the illustration card; the comparison column names other products.
const BANNED_ALLOW = [/Software Engineer/g];

const REQUIRED_LD = {
  "/": ["Organization", "WebSite", "FAQPage"],
  "/pricing": ["Organization", "BreadcrumbList"],
  "/services": ["Organization", "BreadcrumbList", "Service"],
  "/faq": ["Organization", "BreadcrumbList", "FAQPage"],
  "/about": ["Organization", "BreadcrumbList", "AboutPage"],
  "/contact": ["Organization", "BreadcrumbList", "ContactPage"],
  "/zh": ["Organization", "FAQPage"],
};
// Home pages in each language: no breadcrumb.
const HOMES = new Set(["/", "/zh"]);

// Phrases that must never come back (lower case). "No setup fee" / "无开户费" are the only allowed uses.
const GONE = ["core checks", "nine checks", "direct employers only, one role per company", "open to international students, checked before we apply", "核心核对", "九项", "target companies", "目标公司员工", "目标公司的员工", "setup fee", "开户费"];
const GONE_ALLOW = /no setup fee|无开户费/g;

/** One <section id="…"> of a page. */
function section(html, id) {
  const start = html.indexOf(`<section id="${id}"`);
  return start < 0 ? "" : html.slice(start, html.indexOf("</section>", start));
}

async function levelsAndPrices(pages) {
  const zh = pages.get("/zh") || "";
  const pricing = pages.get("/pricing") || "";
  const main = (html) => html.slice(html.indexOf("<main"), html.indexOf("</main>"));
  const llms = (await get("/llms.txt")).body;
  if (!llms.includes(`${SITE}/pricing`)) fail("llms.txt does not list /pricing");

  // wording
  for (const [p, html] of [...pages, ["/llms.txt", llms]]) {
    const text = decode(html).toLowerCase().replace(GONE_ALLOW, "");
    for (const g of GONE) if (text.includes(g)) fail(`${p}: contains "${g}"`);
  }
  const RULE = "Refund = what you paid − submissions already made × the price you paid per submission. No setup or service fee.";
  for (const p of ["/faq", "/refund-policy"]) if (!visibleText(pages.get(p) || "").includes(RULE)) fail(`${p}: refund rule is missing or worded differently`);
  if (!visibleText(zh).includes("退款 = 已付金额 − 已完成投递数 × 你的单价。无开户费、无手续费。")) fail("/zh: refund rule is missing");

  // short refund line: once on each pricing part
  const once = { "/pricing": [main(pricing), "No setup fee. Stop any time and get back what wasn't used."], "/zh#pricing": [section(zh, "pricing"), "无开户费。随时可停，未使用部分按比例退款。"] };
  for (const [where, [html, line]] of Object.entries(once)) if (visibleText(html).split(line).length !== 2) fail(`${where}: the refund line should show exactly once`);

  // prices: every number comes from the config
  const c = CONFIG.pricing;
  const inside = (html, attr) => (html.match(new RegExp(`<(article|div) [^>]*${attr}[\\s\\S]*?</\\1>`)) || [""])[0];
  const parts = { "/pricing": main(pricing), "/zh#pricing": section(zh, "pricing") };
  for (const [where, html] of Object.entries(parts)) {
    if (!html) {
      fail(`${where} is missing`);
      continue;
    }
    const lang = where === "/pricing" ? "en" : "zh";
    const ask = { en: "Price on request", zh: "价格请咨询" }[lang];
    const panels = { us: html.slice(html.indexOf('data-market="us"'), html.indexOf('data-market="hk"')), hk: html.slice(html.indexOf('data-market="hk"'), html.indexOf("data-extra=")) };
    for (const [market, panel] of Object.entries(panels)) {
      const at = `${where} (${market})`;
      const min = minimumOrder(c, market);
      const text = visibleText(panel);
      for (const n of c.packs[market]) if (!text.includes(String(n))) fail(`${at}: pack of ${n} is missing`);
      if (!text.includes({ en: "Hong Kong is priced separately from the US.", zh: "香港套餐单独定价。" }[lang])) fail(`${at}: Hong Kong line is missing`);
      for (const l of CONFIG.levels) {
        const card = visibleText(inside(panel, `data-level="${l.id}"`));
        const unit = levelUnit(l, market);
        const want = [l.name[lang], l.line[lang], ...(unit === null ? [ask] : [usd(unit), usdShort(unit * min), String(min)])];
        for (const s of want) if (!card.includes(s)) fail(`${at}: ${l.id} card should show "${s}"`);
        if (unit === null ? card.includes("$") : card.includes(ask)) fail(`${at}: ${l.id} card mixes a price and "${ask}"`);
        const href = `href="/contact?plan=${l.id}${market === "hk" ? "&amp;market=hk" : ""}#start"`;
        if (!panel.includes(href)) fail(`${at}: no button for ${l.id}`);

        const strip = visibleText(inside(panel, `data-friends="${l.id}"`));
        if (l.groupDiscount && unit !== null) {
          for (const d of [c.group2Discount, c.group3Discount]) if (!strip.includes(usd(discounted(unit, d)))) fail(`${at}: friends strip should show ${usd(discounted(unit, d))}`);
          if (!strip.includes(String(min))) fail(`${at}: friends strip should show the smallest order`);
        } else if (strip) fail(`${at}: friends strip should be hidden for ${l.id}`);
      }
    }
    const x = c.extras;
    const show = (v) => (toCents(v) === null ? ask : usdShort(toCents(v)));
    const wantExtra = { referral: [show(x.referral)], combo: x.freshCombo.flatMap((k) => [String(k.submissions), String(k.referrals), show(k.priceUsd)]), documents: [show(x.atsResume), show(x.coverLetter)] };
    for (const [id, list] of Object.entries(wantExtra)) {
      const card = visibleText(inside(html, `data-extra="${id}"`));
      for (const s of list) if (!card.includes(s)) fail(`${where}: ${id} card should show "${s}"`);
    }
    if (/¥|￥|RMB|CNY|人民币/i.test(visibleText(html))) fail(`${where}: shows RMB`);
    if (/\$(?!\s*\d)/.test(visibleText(html))) fail(`${where}: "$" without a number`);
  }
  // with other prices in the config, none of the real ones may be left anywhere
  if (FIXTURE === "sample") {
    for (const [p, html] of [...pages, ["/llms.txt", llms]]) for (const s of ["$1.20", "$0.96", "$0.84", "$120", "$96", "$84", "20%", "30%", "8 折", "7 折", "from 100", "100 for"]) if (visibleText(html).includes(s)) fail(`${p}: "${s}" is typed in, not from the config`);
  }
  if (FIXTURE === "empty") for (const [p, html] of pages) if (/\$\d/.test(visibleText(html))) fail(`${p}: shows a price although every price is empty`);
  const offers = [...pricing.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1])).filter((d) => d["@type"] === "Offer").map((o) => `${o.price} ${o.priceCurrency}`);
  const wantOffers = CONFIG.levels.map((l) => levelUnit(l, "us")).filter((u) => u !== null).map((u) => `${(u / 100).toFixed(2)} USD`);
  if (offers.join() !== wantOffers.join()) fail(`/pricing: Offer JSON-LD is [${offers}], want [${wantOffers}]`);

  // "Chat with us" pop-up
  for (const [p, html] of pages) {
    const dialog = (html.match(/<dialog[\s\S]*?<\/dialog>/) || [""])[0];
    const want = { wecom: !!CONFIG.wecomContactUrl, whatsapp: !!CONFIG.whatsappNumber };
    if (!!dialog !== (want.wecom || want.whatsapp)) fail(`${p}: chat pop-up ${dialog ? "should be hidden" : "is missing"}`);
    for (const [id, on] of Object.entries(want)) if (dialog.includes(`data-chat="${id}"`) !== on) fail(`${p}: ${id} card in the pop-up should be ${on ? "shown" : "hidden"}`);
    if (dialog && dialog.includes("mailto:") !== !!CONFIG.email) fail(`${p}: email line in the pop-up`);
  }

  // student log in
  for (const [p, html] of pages) {
    const n = CONFIG.studentLoginUrl ? html.split(`href="${CONFIG.studentLoginUrl}"`).length - 1 : 0;
    const label = /Student log in|学员登录/.test(visibleText(html));
    // header + phone menu + footer on every page; the hero and the live-link hints add more
    const want = !CONFIG.studentLoginUrl ? 0 : ["/", "/zh"].includes(p) ? 5 : p === "/how-it-works" ? 4 : 3;
    if (n !== want || label !== want > 0) fail(`${p}: ${n} student log-in links, want ${want}`);
  }

  // navigation
  for (const [p, html] of pages) {
    const href = p === "/zh" ? "/zh#pricing" : "/pricing";
    if (!section2(html, "header").includes(`href="${href}"`) || !section2(html, "footer").includes(`href="${href}"`)) fail(`${p}: no link to ${href} in the header or footer`);
  }

  // WeCom link: every WeChat button opens it
  if (CONFIG.wecomContactUrl) {
    for (const [p, html] of pages) {
      if (/href="[^"]*#wechat"/.test(html)) fail(`${p}: a WeChat button does not use the WeCom link`);
      if (!decode(html).includes(`href="${CONFIG.wecomContactUrl}"`)) fail(`${p}: no WeCom link`);
    }
  }

  // comparison tables
  for (const p of ["/", "/zh", "/services", "/pricing"]) {
    const table = ((pages.get(p) || "").match(/<table data-compare[\s\S]*?<\/table>/) || [])[0];
    if (!table) {
      fail(`${p}: no comparison table`);
      continue;
    }
    const rows = [...table.matchAll(/<tr[\s\S]*?<\/tr>/g)].map((m) => [...m[0].matchAll(/<t[hd][\s>][\s\S]*?<\/t[hd]>/g)].map((x) => x[0]));
    if (rows.length !== 13 || rows.some((r) => r.length !== 4)) fail(`${p}: comparison table has rows of ${rows.map((r) => r.length).join(", ")} cells`);
    const words = p === "/zh" ? ["是", "否"] : ["Yes", "No"];
    // 4 rows from Standard, 4 more from Precision, 4 more from Premium
    rows.slice(1).forEach((r, n) => {
      r.slice(1).forEach((cell, level) => {
        const yes = level >= Math.floor(n / 4);
        const word = words[yes ? 0 : 1];
        if (cell.includes("<svg") !== yes || !cell.includes(`<span class="sr-only">${word}</span>`)) fail(`${p}: comparison row ${n + 1}, level ${level + 1} should be "${word}"`);
      });
    });
    if (new Set([...table.matchAll(/<svg width="(\d+)"/g)].map((m) => m[1])).size !== 1) fail(`${p}: ticks have different sizes`);
    if ((pages.get(p) || "").split("<table data-compare").length !== 2) fail(`${p}: more than one comparison table`);
  }
}
const section2 = (html, tag) => (html.match(new RegExp(`<${tag}[\\s>][\\s\\S]*?</${tag}>`)) || [""])[0];

async function main() {
  await waitForServer();

  // routes from sitemap
  const sm = await get("/sitemap.xml");
  if (sm.status !== 200) fail(`/sitemap.xml returned ${sm.status}`);
  const routes = [...sm.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(SITE, "") || "/");
  if (!routes.includes("/")) fail("sitemap is missing /");

  for (const p of ["/robots.txt", "/llms.txt", "/manifest.webmanifest", "/icon.svg", "/apple-icon.png"]) {
    const r = await get(p);
    if (r.status !== 200) fail(`${p} returned ${r.status}`);
  }
  const robots = (await get("/robots.txt")).body;
  for (const bot of ["Googlebot", "Bingbot", "GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "PerplexityBot", "Applebot", "Baiduspider", "Bytespider"]) {
    if (!robots.includes(`User-Agent: ${bot}`)) fail(`robots.txt has no group for ${bot}`);
  }
  if (!robots.includes(`Sitemap: ${SITE}/sitemap.xml`)) fail("robots.txt does not list the sitemap");
  for (const p of ["/", "/zh", "/pricing", "/privacy", "/refund-policy"]) if (!routes.includes(p)) fail(`sitemap is missing ${p}`);

  // crawl
  const pages = new Map(); // path -> html
  const queue = [...routes];
  const linkRefs = []; // { from, to }
  while (queue.length) {
    const p = queue.shift();
    if (pages.has(p)) continue;
    const r = await get(p);
    if (r.status !== 200) {
      fail(`${p} returned ${r.status}`);
      continue;
    }
    if (!r.type.includes("text/html")) continue;
    pages.set(p, r.body);
    for (const m of r.body.matchAll(/<a\s[^>]*href="([^"]*)"/g)) {
      const to = internalPath(m[1], p);
      if (!to) continue;
      linkRefs.push({ from: p, to });
      const bare = to.split(/[?#]/)[0] || p; // ?plan=… is the same page
      if (!pages.has(bare) && !queue.includes(bare)) queue.push(bare);
    }
    for (const m of r.body.matchAll(/<img\s[^>]*src="([^"]*)"/g)) {
      const to = internalPath(m[1], p);
      if (to) linkRefs.push({ from: p, to, asset: true });
    }
  }

  // links + anchors
  for (const { from, to, asset } of linkRefs) {
    const [bare, hash] = to.split("#");
    const target = bare || from;
    const r = await get(target);
    if (r.status >= 400 || (r.status >= 300 && !asset)) {
      fail(`${from}: link to ${to} returned ${r.status}`);
      continue;
    }
    if (hash && !ids(r.body).has(decodeURIComponent(hash))) fail(`${from}: link to ${to}: no element with id="${hash}" on ${target}`);
  }

  // per page
  for (const [p, html] of pages) {
    const m = html.match(PLACEHOLDER);
    if (m) fail(`${p}: placeholder ${m[0]}`);
    if (html.includes("号]") || html.includes("[微信")) fail(`${p}: Chinese placeholder`);
    for (const g of GOOGLE) if (html.includes(g)) fail(`${p}: references ${g}`);

    const h1 = (html.match(/<h1[\s>]/g) || []).length;
    if (h1 !== 1) fail(`${p}: ${h1} <h1> elements (want 1)`);
    const title = decode((html.match(/<title>([^<]*)<\/title>/) || [])[1] || "");
    if (!title || title.length > 60) fail(`${p}: title "${title}" is ${title.length} chars (max 60)`);
    const desc = meta(html, "name", "description");
    if (!desc || desc.length > 155) fail(`${p}: description is ${desc.length} chars (max 155)`);
    const canon = (html.match(/<link rel="canonical" href="([^"]+)"/) || [])[1];
    if (canon !== (p === "/" ? SITE : SITE + p)) fail(`${p}: canonical is ${canon}`);
    if (!meta(html, "property", "og:image")) fail(`${p}: no og:image`);
    if (meta(html, "name", "twitter:card") !== "summary_large_image") fail(`${p}: no twitter:card`);
    for (const img of html.matchAll(/<img\s[^>]*>/g)) if (!/\salt="/.test(img[0])) fail(`${p}: <img> without alt`);

    const lang = (html.match(/<html[^>]*\slang="([^"]+)"/) || [])[1];
    if (lang !== (p === "/zh" ? "zh-Hans" : "en")) fail(`${p}: <html lang="${lang}">`);
    const alts = [...html.matchAll(/<link rel="alternate" hrefLang="([^"]+)" href="([^"]+)"/gi)].map((m) => `${m[1]}=${m[2]}`).sort();
    if (HOMES.has(p)) {
      const want = [`en=${SITE}`, `x-default=${SITE}`, `zh-Hans=${SITE}/zh`].sort();
      if (alts.join() !== want.join()) fail(`${p}: hreflang is [${alts.join(", ")}], want [${want.join(", ")}]`);
    } else if (alts.length) fail(`${p}: English-only page should have no hreflang`);

    // JSON-LD
    const types = [];
    for (const s of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
      try {
        const data = JSON.parse(s[1]);
        if (data["@context"] !== "https://schema.org" || !data["@type"]) fail(`${p}: JSON-LD block without @context/@type`);
        const walk = (o) => {
          if (Array.isArray(o)) return o.forEach(walk);
          if (o && typeof o === "object")
            for (const [k, v] of Object.entries(o)) {
              if (v === "" || v === null || (Array.isArray(v) && !v.length)) fail(`${p}: JSON-LD ${data["@type"]}.${k} is empty`);
              walk(v);
            }
        };
        walk(data);
        types.push(data["@type"]);
      } catch (e) {
        fail(`${p}: JSON-LD does not parse (${e.message})`);
      }
    }
    if (!types.includes("Organization")) fail(`${p}: no Organization JSON-LD`);
    if (!HOMES.has(p) && !types.includes("BreadcrumbList")) fail(`${p}: no BreadcrumbList JSON-LD`);
    for (const t of REQUIRED_LD[p] || []) if (!types.includes(t)) fail(`${p}: no ${t} JSON-LD`);
    if (p === "/services" && types.filter((t) => t === "Service").length !== 6) fail(`/services: want 6 Service JSON-LD blocks`);

    // banned words in visible copy
    let text = visibleText(html);
    for (const a of BANNED_ALLOW) text = text.replace(a, "");
    const banned = [...new Set([...text.matchAll(BANNED)].map((x) => x[0]))];
    if (banned.length) fail(`${p}: banned word(s) in copy: ${banned.join(", ")}`);
  }

  // 404 page
  const nf = await get("/this-page-does-not-exist");
  if (nf.status !== 404) fail(`unknown route returned ${nf.status}, want 404`);
  else if (!nf.body.includes("find that page")) fail("custom 404 page not rendered");

  // built assets: no Google
  const walkDir = (d) => (fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walkDir(path.join(d, e.name)) : [path.join(d, e.name)])) : []);
  const built = [...walkDir(path.join(ROOT, ".next/static")), ...walkDir(path.join(ROOT, ".next/server/app"))].filter((f) => /\.(js|css|html|rsc|json|txt)$/.test(f));
  for (const f of built) {
    const s = fs.readFileSync(f, "utf8");
    for (const g of GOOGLE) if (s.includes(g)) fail(`${path.relative(ROOT, f)} references ${g}`);
  }

  await levelsAndPrices(pages);

  // config fixtures
  const all = [...pages.values()].join("\n");
  if (FIXTURE === "empty") {
    for (const s of ["wa.me/", "mailto:", 'id="whatsapp"', 'id="wechat"', 'id="email"', "Students served", "Chat on WhatsApp", "Add us on WeChat", "WhatsApp 咨询", "微信号"]) {
      if (all.includes(s)) fail(`empty config: "${s}" should be hidden`);
    }
    // (the legal pages carry their own fixed "Last updated" date, not the config value)
    if ((pages.get("/") || "").includes("Last updated") || (pages.get("/zh") || "").includes("更新于")) fail("empty config: lastUpdated line should be hidden");
    const fab = (pages.get("/") || "").match(/<a[^>]*class="chat-fab[^>]*>/);
    if (!fab || !fab[0].includes('href="/contact"')) fail("empty config: chat button should link to /contact");
  }
  if (FIXTURE === "sample") {
    const want = {
      "/": ["https://wa.me/85200000000?text=Hello%20from%20the%20sample%20config", "mailto:hello@example.com", "Last updated December 2026", "Students served", "Sample caption", "Sample Company Limited · 1 Sample Road, Sample City", "https://example.com/linkedin"],
      "/contact": ["sample-wechat-id", "9:00–18:00 (Sample time)", 'id="wechat"', 'id="email"', 'data-chat="whatsapp"'],
      "/faq": ["Within 2 sample days after your requirement sheet", "Standard: $2.35 per submission, from 60"],
      "/about": ["Sample City", "Partner terms"],
      "/agencies": ["within one sample day", "https://example.com/partner-terms"],
      "/privacy": ["We keep your details for 12 sample months.", "hello@example.com"],
      "/refund-policy": ["You paid for 120 submissions at $2.35 ($282) and cancel after 30. Refund = $282 − 30 × $2.35 = $211.50.", "at least 60 submissions", "within 7 sample days", "hello@example.com"],
      "/zh": ["更新于 2026 年 12 月", "样例说明 · 2026 年 12 月", "扫码，或搜索微信号 sample-wechat-id", "+85200000000", "https://wa.me/85200000000"],
    };
    for (const [p, list] of Object.entries(want)) for (const s of list) if (!decode((pages.get(p) || "").replace(/<!-- -->/g, "")).includes(s)) fail(`sample config: ${p} should show "${s}"`);
    if ((pages.get("/") || "").includes("Referrals agreed</dt>")) fail("sample config: null counter should be hidden");
    if (!(await get("/llms.txt")).body.includes("hello@example.com")) fail("sample config: llms.txt should list the email");
  }

  console.log(`Checked ${pages.size} pages, ${linkRefs.length} links, ${built.length} built files${FIXTURE ? ` (config: ${FIXTURE})` : ""}.`);
}

main()
  .catch((e) => fail(String(e?.stack || e)))
  .finally(() => {
    stop();
    if (errors.length) {
      console.error(`\n${errors.length} problem(s):`);
      for (const e of errors) console.error(`  ✗ ${e}`);
      process.exit(1);
    }
    console.log("All site checks passed.");
    process.exit(0);
  });
