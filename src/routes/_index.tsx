import { createElement, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Check,
  X as XIcon,
  Send,
  BellRing,
  Camera,
  Siren,
  TrendingUp,
  Bot,
  Layers,
  MessageCircle,
  ClipboardList,
  MapPin,
  Plus,
  Minus,
  Star,
} from 'lucide-react';
import { Navigation } from '../components/Navigation';
import { Footer } from '../components/Footer';
import { useStoryVisibility } from '../lib/useStoryClock';
import { MiyaPhone } from '../components/MiyaPhone';
import { Laptop } from '../components/devices/Laptop';
import { DashboardMock } from '../components/mocks/DashboardMock';
import { SceneReel } from '../components/SceneReel';
import { RoutingFlow } from '../components/mocks/RoutingFlow';
import { SetupBusiness, SetupModules, SetupTeam } from '../components/mocks/SetupMocks';
import { LogoMarquee } from '../components/LogoMarquee';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { APP_SIGNUP_URL, CALENDLY_DEMO_URL } from '../lib/links';
import { faqJsonLd } from '../lib/seo';
import { STORIES } from '../lib/stories';
import { lp, useT } from '../i18n';

const reveal = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
};

const VALUE_ICONS = [Bot, Layers, MessageCircle, ClipboardList, MapPin];
const LOOP_ICONS = [Send, BellRing, Camera, Siren, TrendingUp];
const RESULT_VALUES = [1.5, 2, 800, 3];
const SETUP_STEPS = [SetupBusiness, SetupModules, SetupTeam];
/** Which tool does what, in the order of the comparison's columns. */
const COMPARE = [
  [false, false, false, true],
  [false, false, true, true],
  [false, false, true, true],
  [false, false, false, true],
  [false, false, false, true],
];

function Counter({ value, prefix = '', suffix = '' }: { value: number; prefix?: string; suffix?: string }) {
  return <AnimatedCounter end={value} prefix={prefix} suffix={suffix} />;
}

