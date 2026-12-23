import { useState , useRef } from 'react';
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
import { HOME_FAQS } from '../lib/content';

const reveal = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
};

const problems = [
  { big: '50%+', text: 'staff turnover in hospitality, so the same instructions get repeated every month' },
  { big: '4–6 h', text: 'a week lost chasing tasks, with no proof anything was done' },
  { big: '1 group', text: 'per problem: kitchen, suppliers, repairs, HR. Information lives everywhere' },
];

const values = [
  { Icon: Bot, title: 'An AI operations manager', text: 'Miya helps you decide, assigns tasks and coordinates the team, in plain language.' },
  { Icon: Layers, title: 'One control layer', text: 'Shifts, tasks, incidents, stock, HR and finance in one place, instead of five tools.' },
  { Icon: MessageCircle, title: 'Zero-friction staff', text: 'Your team receives tasks and answers on WhatsApp. Nothing to install, nothing to learn.' },
  { Icon: ClipboardList, title: 'Built for execution', text: 'Every task stays visible until it is done, proven, or in front of the right manager.' },
  { Icon: MapPin, title: 'Geo clock-in', text: 'Staff clock in on WhatsApp with their live location and a selfie. No hardware.' },
];

const loop = [
  { Icon: Send, title: 'Assign', text: 'One sentence to Miya, or set it once and it repeats.' },
  { Icon: BellRing, title: 'Follow up', text: 'Reminders on WhatsApp during the shift, sooner when urgent.' },
  { Icon: Camera, title: 'Prove', text: 'A live photo, location or signature closes the task.' },
  { Icon: Siren, title: 'Escalate', text: 'Missed or blocked work reaches the right manager, with the reason.' },
  { Icon: TrendingUp, title: 'Report', text: 'One debrief a day: done, on time, still open.' },
];

const results = [
  { value: 1.5, decimals: 1, suffix: ' h', label: 'of manager follow-up automated every day' },
  { value: 2, suffix: '×', label: 'faster response to incidents' },
  { value: 800, prefix: '€', suffix: '+', label: 'saved a month per restaurant: less waste, fewer shortages, time back' },
  { value: 3, prefix: '< ', suffix: ' min', label: 'to set up, with no training day' },
];

const compare = {
  cols: ['Scheduling apps', 'Team chat apps', 'Excel + WhatsApp groups', 'Mizan AI'],
  rows: [
    { label: 'Tasks with proof and follow-up', v: [false, false, false, true] },
    { label: 'Staff use WhatsApp, nothing to install', v: [false, false, true, true] },
    { label: 'No training needed', v: [false, false, true, true] },
    { label: 'English, French, Arabic and voice', v: [false, false, false, true] },
    { label: 'Shifts, tasks, incidents, stock and HR in one place', v: [false, false, false, true] },
  ],
};

const testimonials = [
  {
    quote:
      'Mizan completely transformed how we manage operations and staff scheduling. What used to take hours now takes minutes.',
    author: 'Hamza Hadni',
    role: 'Owner, Barometre, Marrakech',
    image: '/images/hamza.png',
  },
  {
    quote: 'Our staff turnover dropped by 40% since implementing Mizan. The team loves the WhatsApp integration.',
    author: 'Mohammed Al-Habib',
    role: 'General Manager, Coastal Kitchen',
    image: '/images/mohammed.png',
  },
  {
    quote:
      "The performance insights helped us identify and fix issues we didn't even know existed. ROI in the first month.",
    author: 'Imran Haidar',
    role: 'General Manager, Ima Restaurant, Benguerir',
    image: '/images/imran.png',
  },
];

