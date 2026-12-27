// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { SITE_URL, CV_PDF_PATH } from './src/data/site.ts';
import { INDEXABLE_PATHS } from './src/data/seo.ts';

const sitemapPages = new Set([
  ...INDEXABLE_PATHS.map((path) => new URL(path, `${SITE_URL}/`).href),
  `${SITE_URL}${CV_PDF_PATH}`,
]);

/** @param {import('@astrojs/sitemap').SitemapItem} item */
function withXDefault(item) {
  const links = item.links ? [...item.links] : [];
  const english = links.find((link) => link.lang === 'en');
  if (english && !links.some((link) => link.lang === 'x-default')) {
    links.push({ url: english.url, lang: 'x-default' });
  }
  return {
    url: item.url,
    links: links.length ? links : undefined,
  };
}

// Static GitHub Pages build for custom domain chriserus.com (base '/').
export default defineConfig({
  site: SITE_URL,
  base: '/',
  output: 'static',
  trailingSlash: 'always',
  build: {
    inlineStylesheets: 'always',
  },
  integrations: [
    sitemap({
      filter: (page) => sitemapPages.has(page),
      customPages: [`${SITE_URL}${CV_PDF_PATH}`],
      i18n: {
        defaultLocale: 'en',
        locales: {
          en: 'en',
          pl: 'pl',
        },
      },
      serialize: withXDefault,
    }),
  ],
  fonts: [
    {
      name: 'Inter',
      cssVariable: '--font-inter',
      provider: fontProviders.fontsource(),
      weights: ['400 700'],
      styles: ['normal'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['ui-sans-serif', 'system-ui', 'sans-serif'],
    },
    {
      name: 'JetBrains Mono',
      cssVariable: '--font-jetbrains',
      provider: fontProviders.fontsource(),
      weights: ['400 500'],
      styles: ['normal'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['ui-monospace', 'monospace'],
      display: 'optional',
    },
  ],
});
