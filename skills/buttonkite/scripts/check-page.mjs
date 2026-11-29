#!/usr/bin/env node
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

// Browser evidence for a page: overflow at three widths, small tap targets, unnamed controls, tab order, focus visibility, console errors.
// Needs Playwright, which this skill never installs. Ask the user to run: npm i -D playwright && npx playwright install chromium
const [target, ...rest] = process.argv.slice(2);
if (!target) {
  console.error('Usage: node check-page.mjs <url or html file> [--shots <dir>]');
  process.exit(1);
}
let playwright;
try {
  playwright = await import('playwright');
} catch {
  console.error('Playwright is not installed. Ask the user to run: npm i -D playwright && npx playwright install chromium. Until then report this page as checked from source only.');
  process.exit(2);
}

const shots = rest.includes('--shots') ? resolve(rest[rest.indexOf('--shots') + 1]) : null;
if (shots) mkdirSync(shots, { recursive: true });
const url = /^https?:|^file:/.test(target) ? target : pathToFileURL(resolve(target)).href;
const browser = await playwright.chromium.launch();
const report = { url, widths: [], consoleErrors: [], tabOrder: [] };
try {
  for (const width of [320, 768, 1280]) {
    const page = await browser.newPage({ viewport: { width, height: 800 } });
    const errors = [];
    page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto(url, { waitUntil: 'load' });
    const result = await page.evaluate(() => {
      const visible = (el) => { const r = el.getBoundingClientRect(); const s = getComputedStyle(el); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none'; };
      const name = (el) => (el.getAttribute('aria-label') || el.getAttribute('aria-labelledby') || el.innerText || el.getAttribute('alt') || el.getAttribute('title') || el.labels?.[0]?.innerText || '').trim();
      const controls = [...document.querySelectorAll('a[href],button,input:not([type=hidden]),select,textarea,[role=button],[tabindex]:not([tabindex="-1"])')].filter(visible);
      const overflowing = [...document.querySelectorAll('body *')].filter((el) => visible(el) && el.getBoundingClientRect().right > innerWidth + 1).slice(0, 5).map((el) => el.tagName.toLowerCase() + (el.className ? `.${String(el.className).split(' ')[0]}` : ''));
      return {
        horizontalScroll: document.documentElement.scrollWidth > innerWidth + 1,
        overflowing,
        smallTargets: controls.filter((el) => { const r = el.getBoundingClientRect(); return r.width < 24 || r.height < 24; }).length,
        unnamed: controls.filter((el) => !name(el)).map((el) => el.tagName.toLowerCase()).slice(0, 5),
        tabOrder: controls.slice(0, 12).map((el) => `${el.tagName.toLowerCase()}: ${name(el).slice(0, 30)}`),
      };
    });
    if (width === 1280) report.tabOrder = result.tabOrder;
    report.widths.push({ width, horizontalScroll: result.horizontalScroll, overflowing: result.overflowing, smallTargets: result.smallTargets, unnamed: result.unnamed });
    report.consoleErrors.push(...errors);
    if (shots) await page.screenshot({ path: `${shots}/page-${width}.png`, fullPage: true });
    await page.close();
  }
  const page = await browser.newPage();
  await page.goto(url, { waitUntil: 'load' });
  await page.keyboard.press('Tab');
  report.firstFocusVisible = await page.evaluate(() => {
    const el = document.activeElement;
    if (!el || el === document.body) return 'nothing focusable';
    const s = getComputedStyle(el);
    return s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0 ? 'outline present' : s.boxShadow !== 'none' ? 'box-shadow present' : 'NO VISIBLE FOCUS INDICATOR';
  });
} finally {
  await browser.close();
}
const problems = report.widths.filter((w) => w.horizontalScroll || w.unnamed.length).length + report.consoleErrors.length + (report.firstFocusVisible === 'NO VISIBLE FOCUS INDICATOR' ? 1 : 0);
console.log(JSON.stringify(report, null, 2));
process.exitCode = problems ? 1 : 0;
