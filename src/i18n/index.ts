import type { Dict } from './en';
import { LOCALE_INFO, splitLocale, withLocale, type Locale } from './locales';

export type { Dict, Locale };

// The address decides the language; switching language loads the other page.
export const locale: Locale = typeof window === 'undefined' ? 'en' : splitLocale(window.location.pathname)[0];
export const dir = LOCALE_INFO[locale].dir;

let dict: Dict;

const load: Record<Locale, () => Promise<{ default: Dict }>> = {
  en: () => import('./en'),
  fr: () => import('./fr'),
  ar: () => import('./ar'),
};

/** Fetches only the visitor's language. Must finish before the first render. */
export async function loadTexts() {
  dict = (await load[locale]()).default;
}

export function useT(): Dict {
  return dict;
}

/** Internal link in the current language. */
export const lp = (path: string) => withLocale(path, locale);

const numbers = new Intl.NumberFormat(locale === 'en' ? 'en-US' : 'fr-FR');
export const num = (n: number) => numbers.format(Math.round(n));

/** Text direction for a message that may be in another language than the page. */
export const dirOf = (lang: string) => (lang === 'ar' ? 'rtl' : 'ltr');

const KEY = 'mz-lang';
export function rememberLocale(l: string) {
  try {
    localStorage.setItem(KEY, l);
  } catch {
    /* private mode: the choice just isn't kept */
  }
}
export function rememberedLocale(): string | null {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}
