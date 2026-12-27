import puppeteer from 'puppeteer-core';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';

const base = process.env.SITE_ORIGIN ?? 'http://127.0.0.1:4321';
const outDir = process.env.SHOT_DIR ?? '/opt/cursor/artifacts';
await mkdir(outDir, { recursive: true });

const pages = [
  { path: '/', name: 'home' },
  { path: '/work/smart-home/', name: 'work_smart_home' },
  { path: '/work/web3/', name: 'work_web3' },
  { path: '/work/java-backend/', name: 'work_java_backend' },
];

const viewports = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'mobile', width: 390, height: 844 },
];

const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH ?? '/usr/bin/google-chrome-stable',
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--font-render-hinting=none'],
  headless: true,
});

const page = await browser.newPage();
await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);

for (const vp of viewports) {
  for (const route of pages) {
    await page.setViewport({ width: vp.width, height: vp.height, deviceScaleFactor: 1 });
    await page.goto(`${base}${route.path}`, { waitUntil: 'networkidle0' });
    await page.evaluateHandle('document.fonts.ready');
    const file = path.join(outDir, `${route.name}_${vp.name}.png`);
    await page.screenshot({ path: file, fullPage: true, type: 'png' });
    console.log('wrote', file);
  }
}

await browser.close();
