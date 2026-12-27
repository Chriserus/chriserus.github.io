import { SITE_URL, person } from './site';
import {
  INDEXABLE_PATHS,
  localeFromPath,
  localizedPath,
  normalizePath,
  t,
  type Locale,
} from '../i18n';

export { INDEXABLE_PATHS, normalizePath };

export const THEME_COLOR = '#101317';
export const THEME_COLOR_LIGHT = '#f2ebe0';
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;
export const OG_IMAGE_TYPE = 'image/png';
export const SITE_LANGUAGE_EN = 'en';
export const SITE_LANGUAGE_PL = 'pl';
export const PROFILE_USERNAME = 'Chriserus';
export const TWITTER_HANDLE = `@${PROFILE_USERNAME}`;
export const PROFILE_FIRST_NAME = 'Krzysztof';
export const PROFILE_LAST_NAME = 'Borowiecki';
export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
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
  ogImage: string;
  ogImageAlt: string;
  ogLocale: 'en_US' | 'pl_PL';
  ogLocaleAlternate: 'en_US' | 'pl_PL';
  indexable: boolean;
  locale: Locale;
  hreflangEn: string;
  hreflangPl: string;
  hreflangDefault: string;
};

const OG_BY_PATH: Record<string, string> = {
  '/': '/og.png',
  '/work/smart-home/': '/og-smart-home.png',
  '/work/web3/': '/og-web3.png',
  '/work/java-backend/': '/og-java-backend.png',
  '/pl/': '/og-pl.png',
  '/pl/work/smart-home/': '/og-pl-smart-home.png',
  '/pl/work/web3/': '/og-pl-web3.png',
  '/pl/work/java-backend/': '/og-pl-java-backend.png',
};

export function canonicalUrl(path: string): string {
  return new URL(normalizePath(path), `${SITE_URL}/`).href;
}

export function ogImageUrl(path = '/'): string {
  const normalized = normalizePath(path);
  const imagePath = OG_BY_PATH[normalized] ?? '/og.png';
  return new URL(imagePath, `${SITE_URL}/`).href;
}

export function webpageId(path: string): string {
  const normalized = normalizePath(path);
  if (normalized === '/') return `${SITE_URL}/#webpage`;
  return `${canonicalUrl(normalized)}#webpage`;
}

function pageCopy(path: string) {
  const locale = localeFromPath(path);
  const ui = t(locale);
  const normalized = normalizePath(path);
  const enPath = locale === 'pl' ? localizedPath(normalized, 'en') : normalized;

  if (enPath === '/') {
    return {
      title: ui.metaTitleHome,
      description: ui.metaDescriptionHome,
      ogType: 'profile' as const,
      ogImageAlt: `${person.name}, ${ui.jobTitle}`,
      indexable: true,
    };
  }
  if (enPath === '/work/smart-home/') {
    return {
      title: ui.metaTitleSmartHome,
      description: ui.metaDescriptionSmartHome,
      ogType: 'article' as const,
      ogImageAlt: ui.caseStudies[0].ogImageAlt,
      indexable: true,
    };
  }
  if (enPath === '/work/web3/') {
    return {
      title: ui.metaTitleWeb3,
      description: ui.metaDescriptionWeb3,
      ogType: 'article' as const,
      ogImageAlt: ui.caseStudies[1].ogImageAlt,
      indexable: true,
    };
  }
  if (enPath === '/work/java-backend/') {
    return {
      title: ui.metaTitleJavaBackend,
      description: ui.metaDescriptionJavaBackend,
      ogType: 'article' as const,
      ogImageAlt: ui.caseStudies[2].ogImageAlt,
      indexable: true,
    };
  }
  return {
    title: ui.metaTitle404,
    description: ui.metaDescription404,
    ogType: 'website' as const,
    ogImageAlt: `${person.name}, ${ui.jobTitle}`,
    indexable: false,
  };
}

export function getPageSeo(
  path = '/',
  overrides: { title?: string; description?: string } = {},
): PageSeo {
  const normalized = normalizePath(path);
  const locale = localeFromPath(normalized);
  const ui = t(locale);
  const configured = pageCopy(normalized);
  const title = overrides.title ?? configured.title;
  const description = overrides.description ?? configured.description;
  const enUrl = canonicalUrl(localizedPath(normalized, 'en'));
  const plUrl = canonicalUrl(localizedPath(normalized, 'pl'));

  return {
    title,
    description,
    path: normalized,
    canonical: canonicalUrl(normalized),
    ogType: configured.ogType,
    robots: configured.indexable ? INDEXABLE_ROBOTS : NOINDEX_ROBOTS,
    ogImage: ogImageUrl(normalized),
    ogImageAlt: configured.ogImageAlt,
    ogLocale: ui.ogLocale,
    ogLocaleAlternate: ui.ogLocaleAlternate,
    indexable: configured.indexable,
    locale,
    hreflangEn: enUrl,
    hreflangPl: plUrl,
    hreflangDefault: enUrl,
  };
}
