// Loads every live page in headless Chrome, scrolls through it and records
// every request, so lazily-loaded assets and AJAX data can be mirrored too.
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';

const urls = fs.readFileSync(process.argv[2], 'utf8').trim().split('\n');
const out = process.argv[3];
const browser = await puppeteer.launch({
  executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  headless: true,
});
const assets = new Set();
const xhr = [];

for (const url of urls) {
  for (const width of [1440, 390]) {
    const page = await browser.newPage();
    await page.setViewport({ width, height: 900 });
    page.on('response', async (res) => {
      const u = res.url();
      if (!u.startsWith('https://alulast.com')) return;
      const type = res.request().resourceType();
      if (type === 'xhr' || type === 'fetch') {
        let body = '';
        try { body = await res.text(); } catch {}
        xhr.push({ page: url, method: res.request().method(), url: u, post: res.request().postData() || null, status: res.status(), body });
      } else if (type !== 'document') {
        assets.add(u);
      }
    });
    try {
      await page.goto(url, { waitUntil: 'networkidle2', timeout: 60000 });
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 400) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 120));
        }
      });
      await new Promise((r) => setTimeout(r, 2000));
    } catch (e) { console.error(url, e.message); }
    await page.close();
  }
  console.error('done', url);
}
await browser.close();
fs.writeFileSync(out, JSON.stringify({ assets: [...assets].sort(), xhr }, null, 1));
