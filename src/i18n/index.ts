import { en } from './en';
import { pl } from './pl';
import type { Dictionary, Locale, WorkSlug } from './types';

export type { Dictionary, Locale, WorkSlug, CaseStudyCopy } from './types';

export const locales = ['en', 'pl'] as const;
export const defaultLocale: Locale = 'en';
export const dictionaries: Record<Locale, Dictionary> = { en, pl };

export function t(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export function homePath(locale: Locale): string {
  return locale === 'pl' ? '/pl/' : '/';
}

export function workPath(slug: WorkSlug, locale: Locale): string {
  return locale === 'pl' ? `/pl/work/${slug}/` : `/work/${slug}/`;
}

export function localeFromPath(path: string): Locale {
  const normalized = normalizePath(path);
  return normalized === '/pl/' || normalized.startsWith('/pl/') ? 'pl' : 'en';
}

export function normalizePath(path: string): string {
  if (!path || path === '/') return '/';
  let pathname = path.startsWith('/') ? path : `/${path}`;
  if (pathname === '/404.html') return '/404/';
  if (!pathname.endsWith('/')) pathname += '/';
  return pathname;
}

export function englishPath(path: string): string {
  const normalized = normalizePath(path);
  if (normalized === '/pl/') return '/';
  if (normalized.startsWith('/pl/')) return normalized.slice(3);
  return normalized;
}

export function localizedPath(path: string, locale: Locale): string {
  const enPath = englishPath(path);
  if (enPath === '/404/') return locale === 'pl' ? '/pl/' : '/';
  if (locale === 'en') return enPath;
  if (enPath === '/') return '/pl/';
  return `/pl${enPath}`;
}

export function alternatePath(path: string): string {
  const locale = localeFromPath(path);
  return localizedPath(path, locale === 'en' ? 'pl' : 'en');
}

export const INDEXABLE_PATHS = [
  '/',
  '/work/smart-home/',
  '/work/web3/',
  '/work/java-backend/',
  '/pl/',
  '/pl/work/smart-home/',
  '/pl/work/web3/',
  '/pl/work/java-backend/',
] as const;
