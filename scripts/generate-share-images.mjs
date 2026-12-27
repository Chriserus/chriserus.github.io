import puppeteer from 'puppeteer-core';
import { writeFile } from 'node:fs/promises';
import path from 'node:path';

const base = process.env.SITE_ORIGIN ?? 'http://127.0.0.1:4321';
const publicDir = path.resolve('public');

const shots = [
  { url: '/og-preview/', file: 'og.png' },
  { url: '/og-preview/smart-home/', file: 'og-smart-home.png' },
  { url: '/og-preview/web3/', file: 'og-web3.png' },
  { url: '/og-preview/java-backend/', file: 'og-java-backend.png' },
  { url: '/og-preview/pl/', file: 'og-pl.png' },
  { url: '/og-preview/pl/smart-home/', file: 'og-pl-smart-home.png' },
  { url: '/og-preview/pl/web3/', file: 'og-pl-web3.png' },
  { url: '/og-preview/pl/java-backend/', file: 'og-pl-java-backend.png' },
];

const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH ?? '/usr/bin/google-chrome-stable',
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--font-render-hinting=none'],
  headless: true,
});

async function shot(page, url, file, width, height) {
  await page.setViewport({ width, height, deviceScaleFactor: 1 });
  await page.goto(url, { waitUntil: 'networkidle0' });
  await page.evaluateHandle('document.fonts.ready');
  const buf = await page.screenshot({ type: 'png', clip: { x: 0, y: 0, width, height } });
  await writeFile(file, buf);
  console.log('wrote', file);
}

const page = await browser.newPage();
for (const item of shots) {
  await shot(page, `${base}${item.url}`, path.join(publicDir, item.file), 1200, 630);
}

await page.setContent(`<!doctype html>
<html><head><style>
  html,body{margin:0;width:180px;height:180px;background:#101317}
  svg{display:block}
</style></head><body>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="180" height="180">
  <rect width="32" height="32" rx="6" fill="#101317"/>
  <rect x="0.75" y="0.75" width="30.5" height="30.5" rx="5.25" fill="none" stroke="#e4ae3a" stroke-width="1.5"/>
  <text x="7" y="22" fill="#e4ae3a" font-family="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace" font-size="16" font-weight="600">$</text>
</svg>
</body></html>`, { waitUntil: 'load' });
await page.setViewport({ width: 180, height: 180, deviceScaleFactor: 1 });
await writeFile(
  path.join(publicDir, 'apple-touch-icon.png'),
  await page.screenshot({ type: 'png', clip: { x: 0, y: 0, width: 180, height: 180 } }),
);
console.log('wrote apple-touch-icon.png');

await page.setContent(`<!doctype html>
<html><head><style>
  html,body{margin:0;width:32px;height:32px;background:#101317}
  svg{display:block}
</style></head><body>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32">
  <rect width="32" height="32" rx="6" fill="#101317"/>
  <rect x="0.75" y="0.75" width="30.5" height="30.5" rx="5.25" fill="none" stroke="#e4ae3a" stroke-width="1.5"/>
  <text x="7" y="22" fill="#e4ae3a" font-family="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace" font-size="16" font-weight="600">$</text>
</svg>
</body></html>`, { waitUntil: 'load' });
await page.setViewport({ width: 32, height: 32, deviceScaleFactor: 1 });
await writeFile(
  path.join(publicDir, 'favicon-32.png'),
  await page.screenshot({ type: 'png', clip: { x: 0, y: 0, width: 32, height: 32 } }),
);
console.log('wrote favicon-32.png');

await browser.close();
