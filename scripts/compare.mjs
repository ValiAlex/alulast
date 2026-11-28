// Screenshots each page on the live site and on the local clone, reports the pixel
// difference, console errors and failed requests of the clone.
//   node scripts/compare.mjs <out-dir> [http://localhost:3000] [route ...]
import puppeteer from 'puppeteer-core';
import pixelmatch from 'pixelmatch';
import { PNG } from 'pngjs';
import fs from 'node:fs';
import path from 'node:path';
import manifest from '../content/manifest.json' with { type: 'json' };

const [out, local = 'http://localhost:3000', ...only] = process.argv.slice(2);
const routes = only.length ? only : Object.keys(manifest);
fs.mkdirSync(out, { recursive: true });
const browser = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true });
// Third-party widgets render differently per domain/session: leave them out of the comparison.
const BLOCK = /cdn-cookieyes|googletagmanager|google-analytics|linkedin/;
// e.g. COMPARE_BLOCK_LOCAL=SofiaProLight to reproduce the live site's blocked (mixed-content) font.
const BLOCK_LOCAL = process.env.COMPARE_BLOCK_LOCAL ? new RegExp(process.env.COMPARE_BLOCK_LOCAL) : null;

async function shot(url, width, log) {
  const page = await browser.newPage();
  await page.setViewport({ width, height: 900 });
  await page.setRequestInterception(true);
  page.on('request', (r) => (BLOCK.test(r.url()) || (log && BLOCK_LOCAL?.test(r.url())) ? r.abort() : r.continue()));
  if (log) {
    page.on('console', (m) => m.type() === 'error' && log.push(`console: ${m.text().slice(0, 200)}`));
    page.on('pageerror', (e) => log.push(`pageerror: ${e.message.slice(0, 200)}`));
    page.on('response', (r) => r.status() >= 400 && log.push(`${r.status()} ${r.url()}`));
  }
  await page.goto(url, { waitUntil: 'networkidle2', timeout: 60000 });
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 300) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 80)); }
    window.scrollTo(0, 0);
    await document.fonts.ready;
  });
  await new Promise((r) => setTimeout(r, 2500));
  // Freeze animations/sliders so both captures are comparable.
  await page.addStyleTag({ content: '*,*::before,*::after{animation-play-state:paused!important;transition:none!important;caret-color:transparent!important}' });
  const buf = await page.screenshot({ fullPage: true });
  await page.close();
  return PNG.sync.read(Buffer.from(buf));
}

const results = [];
for (const route of routes) {
  for (const width of [1440, 390]) {
    const log = [];
    const a = await shot(`https://alulast.com/${route}${route ? '/' : ''}`, width);
    const b = await shot(`${local}/${route}${route ? '/' : ''}`, width, log);
    const w = Math.max(a.width, b.width), h = Math.max(a.height, b.height);
    const pad = (img) => { const p = new PNG({ width: w, height: h }); PNG.bitblt(img, p, 0, 0, img.width, img.height, 0, 0); return p; };
    const pa = pad(a), pb = pad(b), diff = new PNG({ width: w, height: h });
    const n = pixelmatch(pa.data, pb.data, diff.data, w, h, { threshold: 0.1 });
    const name = `${route.replace(/\//g, '__') || 'home'}@${width}`;
    fs.writeFileSync(path.join(out, `${name}.live.png`), PNG.sync.write(a));
    fs.writeFileSync(path.join(out, `${name}.local.png`), PNG.sync.write(b));
    fs.writeFileSync(path.join(out, `${name}.diff.png`), PNG.sync.write(diff));
    const r = { name, live: `${a.width}x${a.height}`, local: `${b.width}x${b.height}`, diffPct: +((100 * n) / (w * h)).toFixed(3), issues: [...new Set(log)] };
    results.push(r);
    console.log(`${r.diffPct.toString().padStart(7)}%  ${name.padEnd(42)} live ${r.live} local ${r.local}${r.issues.length ? `  issues: ${r.issues.length}` : ''}`);
  }
}
await browser.close();
fs.writeFileSync(path.join(out, 'report.json'), JSON.stringify(results, null, 2));
