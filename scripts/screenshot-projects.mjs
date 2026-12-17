// Captures a homepage screenshot of every portfolio site into public/projects/<slug>.jpg
// Then run scripts/to-webp (or any converter) to produce the .webp files the site uses.
// Usage:
//   node scripts/screenshot-projects.mjs              -> only sites without a screenshot yet
//   node scripts/screenshot-projects.mjs --force      -> re-capture everything
//   node scripts/screenshot-projects.mjs govsmart ... -> re-capture just these slugs
import { chromium } from 'playwright';
import { readFile, access, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const projects = JSON.parse(await readFile(new URL('../src/data/projects.json', import.meta.url)));
const outDir = fileURLToPath(new URL('../public/projects/', import.meta.url));
await mkdir(outDir, { recursive: true });
const args = process.argv.slice(2);
const force = args.includes('--force');
const only = args.filter((a) => !a.startsWith('--'));

// Common consent-manager containers to hide if clicking "accept" didn't work
const HIDE_CSS = `
  #onetrust-banner-sdk, #onetrust-consent-sdk, #CybotCookiebotDialog, #CybotCookiebotDialogBodyUnderlay,
  .cky-consent-container, .cky-overlay, #cookie-law-info-bar, .cookie-notice-container, #cookie-notice,
  .cc-window, .cc-banner, #truste-consent-track, .osano-cm-window, #usercentrics-root, #hs-eu-cookie-confirmation,
  .needsclick[class*="kl-private"], [aria-label*="cookie" i][role="dialog"], [id*="cookie-banner" i], [class*="cookie-banner" i],
  [class*="CookieConsent" i], .grecaptcha-badge, #klaviyo-bis-modal, div[role="dialog"][aria-modal="true"] { display: none !important; }
  html, body { overflow: auto !important; }
`;

async function dismissOverlays(page) {
  for (const frame of page.frames()) {
    try {
      const btn = frame.getByRole('button', { name: /^(accept all|accept all cookies|accept|allow all|allow all cookies|i agree|agree|got it|ok)$/i }).first();
      if (await btn.isVisible({ timeout: 500 })) await btn.click({ timeout: 1500 });
    } catch {}
  }
  await page.keyboard.press('Escape').catch(() => {});
  await page.addStyleTag({ content: HIDE_CSS }).catch(() => {});
}

const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: 1280, height: 800 },
  userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36',
});

const failed = [];
const queue = projects.filter((p) => !only.length || only.includes(p.slug));

async function worker() {
  while (queue.length) {
    const p = queue.shift();
    const file = `${outDir}${p.slug}.jpg`;
    const webp = `${outDir}${p.slug}.webp`;
    if (!force && !only.length) {
      try { await access(webp); continue; } catch {}
    }
    const page = await context.newPage();
    try {
      await page
        .goto(p.url, { waitUntil: 'load', timeout: 45000 })
        .catch(() => page.goto(p.url, { waitUntil: 'commit', timeout: 60000 }));
      await page.waitForTimeout(4000); // let hero animations / sliders / popups appear
      await dismissOverlays(page);
      await page.waitForTimeout(1200);
      await page.screenshot({ path: file, type: 'jpeg', quality: 80, timeout: 20000 });
      console.log('ok   ', p.slug);
    } catch (e) {
      console.log('FAIL ', p.slug, e.message.split('\n')[0]);
      failed.push(p.slug);
    } finally {
      await page.close();
    }
  }
}

await Promise.all(Array.from({ length: 4 }, worker));
await browser.close();
if (failed.length) console.log('Failed (site will show a placeholder card):', failed.join(', '));
