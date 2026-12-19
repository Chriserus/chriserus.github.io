import { SITE_URL, caseStudies, person } from './site';

export const THEME_COLOR = '#101317';
export const OG_IMAGE_PATH = '/og.png';
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;
export const OG_IMAGE_TYPE = 'image/png';
export const OG_LOCALE = 'en_US';
export const SITE_LANGUAGE = 'en';
export const PROFILE_USERNAME = 'Chriserus';
export const PROFILE_FIRST_NAME = 'Krzysztof';
export const PROFILE_LAST_NAME = 'Borowiecki';
export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const WEBPAGE_ID = `${SITE_URL}/#webpage`;
export const INDEXABLE_ROBOTS = 'index, follow, max-image-preview:large';
export const NOINDEX_ROBOTS = 'noindex, follow';

export type OgType = 'profile' | 'article' | 'website';

export type PageSeo = {
  title: string;
  description: string;
  path: string;
  canonical: string;
  ogType: OgType;
  robots: string;
  ogImageAlt: string;
  indexable: boolean;
};

type PageSeoInput = {
  title: string;
  description: string;
  ogType: OgType;
  ogImageAlt: string;
  indexable: boolean;
};

const PAGES: Record<string, PageSeoInput> = {
  '/': {
    title: 'Krzysztof Borowiecki - Senior Fullstack Engineer, Wrocław',
    description:
      'Senior Fullstack Engineer (Java, TypeScript) with blockchain. Enterprise backends, web apps, Web3, and AI-assisted workflows. Based in Wrocław, Poland.',
    ogType: 'profile',
    ogImageAlt: `${person.name}, ${person.jobTitle}`,
    indexable: true,
  },
  '/work/smart-home/': {
    title: 'Self-hosted smart-home platform - Krzysztof Borowiecki',
    description:
      'Self-hosted smart-home platform: Home Assistant, Frigate NVR, ESPHome, Proxmox, UniFi, Zigbee and Shelly, uptime monitoring, e-ink dashboards, and AI agents.',
    ogType: 'article',
    ogImageAlt: `${caseStudies[0].title} by ${person.name}`,
    indexable: true,
  },
  '/work/web3/': {
    title: 'Open-source Web3 contributions - Krzysztof Borowiecki',
    description: caseStudies[1].seoDescription,
    ogType: 'article',
    ogImageAlt: `${caseStudies[1].title} by ${person.name}`,
    indexable: true,
  },
  '/404/': {
    title: 'Page not found on chriserus.com - Krzysztof Borowiecki',
    description:
      'This page is not on chriserus.com. Return home for Krzysztof Borowiecki, Senior Fullstack Engineer (Java, TypeScript) with blockchain, in Wrocław, Poland.',
    ogType: 'website',
    ogImageAlt: `${person.name}, ${person.jobTitle}`,
    indexable: false,
  },
};

export const INDEXABLE_PATHS = ['/', '/work/smart-home/', '/work/web3/'] as const;

export function normalizePath(path: string): string {
  if (!path || path === '/') return '/';
  let pathname = path.startsWith('/') ? path : `/${path}`;
  if (pathname === '/404.html') return '/404/';
  if (!pathname.endsWith('/')) pathname += '/';
  return pathname;
}

export function canonicalUrl(path: string): string {
  return new URL(normalizePath(path), `${SITE_URL}/`).href;
}

export function ogImageUrl(): string {
  return new URL(OG_IMAGE_PATH, `${SITE_URL}/`).href;
}

export function getPageSeo(
  path = '/',
  overrides: { title?: string; description?: string } = {},
): PageSeo {
  const normalized = normalizePath(path);
  const configured = PAGES[normalized];
  const title = overrides.title ?? configured?.title ?? person.name;
  const description = overrides.description ?? configured?.description ?? person.summary;
  const indexable = configured?.indexable ?? true;
  const ogType = configured?.ogType ?? (normalized.startsWith('/work/') ? 'article' : 'website');

  return {
    title,
    description,
    path: normalized,
    canonical: canonicalUrl(normalized),
    ogType,
    robots: indexable ? INDEXABLE_ROBOTS : NOINDEX_ROBOTS,
    ogImageAlt: configured?.ogImageAlt ?? `${person.name}, ${person.jobTitle}`,
    indexable,
  };
}
