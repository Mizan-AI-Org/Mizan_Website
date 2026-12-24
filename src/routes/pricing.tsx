import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check, Minus, Plus } from 'lucide-react';
import { Navigation } from '../components/Navigation';
import { Footer } from '../components/Footer';
import { faqJsonLd } from '../lib/seo';
import { num, useT } from '../i18n';
import { APP_SIGNUP_URL, CALENDLY_DEMO_URL } from '../lib/links';

/* Prices mirror the app's billing defaults (MAD, excluding VAT). Yearly = 10 months. */
const PLATFORM = 490;
const EXTRA_LOCATION = 290;
const VAT = 0.2;

const BUNDLES = [
  { key: 'workforce', price: 590, separately: 760 },
  { key: 'execution', price: 490, separately: 670 },
  { key: 'business', price: 790, separately: 1060 },
] as const;

export default function Pricing() {
  const { pricing: t, common } = useT();
  const [yearly, setYearly] = useState(false);
  const [chosen, setChosen] = useState<Record<(typeof BUNDLES)[number]['key'], boolean>>({
    workforce: true,
    execution: true,
    business: false,
  });
  const [locations, setLocations] = useState(1);

  const monthly = useMemo(() => {
    const bundles = BUNDLES.filter((b) => chosen[b.key]).reduce((sum, b) => sum + b.price, 0);
    return PLATFORM + bundles + Math.max(0, locations - 1) * EXTRA_LOCATION;
  }, [chosen, locations]);

  const shown = yearly ? monthly * 10 : monthly;
  const per = yearly ? common.perYear : common.perMonth;

  return (
    <div className="mz-page">
      <Navigation />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(t.faq.list)) }}
      />
      <main id="main-content">
        <header className="mz-pagehead hx-hero hx-pagehero mz-pagehead--dark">
          <div className="hx-hero__aurora" aria-hidden />
          <div className="hx-hero__grid-bg" aria-hidden />
          <div className="container-custom">
            <p className="mz-eyebrow mz-eyebrow--dark">
              <span className="mz-dot" aria-hidden /> {t.eyebrow}
            </p>
            <h1 className="hx-pagehero__title">
              {t.title} <span className="hx-accent">{t.titleAccent}</span>
            </h1>
            <p>{t.lede}</p>
            <div className="mz-toggle" role="group" aria-label={t.period}>
              <button
                type="button"
                className={!yearly ? 'is-active' : ''}
                aria-pressed={!yearly}
                onClick={() => setYearly(false)}
              >
                {t.monthly}
              </button>
              <button
                type="button"
                className={yearly ? 'is-active' : ''}
                aria-pressed={yearly}
                onClick={() => setYearly(true)}
              >
                {t.yearly} <span>{t.free2}</span>
              </button>
            </div>
          </div>
        </header>

        <section className="mz-section mz-section--tight">
          <div className="container-custom mz-price-grid">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="mz-price-platform"
            >
              <p className="mz-price-platform__label">{t.platform}</p>
              <p className="mz-price-platform__price">
                <strong>{num(yearly ? PLATFORM * 10 : PLATFORM)}</strong> {common.currency} <span>{per}</span>
              </p>
              <ul>
                {t.includes.map((item) => (
                  <li key={item}>
                    <Check size={16} aria-hidden /> {item}
                  </li>
                ))}
              </ul>
              <a href={APP_SIGNUP_URL} className="mz-btn mz-btn--primary">
                {common.startFree14} <ArrowRight size={18} aria-hidden />
              </a>
              <p className="mz-price-platform__note">{t.note(EXTRA_LOCATION)}</p>
            </motion.div>

            <div className="mz-bundles">
              {BUNDLES.map((b, i) => (
                <motion.label
                  key={b.key}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * (i + 1) }}
                  className={`mz-bundle ${chosen[b.key] ? 'is-on' : ''}`}
                >
                  <input
                    type="checkbox"
                    checked={chosen[b.key]}
                    onChange={(e) => setChosen((c) => ({ ...c, [b.key]: e.target.checked }))}
                  />
                  <div className="mz-bundle__head">
                    <span className="mz-bundle__check" aria-hidden>
                      <Check size={14} />
                    </span>
                    <div>
                      <h2>{t.bundles[b.key].name}</h2>
                      <p>{t.bundles[b.key].pitch}</p>
                    </div>
                    <div className="mz-bundle__price">
                      <strong dir="ltr">+{num(yearly ? b.price * 10 : b.price)}</strong>
                      <span>{common.currency} {per}</span>
                      <em>{t.separately(num(yearly ? b.separately * 10 : b.separately))}</em>
                    </div>
                  </div>
                  <ul>
                    {t.bundles[b.key].modules.map((m) => (
                      <li key={m.name}>
                        <strong>{m.name}</strong>
                        <span>{m.text}</span>
                      </li>
                    ))}
                  </ul>
                </motion.label>
              ))}

              <div className="mz-total">
                <div className="mz-total__locations">
                  <span>{t.locations}</span>
                  <div className="mz-stepper">
                    <button
                      type="button"
                      aria-label={t.fewer}
                      onClick={() => setLocations((n) => Math.max(1, n - 1))}
                    >
                      <Minus size={16} aria-hidden />
                    </button>
                    <output aria-live="polite">{locations}</output>
                    <button
                      type="button"
                      aria-label={t.more}
                      onClick={() => setLocations((n) => Math.min(50, n + 1))}
                    >
                      <Plus size={16} aria-hidden />
                    </button>
                  </div>
                </div>
                <div className="mz-total__sum">
                  <span>{t.estimate}</span>
                  <strong>
                    {num(shown)} <small>{common.currency} {per}</small>
                  </strong>
                  <em>
                    {t.vat(num(shown * (1 + VAT)))}
                  </em>
                </div>
              </div>
              <p className="mz-price-hint">{t.hint}</p>
            </div>
          </div>
        </section>

        <section className="mz-section mz-section--sand">
          <div className="container-custom mz-faq-wrap">
            <div className="mz-section__head mz-section__head--left">
              <p className="mz-eyebrow">{t.faq.eyebrow}</p>
              <h2>{t.faq.title}</h2>
              <p>
                {t.faq.before}{' '}
                <a href={CALENDLY_DEMO_URL} target="_blank" rel="noopener noreferrer" className="mz-inline-link">
                  {t.faq.link}
                </a>{' '}
                {t.faq.after}
              </p>
            </div>
            <div className="mz-faq">
              {t.faq.list.map((f) => (
                <details key={f.question} className="mz-faq__item">
                  <summary className="mz-faq__q">
                    <span>{f.question}</span>
                    <Plus size={18} aria-hidden />
                  </summary>
                  <div className="mz-faq__a">
                    <p>{f.answer}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="mz-cta">
          <div className="container-custom mz-cta__inner">
            <h2>{t.cta.title}</h2>
            <p>{t.cta.text}</p>
            <div className="mz-hero__ctas mz-hero__ctas--center">
              <a href={APP_SIGNUP_URL} className="mz-btn mz-btn--primary">
                {common.startFree} <ArrowRight size={18} aria-hidden />
              </a>
              <a href={CALENDLY_DEMO_URL} target="_blank" rel="noopener noreferrer" className="mz-btn mz-btn--ghost">
                {common.bookDemo}
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
