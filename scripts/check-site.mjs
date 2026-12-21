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
 * Exit code 1 on any failure.
 */
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PORT = Number(process.env.CHECK_PORT || 3999);
const BASE = `http://127.0.0.1:${PORT}`;
const SITE = "https://synthlinkglobal.com";
const FIXTURE = process.env.SITE_CONFIG_FIXTURE || "";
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
  "/services": ["Organization", "BreadcrumbList", "Service"],
  "/faq": ["Organization", "BreadcrumbList", "FAQPage"],
  "/about": ["Organization", "BreadcrumbList", "AboutPage"],
  "/contact": ["Organization", "BreadcrumbList", "ContactPage"],
  "/zh": ["Organization", "FAQPage"],
};
// Home pages in each language: no breadcrumb.
const HOMES = new Set(["/", "/zh"]);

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
  for (const p of ["/", "/zh", "/privacy", "/refund-policy"]) if (!routes.includes(p)) fail(`sitemap is missing ${p}`);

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
      const bare = to.split("#")[0] || p;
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
      "/contact": ["sample-wechat-id", "9:00–18:00 (Sample time)", 'id="whatsapp"', 'id="wechat"', 'id="email"'],
      "/faq": ["Within 2 sample days after your requirement sheet", "setup fee of US$1"],
      "/services": ["setup fee of US$1"],
      "/about": ["Sample City", "Partner terms"],
      "/agencies": ["within one sample day", "https://example.com/partner-terms"],
      "/privacy": ["We keep your details for 12 sample months.", "hello@example.com"],
      "/refund-policy": ["setup fee of US$1", "within 7 sample days", "hello@example.com"],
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
