#!/usr/bin/env node
/**
 * Layout checks on the BUILT site in Chromium (Part 3 + Part 8):
 *   - no horizontal page scroll at 360, 390, 768, 1024, 1280, 1440 on every page
 *   - the header never overflows (760, 1024, 1280, 1366, 1440)
 *   - header breakpoints: menu button below 760, nav from 760, chat chips from 1360
 *   - phone menu: 44×44 button, aria-expanded, Esc closes
 * Run after `next build`. Uses the Chromium that Playwright installed
 * (or PLAYWRIGHT_CHROMIUM_PATH).
 */
import { spawn } from "node:child_process";
import path from "node:path";
import { chromium } from "playwright";

const PORT = Number(process.env.CHECK_PORT || 3998);
const BASE = `http://127.0.0.1:${PORT}`;
const PAGES = ["/", "/services", "/how-it-works", "/wall-of-wins", "/agencies", "/blog", "/faq", "/about", "/contact", "/privacy", "/refund-policy", "/zh", "/this-page-does-not-exist"];
const errors = [];

const server = spawn(process.execPath, [path.join(process.cwd(), "node_modules/next/dist/bin/next"), "start", "-p", String(PORT)], { stdio: "ignore" });
process.on("exit", () => server.kill("SIGTERM"));
for (let i = 0; i < 100; i++) {
  try {
    if ((await fetch(`${BASE}/robots.txt`)).ok) break;
  } catch {}
  await new Promise((r) => setTimeout(r, 300));
}

const browser = await chromium.launch(process.env.PLAYWRIGHT_CHROMIUM_PATH ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH } : {});
try {
  const extra = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const probe = await extra.newPage();
  await probe.goto(`${BASE}/`);
  const hasChips = (await probe.locator('header a:has-text("WhatsApp"), header a:has-text("WeChat")').count()) > 0;
  await extra.close();
  for (const width of [360, 390, 768, 1024, 1280, 1440]) {
    const ctx = await browser.newContext({ viewport: { width, height: 900 } });
    const page = await ctx.newPage();
    for (const p of PAGES) {
      await page.goto(BASE + p, { waitUntil: "load" });
      const sw = await page.evaluate(() => document.documentElement.scrollWidth);
      if (sw > width) errors.push(`${p} @${width}px: page scrolls sideways (scrollWidth ${sw})`);
    }
    await ctx.close();
  }

  for (const home of ["/", "/zh"])
  for (const width of [760, 1024, 1280, 1366, 1440]) {
    const ctx = await browser.newContext({ viewport: { width, height: 900 } });
    const page = await ctx.newPage();
    await page.goto(BASE + home);
    const r = await page.evaluate(() => {
      const row = document.querySelector("header > div");
      const out = [...row.querySelectorAll("a, button")]
        .filter((el) => el.offsetParent !== null)
        .filter((el) => {
          const b = el.getBoundingClientRect();
          return b.right > window.innerWidth + 0.5 || b.left < -0.5;
        })
        .map((el) => el.textContent.trim() || el.getAttribute("aria-label"));
      const nav = document.querySelector('header nav[aria-label="Main"]');
      return { overflow: row.scrollWidth > row.clientWidth + 1, out, navVisible: !!nav && getComputedStyle(nav).display !== "none" };
    });
    if (r.overflow || r.out.length) errors.push(`${home} header @${width}px overflows: ${r.out.join(", ") || "row too wide"}`);
    if (!r.navVisible) errors.push(`${home} header @${width}px: nav should be visible`);
    const chips = (await page.locator('header a:has-text("WhatsApp") >> visible=true').count()) > 0;
    if (hasChips && width >= 1360 && !chips) errors.push(`${home} header @${width}px: chat chips should show`);
    if (width < 1360 && chips) errors.push(`${home} header @${width}px: chat chips should be hidden`);
    if (await page.locator('header button[aria-expanded]').isVisible()) errors.push(`${home} header @${width}px: menu button should be hidden`);
    await ctx.close();
  }

  // phone menu
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();
  await page.goto(BASE + "/services");
  const btn = page.locator("header button[aria-expanded]");
  const box = await btn.boundingBox();
  if (!box || box.width < 44 || box.height < 44) errors.push("menu button is smaller than 44×44");
  if (await page.locator('header nav[aria-label="Main"] >> visible=true').count()) errors.push("@390px: desktop nav should be hidden");
  if ((await btn.getAttribute("aria-expanded")) !== "false") errors.push("menu: aria-expanded should start false");
  await btn.click();
  if ((await btn.getAttribute("aria-expanded")) !== "true") errors.push("menu: aria-expanded should be true when open");
  const panel = page.locator(`#${(await btn.getAttribute("aria-controls")).replace(/:/g, "\\:")}`);
  if (!(await panel.isVisible())) errors.push("menu: panel should be visible when open");
  for (const label of ["Services", "How it works", "Wall of Wins", "For agencies", "Blog", "FAQ", "Get 5 free positions"]) {
    if (!(await panel.getByText(label, { exact: true }).isVisible())) errors.push(`menu: "${label}" missing`);
  }
  await page.keyboard.press("Escape");
  if ((await btn.getAttribute("aria-expanded")) !== "false" || (await panel.isVisible())) errors.push("menu: Esc should close it");
  const fab = await page.locator(".chat-fab").boundingBox();
  if (!fab || fab.height < 56) errors.push("chat button should be 56 px tall");
  await ctx.close();
} finally {
  await browser.close();
  server.kill("SIGTERM");
}

if (errors.length) {
  console.error(`${errors.length} layout problem(s):\n` + errors.map((e) => `  ✗ ${e}`).join("\n"));
  process.exit(1);
}
console.log("All layout checks passed.");
process.exit(0);