function Counter({ value, prefix = '', suffix = '' }: { value: number; prefix?: string; suffix?: string }) {
  return <AnimatedCounter end={value} prefix={prefix} suffix={suffix} />;
}

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="mz-faq">
      {HOME_FAQS.map((item, i) => {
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
  const stageRef = useRef<HTMLDivElement>(null);
  useStoryVisibility(stageRef);
  return (
    <div className="mz-home">
      <Navigation />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(HOME_FAQS)) }} />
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
                <span className="mz-dot" aria-hidden /> Meet Miya, your AI operations manager
              </p>
              <h1 className="hx-title">
                Run your entire business{' '}
                <span className="hx-title__wa">
                  on WhatsApp.
                  <svg viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden>
                    <path d="M4 16 C 60 6, 120 4, 170 10 S 260 20, 296 8" />
                  </svg>
                </span>
              </h1>
              <p className="hx-lede">
                Miya assigns the work, chases it and proves it got done. Your team just uses
                WhatsApp. You get one dashboard and only what needs you.
              </p>
              <div className="mz-hero__ctas">
                <a href={APP_SIGNUP_URL} className="mz-btn mz-btn--primary mz-btn--lg">
                  Start free for 14 days <ArrowRight size={18} aria-hidden />
                </a>
                <a href={CALENDLY_DEMO_URL} target="_blank" rel="noopener noreferrer" className="mz-btn mz-btn--ghost mz-btn--lg">
                  Book a demo
                </a>
              </div>
              <ul className="mz-hero__facts">
                <li>
                  <Check size={16} aria-hidden /> Live in under 3 minutes
                </li>
                <li>
                  <Check size={16} aria-hidden /> No app to install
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
                <Laptop label="The Mizan AI manager dashboard on a laptop">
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

        {/* PROBLEM */}
        <section className="hx-problem">
          <div className="container-custom">
            <motion.div {...reveal} className="mz-section__head mz-section__head--light">
              <p className="mz-eyebrow mz-eyebrow--dark">The problem</p>
              <h2>Your restaurant already runs on WhatsApp. Just not on purpose.</h2>
            </motion.div>
            <div className="hx-problem__grid">
              {problems.map((p, i) => (
                <motion.div key={p.big} {...reveal} transition={{ ...reveal.transition, delay: i * 0.08 }} className="hx-problem__item">
                  <strong>{p.big}</strong>
                  <p>{p.text}</p>
                </motion.div>
              ))}
            </div>
            <motion.figure {...reveal} className="hx-quote">
              <blockquote>“We have a WhatsApp group for each kind of problem.”</blockquote>
              <figcaption>Salmane Tazi, Restaurant Manager</figcaption>
            </motion.figure>
          </div>
        </section>

        {/* ROUTING */}
        <section className="mz-section hx-routing">
          <div className="container-custom">
            <motion.div {...reveal} className="mz-section__head">
              <p className="mz-eyebrow">How it works</p>
              <h2>Your team talks. Miya routes it.</h2>
              <p>
                Voice notes, French, Arabic, English. Every message lands with the right person and
                the right system, and nothing falls through the cracks.
              </p>
            </motion.div>
            <motion.div {...reveal}>
              <RoutingFlow />
            </motion.div>
          </div>
        </section>

        {/* VALUES */}
        {/* MIZAN IN ACTION */}
        <section className="mz-section hx-action" aria-labelledby="action-title">
          <div className="container-custom">
            <motion.div {...reveal} className="mz-section__head mz-section__head--light">
              <p className="mz-eyebrow mz-eyebrow--dark">Mizan in action</p>
              <h2 id="action-title">One app your team already has. Every role, every shift.</h2>
              <p>
                From the first clock-in to the last approval, your team just uses WhatsApp. Miya logs the
                proof, routes the problems and tells you only what needs you.
              </p>
            </motion.div>
            <motion.div {...reveal}>
              <SceneReel />
            </motion.div>
          </div>
        </section>

        <section className="mz-section mz-section--sand">
          <div className="container-custom">
            <motion.div {...reveal} className="mz-section__head">
              <p className="mz-eyebrow">What you get</p>
              <h2>An assistant manager that never clocks out.</h2>
            </motion.div>
            <div className="hx-values">
              {values.map(({ Icon, title, text }, i) => (
                <motion.div key={title} {...reveal} transition={{ ...reveal.transition, delay: i * 0.06 }} className="hx-value">
                  <span className="hx-value__icon">
                    <Icon size={22} aria-hidden />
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
              <p className="mz-eyebrow mz-eyebrow--dark">Accountability, built in</p>
              <h2>Not reminders. Follow-through.</h2>
              <p>Most tools stop once a task is assigned. Miya keeps going until it's done.</p>
            </motion.div>
            <ol className="hx-loop">
              {loop.map(({ Icon, title, text }, i) => (
                <motion.li key={title} {...reveal} transition={{ ...reveal.transition, delay: i * 0.07 }}>
                  <span className="hx-loop__icon">
                    <Icon size={20} aria-hidden />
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
              <p className="mz-eyebrow">Results from our pilot restaurants</p>
              <h2>Pays for itself in the first week.</h2>
            </motion.div>
            <div className="hx-results">
              {results.map((r, i) => (
                <motion.div key={r.label} {...reveal} transition={{ ...reveal.transition, delay: i * 0.07 }} className="hx-result">
                  <strong>
                    {'decimals' in r ? (
                      <>
                        {r.value}
                        {r.suffix}
                      </>
                    ) : (
                      <Counter value={r.value} prefix={r.prefix} suffix={r.suffix} />
                    )}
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
              <p className="mz-eyebrow">Fully onboarded in under 3 minutes</p>
              <h2>Sign up before your coffee cools.</h2>
              <p>No consultants. No training day. Three steps and Miya is working your next shift.</p>
            </motion.div>
            <div className="hx-setup">
              {[
                { n: '1', t: 'Pick your business', d: 'Miya loads the right automations.', C: SetupBusiness },
                { n: '2', t: 'Choose your modules', d: 'Pay only for what you switch on.', C: SetupModules },
                { n: '3', t: 'Invite your team', d: 'Everyone gets a WhatsApp. Done.', C: SetupTeam },
              ].map(({ n, t, d, C }, i) => (
                <motion.figure key={n} {...reveal} transition={{ ...reveal.transition, delay: i * 0.1 }} className="hx-setup__step">
                  <C />
                  <figcaption>
                    <span>{n}</span>
                    <div>
                      <strong>{t}</strong>
                      <p>{d}</p>
                    </div>
                  </figcaption>
                </motion.figure>
              ))}
            </div>
            <div className="mz-center">
              <a href={APP_SIGNUP_URL} className="mz-btn mz-btn--primary mz-btn--lg">
                Start your free trial <ArrowRight size={18} aria-hidden />
              </a>
            </div>
          </div>
        </section>

        {/* COMPARE */}
        <section className="mz-section">
          <div className="container-custom">
            <motion.div {...reveal} className="mz-section__head">
              <p className="mz-eyebrow">Why Mizan</p>
              <h2>Other tools need training. We don't.</h2>
              <p>WhatsApp is already on every frontline worker's phone. That's our head start, and yours.</p>
            </motion.div>
            <motion.div {...reveal} className="hx-compare" role="table" aria-label="Mizan AI compared with other tools">
              <div className="hx-compare__row hx-compare__row--head" role="row">
                <span role="columnheader" />
                {compare.cols.map((c, i) => (
                  <span key={c} role="columnheader" className={i === 3 ? 'is-us' : ''}>
                    {i === 3 ? <img src="/logo-96.png" alt="" width={18} height={18} /> : null}
                    {c}
                  </span>
                ))}
              </div>
              {compare.rows.map((row) => (
                <div key={row.label} className="hx-compare__row" role="row">
                  <span role="rowheader">{row.label}</span>
                  {row.v.map((ok, i) => (
                    <span key={i} role="cell" className={`${i === 3 ? 'is-us' : ''} ${ok ? 'ok' : 'no'}`} aria-label={ok ? 'Yes' : 'No'}>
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
              <p className="mz-eyebrow mz-eyebrow--dark">Simple pricing</p>
              <h2>
                From <span>490 MAD</span> a month.
                <br />
                Unlimited staff.
              </h2>
              <p>The platform and Miya included. Add only the modules you run. 14 days free.</p>
            </div>
            <div className="hx-price__ctas">
              <a href="/pricing" className="mz-btn mz-btn--primary mz-btn--lg">
                See pricing <ArrowRight size={18} aria-hidden />
              </a>
              <a href={APP_SIGNUP_URL} className="mz-btn mz-btn--ghost mz-btn--lg">
                Start free
              </a>
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="mz-section">
          <div className="container-custom">
            <motion.div {...reveal} className="mz-section__head">
              <p className="mz-eyebrow">Customers</p>
              <h2>Operators who stopped chasing their team.</h2>
            </motion.div>
            <div className="mz-quotes">
              {testimonials.map((t, i) => (
                <motion.figure key={t.author} {...reveal} transition={{ ...reveal.transition, delay: i * 0.08 }} className="mz-quote">
                  <div className="mz-quote__stars" aria-label="5 out of 5">
                    {[0, 1, 2, 3, 4].map((n) => (
                      <Star key={n} size={15} aria-hidden />
                    ))}
                  </div>
                  <blockquote>“{t.quote}”</blockquote>
                  <figcaption>
                    <img src={t.image} alt="" width={44} height={44} loading="lazy" />
                    <div>
                      <strong>{t.author}</strong>
                      <span>{t.role}</span>
                    </div>
                  </figcaption>
                </motion.figure>
              ))}
            </div>
            <div className="mz-center">
              <a href="/case-studies" className="mz-link">
                Read their stories <ArrowRight size={16} aria-hidden />
              </a>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="mz-section mz-section--sand" id="faq">
          <div className="container-custom mz-faq-wrap">
            <motion.div {...reveal} className="mz-section__head mz-section__head--left">
              <p className="mz-eyebrow">Questions</p>
              <h2>Good to know</h2>
              <p>
                Something else? Write to{' '}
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
            <h2>Give Miya tomorrow's shift.</h2>
            <p>14 days free. Unlimited staff. Live in under 3 minutes.</p>
            <div className="mz-hero__ctas mz-hero__ctas--center">
              <a href={APP_SIGNUP_URL} className="mz-btn mz-btn--primary mz-btn--lg">
                Start free <ArrowRight size={18} aria-hidden />
              </a>
              <a href={CALENDLY_DEMO_URL} target="_blank" rel="noopener noreferrer" className="mz-btn mz-btn--ghost mz-btn--lg">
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
