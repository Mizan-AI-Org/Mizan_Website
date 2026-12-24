import { useEffect, useRef, useState } from 'react';
import { Check, Globe } from 'lucide-react';
import { locale, rememberLocale, useT } from '../i18n';
import { LOCALES, LOCALE_INFO, withLocale } from '../i18n/locales';

/** Switches language and stays on the same page. */
export function LanguageMenu() {
  const t = useT();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      ref.current?.querySelector('button')?.focus();
    };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div className="lang" ref={ref}>
      <button
        type="button"
        className="lang__btn"
        aria-expanded={open}
        aria-label={`${t.nav.language}: ${LOCALE_INFO[locale].name}`}
        onClick={() => setOpen((o) => !o)}
      >
        <Globe size={17} aria-hidden />
        <span aria-hidden>{LOCALE_INFO[locale].short}</span>
      </button>
      {open && (
        <ul className="lang__list">
          {LOCALES.map((l) => (
            <li key={l}>
              <a
                href={withLocale(window.location.pathname, l)}
                hrefLang={l}
                lang={l}
                aria-current={l === locale ? 'true' : undefined}
                onClick={() => {
                  rememberLocale(l);
                  setOpen(false);
                }}
              >
                {LOCALE_INFO[l].name}
                {l === locale && <Check size={15} aria-hidden />}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
