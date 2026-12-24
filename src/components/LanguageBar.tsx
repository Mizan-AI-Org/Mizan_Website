import { useState } from 'react';
import { X } from 'lucide-react';
import { locale, rememberLocale, rememberedLocale } from '../i18n';
import { LOCALE_INFO, withLocale } from '../i18n/locales';

/** Written in the visitor's own language, so it is not part of the page texts. */
const OFFER = {
  fr: { text: 'Ce site existe aussi en français.', go: 'Voir en français', close: 'Fermer' },
  ar: { text: 'هذا الموقع متوفر أيضًا بالعربية.', go: 'عرض بالعربية', close: 'إغلاق' },
};

/** On English pages: the visitor's earlier choice, else the first French or Arabic browser language. */
function offer(): keyof typeof OFFER | null {
  if (locale !== 'en') return null;
  const wanted = rememberedLocale() ?? navigator.languages?.[0]?.slice(0, 2);
  return wanted === 'fr' || wanted === 'ar' ? wanted : null;
}

/** One small line offering the site in the visitor's language. It never redirects. */
export function LanguageBar() {
  const [lang, setLang] = useState(offer);
  if (!lang) return null;
  const o = OFFER[lang];
  return (
    <aside className="langbar" lang={lang} dir={LOCALE_INFO[lang].dir}>
      <p>{o.text}</p>
      <a href={withLocale(window.location.pathname, lang)} hrefLang={lang} onClick={() => rememberLocale(lang)}>
        {o.go}
      </a>
      <button
        type="button"
        aria-label={o.close}
        onClick={() => {
          rememberLocale('en');
          setLang(null);
        }}
      >
        <X size={16} aria-hidden />
      </button>
    </aside>
  );
}
