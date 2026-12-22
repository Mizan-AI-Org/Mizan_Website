import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check, Minus, Plus } from 'lucide-react';
import { Navigation } from '../components/Navigation';
import { Footer } from '../components/Footer';
import { faqJsonLd } from '../lib/seo';
import { APP_SIGNUP_URL, CALENDLY_DEMO_URL } from '../lib/links';

/* Prices mirror the app's billing defaults (MAD, excluding VAT). Yearly = 10 months. */
const PLATFORM = 490;
const EXTRA_LOCATION = 290;
const VAT = 0.2;

type Bundle = {
  key: 'workforce' | 'execution' | 'business';
  name: string;
  price: number;
  separately: number;
  pitch: string;
  modules: { name: string; text: string }[];
};

const BUNDLES: Bundle[] = [
  {
    key: 'workforce',
    name: 'Workforce',
    price: 590,
    separately: 760,
    pitch: 'Know who is working, where and when.',
    modules: [
      { name: 'Geolocation clock-in', text: 'Clock in on WhatsApp with live location and a selfie' },
      { name: 'Attendance & timesheets', text: 'Lateness alerts, daily and monthly recaps' },
      { name: 'Scheduling & shifts', text: 'Rotas, swaps and cover, sent to each person' },
      { name: 'HR & staff files', text: 'Absences, time off, payslips and certificates' },
    ],
  },
  {
    key: 'execution',
    name: 'Execution',
    price: 490,
    separately: 670,
    pitch: 'Make sure the work actually gets done.',
    modules: [
      { name: 'Processes & checklists', text: 'Opening, closing and quality, step by step with photo proof' },
      { name: 'Accountability', text: 'Proof of work, "I can\'t" with a reason, escalation, scorecards' },
      { name: 'Staff incident reporting', text: 'Report by voice, photo or text; routed to the right owner' },
    ],
  },
  {
    key: 'business',
    name: 'Business',
    price: 790,
    separately: 1060,
    pitch: 'Run the numbers behind the service.',
    modules: [
      { name: 'Sales & POS', text: 'Daily sales and forecasts' },
      { name: 'Reservations & orders', text: 'Bookings and customer orders in one list' },
      { name: 'Procurement & stock', text: 'Buy lists, suppliers, stock counts and costs' },
      { name: 'Finance', text: 'Invoices by category and a real P&L' },
    ],
  },
];

const PLATFORM_INCLUDES = [
  'Miya, your AI operations manager, on WhatsApp and the web',
  'Tasks, projects, live operations and approvals',
  'Unlimited staff and one location',
  'English, French and Arabic',
  'Dashboard, reports and a daily debrief',
];

const PRICING_FAQS = [
  {
    question: 'How does the free trial work?',
    answer:
      'Every new account gets 14 days with the modules you choose. You can change modules during the trial. Your first invoice only covers what you keep after the trial ends.',
  },
  {
    question: 'Do you charge per employee?',
    answer:
      'No. Staff are unlimited on every plan. You pay for the platform, the modules you switch on and any extra locations.',
  },
  {
    question: 'Can I add or remove modules later?',
    answer:
      'Yes, at any time from Settings or by asking Miya. A module added mid-month is charged for the days left. A module you remove stays on until the end of the period you paid for.',
  },
  {
    question: 'How do I pay?',
    answer:
      'We send a monthly or yearly invoice in MAD, payable by bank transfer. Prices on this page exclude VAT (20%), which is added on the invoice.',
  },
  {
    question: 'Is there a discount for paying yearly?',
    answer: 'Yes. Paying yearly costs 10 months instead of 12, so two months are free.',
  },
  {
    question: 'We have many locations. Do you offer custom pricing?',
    answer:
      'Each extra location is 290 MAD a month. For groups and franchises with many sites, contact us for volume pricing and a guided rollout.',
  },
];

function mad(n: number) {
  return new Intl.NumberFormat('en-US').format(Math.round(n));
}

