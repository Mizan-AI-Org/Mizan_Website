/** Language facts shared by the app and the build. No texts here. */
export const LOCALES = ['en', 'fr', 'ar'] as const;
export type Locale = (typeof LOCALES)[number];

export const LOCALE_INFO: Record<Locale, { name: string; short: string; dir: 'ltr' | 'rtl'; og: string }> = {
  en: { name: 'English', short: 'EN', dir: 'ltr', og: 'en_US' },
  fr: { name: 'Français', short: 'FR', dir: 'ltr', og: 'fr_MA' },
  ar: { name: 'العربية', short: 'ع', dir: 'rtl', og: 'ar_MA' },
};

export const ARABIC_FONT_URL =
  'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap';

/** "/fr/pricing" → ["fr", "/pricing"]. English has no prefix. */
export function splitLocale(pathname: string): [Locale, string] {
  const m = /^\/(fr|ar)(?=\/|$)(.*)$/.exec(pathname);
  return m ? [m[1] as Locale, m[2] || '/'] : ['en', pathname || '/'];
}

/** The same page in another language: ("/pricing", "fr") → "/fr/pricing". */
export function withLocale(path: string, locale: Locale) {
  const bare = splitLocale(path)[1];
  if (locale === 'en') return bare;
  return bare === '/' ? `/${locale}` : `/${locale}${bare}`;
}
