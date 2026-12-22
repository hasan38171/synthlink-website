#!/usr/bin/env node
/**
 * Layout checks on the BUILT site in Chromium (Part 3 + Part 8):
 *   - no horizontal page scroll at 360, 375, 390, 768, 1024, 1280, 1440 on every page
 *   - the header never overflows and its links never overlap (760 to 1440)
 *   - header breakpoints: menu button below 760, nav from 760, chat chips from 1360
 *   - pricing buttons open the contact form with the plan already chosen
 *   - phone menu: 44×44 button, aria-expanded, Esc closes
 * Run after `next build`. Uses the Chromium that Playwright installed
 * (or PLAYWRIGHT_CHROMIUM_PATH).
 */
import { spawn } from "node:child_process";
import path from "node:path";
import { chromium } from "playwright";

const PORT = Number(process.env.CHECK_PORT || 3998);
const BASE = `http://127.0.0.1:${PORT}`;
const PAGES = ["/", "/services", "/pricing", "/how-it-works", "/wall-of-wins", "/agencies", "/blog", "/faq", "/about", "/contact", "/privacy", "/refund-policy", "/zh", "/this-page-does-not-exist"];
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
  await Promise.all([360, 375, 390, 768, 1024, 1280, 1440].map(async (width) => {
    const ctx = await browser.newContext({ viewport: { width, height: 900 } });
    const page = await ctx.newPage();
    for (const p of PAGES) {
      await page.goto(BASE + p, { waitUntil: "load" });
      const sw = await page.evaluate(() => document.documentElement.scrollWidth);
      if (sw > width) errors.push(`${p} @${width}px: page scrolls sideways (scrollWidth ${sw})`);
    }
    await ctx.close();
  }));

  for (const home of ["/", "/zh"])
  for (const width of [760, 959, 960, 1024, 1099, 1100, 1280, 1366, 1440]) {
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
      const boxes = [...row.querySelectorAll("a, button")].filter((el) => el.offsetParent !== null).map((el) => [el.textContent.trim(), el.getBoundingClientRect()]);
      for (let i = 1; i < boxes.length; i++) if (boxes[i][1].left < boxes[i - 1][1].right - 0.5) out.push(`"${boxes[i][0]}" overlaps "${boxes[i - 1][0]}"`);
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

  // pricing buttons → contact form
  {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    const page = await ctx.newPage();
    for (const [from, plan, value] of [
      ["/pricing", "solo", "On your own"],
      ["/pricing", "group-2", "Group of 2"],
      ["/zh", "group-3", "Group of 3"],
    ]) {
      await page.goto(BASE + from, { waitUntil: "load" });
      await page.locator(`main a[href="/contact?plan=${plan}#start"]`).click();
      await page.waitForURL(`**/contact?plan=${plan}#start`);
      const chosen = await page.waitForFunction((v) => document.querySelector('select[name="plan"]')?.value === v, value, { timeout: 5000 }).catch(() => null);
      if (!chosen) errors.push(`${from}: plan ${plan} is not chosen in the form`);
      const members = await page.locator('input[name="groupMembers"]').count();
      if (members !== (plan === "solo" ? 0 : 1)) errors.push(`${from}: plan ${plan} shows ${members} group-member fields`);
    }
    await page.locator('select[name="plan"]').selectOption("Premium service (quote)");
    if (await page.locator('input[name="groupMembers"]').count()) errors.push("form: group-member field should go when the plan is not a group");
    await page.goto(`${BASE}/contact`, { waitUntil: "load" });
    if ((await page.locator('select[name="plan"]').inputValue()) !== "") errors.push("form: no plan should be chosen on /contact");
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
  for (const label of ["Services", "Pricing", "How it works", "Wall of Wins", "For agencies", "Blog", "FAQ", "Get 5 free positions"]) {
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