function Faq() {
  const { list } = useT().home.faq;
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="mz-faq">
      {list.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.question} className={`mz-faq__item ${isOpen ? 'is-open' : ''}`}>
            <button type="button" className="mz-faq__q" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : i)}>
              <span>{item.question}</span>
              {isOpen ? <Minus size={18} aria-hidden /> : <Plus size={18} aria-hidden />}
            </button>
            <div className="mz-faq__a" hidden={!isOpen}>
              <p>{item.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function Index() {
  const { home: t, common, dash, customers } = useT();
  const stageRef = useRef<HTMLDivElement>(null);
  useStoryVisibility(stageRef);
  return (
    <div className="mz-home">
      <Navigation />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(t.faq.list)) }} />
      <main id="main-content">
        {/* HERO */}
        <section className="hx-hero" aria-label="Mizan AI">
          <div className="hx-hero__aurora" aria-hidden />
          <div className="hx-hero__grid-bg" aria-hidden />
          <div className="container-custom hx-hero__inner">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="hx-hero__copy"
            >
              <p className="mz-eyebrow mz-eyebrow--dark">
                <span className="mz-dot" aria-hidden /> {t.eyebrow}
              </p>
              <h1 className="hx-title">
                {t.title}{' '}
                <span className="hx-title__wa">
                  {t.titleAccent}
                  <svg viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden>
                    <path d="M4 16 C 60 6, 120 4, 170 10 S 260 20, 296 8" />
                  </svg>
                </span>
              </h1>
              <p className="hx-lede">{t.lede}</p>
              <div className="mz-hero__ctas">
                <a href={APP_SIGNUP_URL} className="mz-btn mz-btn--primary mz-btn--lg">
                  {common.startFree14} <ArrowRight size={18} aria-hidden />
                </a>
                <a href={CALENDLY_DEMO_URL} target="_blank" rel="noopener noreferrer" className="mz-btn mz-btn--ghost mz-btn--lg">
                  {common.bookDemo}
                </a>
              </div>
              <ul className="mz-hero__facts">
                <li>
                  <Check size={16} aria-hidden /> {t.facts[0]}
                </li>
                <li>
                  <Check size={16} aria-hidden /> {t.facts[1]}
                </li>
                <li>
                  <Check size={16} aria-hidden /> English · Français · العربية
                </li>
              </ul>
            </motion.div>

            <div className="hx-stage" ref={stageRef}>
              <motion.div
                initial={{ opacity: 0, y: 40, rotateX: 8 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="hx-stage__laptop"
              >
                <Laptop label={dash.label}>
                  <DashboardMock />
                </Laptop>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="hx-stage__phone"
              >
                <div className="hx-float">
                  <MiyaPhone />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <LogoMarquee />

        {/* MIZAN IN ACTION */}
        <section className="mz-section hx-action" aria-labelledby="action-title">
          <div className="container-custom">
            <motion.div {...reveal} className="mz-section__head mz-section__head--light">
              <p className="mz-eyebrow mz-eyebrow--dark">{t.action.eyebrow}</p>
              <h2 id="action-title">{t.action.title}</h2>
              <p>{t.action.text}</p>
            </motion.div>
            <motion.div {...reveal}>
              <SceneReel />
            </motion.div>
          </div>
        </section>

        {/* ROUTING */}
        <section className="mz-section hx-routing">
          <div className="container-custom">
            <motion.div {...reveal} className="mz-section__head">
              <p className="mz-eyebrow">{t.routing.eyebrow}</p>
              <h2>{t.routing.title}</h2>
              <p>{t.routing.text}</p>
            </motion.div>
            <motion.div {...reveal}>
              <RoutingFlow />
            </motion.div>
          </div>
        </section>

        {/* VALUES */}
        <section className="mz-section mz-section--sand">
          <div className="container-custom">
            <motion.div {...reveal} className="mz-section__head">
              <p className="mz-eyebrow">{t.values.eyebrow}</p>
              <h2>{t.values.title}</h2>
            </motion.div>
            <div className="hx-values">
              {t.values.list.map(({ title, text }, i) => (
                <motion.div key={title} {...reveal} transition={{ ...reveal.transition, delay: i * 0.06 }} className="hx-value">
                  <span className="hx-value__icon">
                    {createElement(VALUE_ICONS[i], { size: 22, 'aria-hidden': true })}
                  </span>
                  <span className="hx-value__n">0{i + 1}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* LOOP */}
        <section className="mz-section mz-section--ink">
          <div className="container-custom">
            <motion.div {...reveal} className="mz-section__head mz-section__head--light">
              <p className="mz-eyebrow mz-eyebrow--dark">{t.loop.eyebrow}</p>
              <h2>{t.loop.title}</h2>
              <p>{t.loop.text}</p>
            </motion.div>
            <ol className="hx-loop">
              {t.loop.list.map(({ title, text }, i) => (
                <motion.li key={title} {...reveal} transition={{ ...reveal.transition, delay: i * 0.07 }}>
                  <span className="hx-loop__icon">
                    {createElement(LOOP_ICONS[i], { size: 20, 'aria-hidden': true })}
                  </span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </motion.li>
              ))}
            </ol>
          </div>
        </section>

        {/* RESULTS */}
        <section className="mz-section">
          <div className="container-custom">
            <motion.div {...reveal} className="mz-section__head">
              <p className="mz-eyebrow">{t.results.eyebrow}</p>
              <h2>{t.results.title}</h2>
            </motion.div>
            <div className="hx-results">
              {t.results.list.map((r, i) => (
                <motion.div key={r.label} {...reveal} transition={{ ...reveal.transition, delay: i * 0.07 }} className="hx-result">
                  <strong>
                    {r.fixed || <Counter value={RESULT_VALUES[i]} prefix={r.prefix} suffix={r.suffix} />}
                  </strong>
                  <p>{r.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* SETUP */}
        <section className="mz-section mz-section--mint" id="setup">
          <div className="container-custom">
            <motion.div {...reveal} className="mz-section__head">
              <p className="mz-eyebrow">{t.setup.eyebrow}</p>
              <h2>{t.setup.title}</h2>
              <p>{t.setup.text}</p>
            </motion.div>
            <div className="hx-setup">
              {SETUP_STEPS.map((Step, i) => (
                <motion.figure key={i} {...reveal} transition={{ ...reveal.transition, delay: i * 0.1 }} className="hx-setup__step">
                  <Step />
                  <figcaption>
                    <span>{i + 1}</span>
                    <div>
                      <strong>{t.setup.steps[i].t}</strong>
                      <p>{t.setup.steps[i].d}</p>
                    </div>
                  </figcaption>
                </motion.figure>
              ))}
            </div>
            <div className="mz-center">
              <a href={APP_SIGNUP_URL} className="mz-btn mz-btn--primary mz-btn--lg">
                {t.setup.cta} <ArrowRight size={18} aria-hidden />
              </a>
            </div>
          </div>
        </section>

        {/* COMPARE */}
        <section className="mz-section">
          <div className="container-custom">
            <motion.div {...reveal} className="mz-section__head">
              <p className="mz-eyebrow">{t.compare.eyebrow}</p>
              <h2>{t.compare.title}</h2>
              <p>{t.compare.text}</p>
            </motion.div>
            <motion.div {...reveal} className="hx-compare" role="table" aria-label={t.compare.aria}>
              <div className="hx-compare__row hx-compare__row--head" role="row">
                <span role="columnheader" />
                {t.compare.cols.map((c, i) => (
                  <span key={c} role="columnheader" className={i === 3 ? 'is-us' : ''}>
                    {i === 3 ? <img src="/logo-96.png" alt="" width={18} height={18} /> : null}
                    {c}
                  </span>
                ))}
              </div>
              {COMPARE.map((cells, r) => (
                <div key={r} className="hx-compare__row" role="row">
                  <span role="rowheader">{t.compare.rows[r]}</span>
                  {cells.map((ok, i) => (
                    <span key={i} role="cell" className={`${i === 3 ? 'is-us' : ''} ${ok ? 'ok' : 'no'}`} aria-label={ok ? common.yes : common.no}>
                      {ok ? <Check size={18} aria-hidden /> : <XIcon size={16} aria-hidden />}
                    </span>
                  ))}
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* PRICING TEASER */}
        <section className="hx-price">
          <div className="container-custom hx-price__inner">
            <div>
              <p className="mz-eyebrow mz-eyebrow--dark">{t.price.eyebrow}</p>
              <h2>
                {t.price.from} <span>{t.price.amount}</span> {t.price.after}
                <br />
                {t.price.line2}
              </h2>
              <p>{t.price.text}</p>
            </div>
            <div className="hx-price__ctas">
              <a href={lp('/pricing')} className="mz-btn mz-btn--primary mz-btn--lg">
                {common.seePricing} <ArrowRight size={18} aria-hidden />
              </a>
              <a href={APP_SIGNUP_URL} className="mz-btn mz-btn--ghost mz-btn--lg">
                {common.startFree}
              </a>
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="mz-section">
          <div className="container-custom">
            <motion.div {...reveal} className="mz-section__head">
              <p className="mz-eyebrow">{t.quotes.eyebrow}</p>
              <h2>{t.quotes.title}</h2>
            </motion.div>
            <div className="mz-quotes">
              {STORIES.map(({ id, author, image }, i) => (
                <motion.figure key={id} {...reveal} transition={{ ...reveal.transition, delay: i * 0.08 }} className="mz-quote">
                  <div className="mz-quote__stars" aria-label={t.quotes.stars}>
                    {[0, 1, 2, 3, 4].map((n) => (
                      <Star key={n} size={15} aria-hidden />
                    ))}
                  </div>
                  <blockquote>
                    <q>{customers.stories[id].quote}</q>
                  </blockquote>
                  <figcaption>
                    <img src={image} alt="" width={44} height={44} loading="lazy" />
                    <div>
                      <strong>{author}</strong>
                      <span>{customers.stories[id].homeRole}</span>
                    </div>
                  </figcaption>
                </motion.figure>
              ))}
            </div>
            <div className="mz-center">
              <a href={lp('/case-studies')} className="mz-link">
                {t.quotes.link} <ArrowRight size={16} aria-hidden />
              </a>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="mz-section mz-section--sand" id="faq">
          <div className="container-custom mz-faq-wrap">
            <motion.div {...reveal} className="mz-section__head mz-section__head--left">
              <p className="mz-eyebrow">{t.faq.eyebrow}</p>
              <h2>{t.faq.title}</h2>
              <p>
                {t.faq.text}{' '}
                <a href="mailto:sales@heymizan.ai" className="mz-inline-link">
                  sales@heymizan.ai
                </a>
                .
              </p>
            </motion.div>
            <Faq />
          </div>
        </section>

        {/* CTA */}
        <section className="mz-cta hx-cta">
          <div className="hx-hero__aurora" aria-hidden />
          <div className="container-custom mz-cta__inner">
            <h2>{t.cta.title}</h2>
            <p>{t.cta.text}</p>
            <div className="mz-hero__ctas mz-hero__ctas--center">
              <a href={APP_SIGNUP_URL} className="mz-btn mz-btn--primary mz-btn--lg">
                {common.startFree} <ArrowRight size={18} aria-hidden />
              </a>
              <a href={CALENDLY_DEMO_URL} target="_blank" rel="noopener noreferrer" className="mz-btn mz-btn--ghost mz-btn--lg">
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