export default function Pricing() {
  const [yearly, setYearly] = useState(false);
  const [chosen, setChosen] = useState<Record<Bundle['key'], boolean>>({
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
  const per = yearly ? '/ year' : '/ month';

  return (
    <div className="mz-page">
      <Navigation />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(PRICING_FAQS)) }}
      />
      <main id="main-content">
        <header className="mz-pagehead hx-hero hx-pagehero mz-pagehead--dark">
          <div className="hx-hero__aurora" aria-hidden />
          <div className="hx-hero__grid-bg" aria-hidden />
          <div className="container-custom">
            <p className="mz-eyebrow mz-eyebrow--dark">
              <span className="mz-dot" aria-hidden /> Pricing
            </p>
            <h1 className="hx-pagehero__title">
              One platform. Unlimited staff. <span className="hx-accent">Only what you run.</span>
            </h1>
            <p>
              Start with Miya and the platform, then add what your business needs. 14 days free,
              no card required.
            </p>
            <div className="mz-toggle" role="group" aria-label="Billing period">
              <button
                type="button"
                className={!yearly ? 'is-active' : ''}
                aria-pressed={!yearly}
                onClick={() => setYearly(false)}
              >
                Monthly
              </button>
              <button
                type="button"
                className={yearly ? 'is-active' : ''}
                aria-pressed={yearly}
                onClick={() => setYearly(true)}
              >
                Yearly <span>2 months free</span>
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
              <p className="mz-price-platform__label">Mizan platform · always included</p>
              <p className="mz-price-platform__price">
                <strong>{mad(yearly ? PLATFORM * 10 : PLATFORM)}</strong> MAD <span>{per}</span>
              </p>
              <ul>
                {PLATFORM_INCLUDES.map((item) => (
                  <li key={item}>
                    <Check size={16} aria-hidden /> {item}
                  </li>
                ))}
              </ul>
              <a href={APP_SIGNUP_URL} className="mz-btn mz-btn--primary">
                Start free for 14 days <ArrowRight size={18} aria-hidden />
              </a>
              <p className="mz-price-platform__note">Prices exclude VAT. Extra locations {EXTRA_LOCATION} MAD / month each.</p>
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
                      <h2>{b.name}</h2>
                      <p>{b.pitch}</p>
                    </div>
                    <div className="mz-bundle__price">
                      <strong>+{mad(yearly ? b.price * 10 : b.price)}</strong>
                      <span>MAD {per}</span>
                      <em>{mad(yearly ? b.separately * 10 : b.separately)} if bought separately</em>
                    </div>
                  </div>
                  <ul>
                    {b.modules.map((m) => (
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
                  <span>Locations</span>
                  <div className="mz-stepper">
                    <button
                      type="button"
                      aria-label="Fewer locations"
                      onClick={() => setLocations((n) => Math.max(1, n - 1))}
                    >
                      <Minus size={16} aria-hidden />
                    </button>
                    <output aria-live="polite">{locations}</output>
                    <button
                      type="button"
                      aria-label="More locations"
                      onClick={() => setLocations((n) => Math.min(50, n + 1))}
                    >
                      <Plus size={16} aria-hidden />
                    </button>
                  </div>
                </div>
                <div className="mz-total__sum">
                  <span>Your estimate</span>
                  <strong>
                    {mad(shown)} <small>MAD {per}</small>
                  </strong>
                  <em>
                    {mad(shown * (1 + VAT))} MAD including 20% VAT · unlimited staff
                  </em>
                </div>
              </div>
              <p className="mz-price-hint">
                Need just one module, not the whole bundle? Pick single modules from 190 MAD / month
                during setup.
              </p>
            </div>
          </div>
        </section>

        <section className="mz-section mz-section--sand">
          <div className="container-custom mz-faq-wrap">
            <div className="mz-section__head mz-section__head--left">
              <p className="mz-eyebrow">Billing questions</p>
              <h2>Straight answers</h2>
              <p>
                Running a group?{' '}
                <a href={CALENDLY_DEMO_URL} target="_blank" rel="noopener noreferrer" className="mz-inline-link">
                  Book a call
                </a>{' '}
                and we'll plan the rollout with you.
              </p>
            </div>
            <div className="mz-faq">
              {PRICING_FAQS.map((f) => (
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
            <h2>Try everything free for 14 days.</h2>
            <p>Set up in under 3 minutes. Keep only what earns its place.</p>
            <div className="mz-hero__ctas mz-hero__ctas--center">
              <a href={APP_SIGNUP_URL} className="mz-btn mz-btn--primary">
                Start free <ArrowRight size={18} aria-hidden />
              </a>
              <a href={CALENDLY_DEMO_URL} target="_blank" rel="noopener noreferrer" className="mz-btn mz-btn--ghost">
                Book a demo
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
