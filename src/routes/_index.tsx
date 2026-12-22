import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Check,
  ClipboardCheck,
  CalendarClock,
  Siren,
  Send,
  BellRing,
  Camera,
  TrendingUp,
  MapPin,
  Languages,
  Building2,
  ShieldCheck,
  FileSignature,
  MessageCircle,
  Plus,
  Minus,
  Star,
} from 'lucide-react';
import { Navigation } from '../components/Navigation';
import { Footer } from '../components/Footer';
import { MiyaPhone } from '../components/MiyaPhone';
import { APP_SIGNUP_URL, CALENDLY_DEMO_URL } from '../lib/links';
import { faqJsonLd } from '../lib/seo';
import { HOME_FAQS } from '../lib/content';

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.5 },
};

const customers = [
  { name: 'Barometre', city: 'Marrakech' },
  { name: 'Coastal Kitchen', city: 'Casablanca' },
  { name: 'Ima Restaurant', city: 'Benguerir' },
];

const pains = [
  {
    icon: CalendarClock,
    before: 'Shifts and swaps lost in group chats',
    after:
      'Each person gets their shifts, swaps and reminders on WhatsApp, and the schedule updates itself.',
  },
  {
    icon: ClipboardCheck,
    before: 'Checklists ticked, nothing checked',
    after:
      'Opening, closing and hygiene checklists come back with a live photo and the location they were taken at.',
  },
  {
    icon: Siren,
    before: 'Problems you hear about too late',
    after:
      'Late tasks and incidents go to the right manager straight away. Critical ones reach you immediately.',
  },
];

const loop = [
  { icon: Send, title: 'Assign', text: 'Tell Miya in a sentence, or set it once and it repeats. It goes to a person, a role or whoever is on shift.' },
  { icon: BellRing, title: 'Follow up', text: 'Miya reminds people on WhatsApp during their shift, more often when it is urgent, never at 3 am.' },
  { icon: Camera, title: 'Prove', text: 'Done means done: a live photo, a location or a signature, depending on the task.' },
  { icon: Siren, title: 'Escalate', text: '"I can\'t" and missed deadlines reach the person\'s manager with the reason attached.' },
  { icon: TrendingUp, title: 'Report', text: 'One debrief a day per site: what got done, who was on time, what is still open.' },
];

const modules = [
  {
    group: 'Included in every plan',
    items: ['Operations & Miya', 'Team & invitations', 'Approvals on WhatsApp', 'Web dashboard'],
  },
  {
    group: 'Workforce',
    items: ['Geolocation clock-in with selfie', 'Attendance & timesheets', 'Scheduling & shift swaps', 'HR & staff files'],
  },
  {
    group: 'Execution',
    items: ['Processes & checklists', 'Accountability & scorecards', 'Staff incident reporting'],
  },
  {
    group: 'Business',
    items: ['Sales & POS', 'Reservations & orders', 'Procurement & stock', 'Finance & P&L'],
  },
];

const setup = [
  {
    n: '1',
    title: 'Create your account',
    text: 'Business name, your WhatsApp number, done. Pick your sector and Miya loads the right starter automations.',
    image: '/images/product/setup-industry.webp',
    alt: 'Mizan AI setup: choosing the type of business, with starter automations for restaurants',
  },
  {
    n: '2',
    title: 'Choose what you run',
    text: 'Keep the recommended modules or tailor them. You only pay for what you switch on.',
    image: '/images/product/setup-modules.webp',
    alt: 'Mizan AI setup: choosing modules such as geolocation clock-in, scheduling and checklists',
  },
  {
    n: '3',
    title: 'Invite your team',
    text: 'Upload a list or add people one by one. Everyone gets a WhatsApp message. Nothing to install.',
    image: '/images/product/setup-team.webp',
    alt: 'Mizan AI setup: uploading staff who are invited by WhatsApp',
  },
];

const strengths = [
  { icon: MessageCircle, title: 'WhatsApp first', text: 'Staff work from the app they already use all day. Managers can do everything from WhatsApp that they can on the web.' },
  { icon: Languages, title: 'English, French, Arabic', text: 'Miya replies in each person\'s language, and the dashboard works right to left in Arabic.' },
  { icon: MapPin, title: 'Clock-in you can trust', text: 'Staff clock in with their live location and a selfie, so nobody clocks in from home.' },
  { icon: Building2, title: 'One site or twenty', text: 'Branches with their own teams, stock and P&L, and one view across all of them.' },
  { icon: FileSignature, title: 'Approvals and signatures', text: 'Purchases, leave and contracts approved by button or signed on WhatsApp, with a sealed PDF.' },
  { icon: ShieldCheck, title: 'Your data stays yours', text: 'Encrypted in transit, sensitive fields encrypted at rest, and each business kept separate.' },
];

const testimonials = [
  {
    quote:
      'Mizan completely transformed how we manage operations and staff scheduling. What used to take hours now takes minutes.',
    author: 'Hamza Hadni',
    role: 'Owner, Barometre, Marrakech',
    image: '/images/hamza.png',
  },
  {
    quote:
      'Our staff turnover dropped by 40% since implementing Mizan. The team loves the WhatsApp integration.',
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

function SetupViewer() {
  const [active, setActive] = useState(0);
  const step = setup[active];
  return (
    <div className="mz-setup">
      <ol className="mz-setup__steps">
        {setup.map((s, i) => (
          <li key={s.n}>
            <button
              type="button"
              className={`mz-setup__step ${i === active ? 'is-active' : ''}`}
              aria-pressed={i === active}
              onClick={() => setActive(i)}
            >
              <span className="mz-setup__n">{s.n}</span>
              <span>
                <strong>{s.title}</strong>
                <span>{s.text}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>
      <figure className="mz-setup__shot">
        <div className="mz-setup__bar" aria-hidden>
          <span />
          <span />
          <span />
          <em>app.heymizan.ai</em>
        </div>
        <img key={step.image} src={step.image} alt={step.alt} width={1400} height={890} />
      </figure>
      {/* Preload the other steps so switching is instant. */}
      <div hidden>
        {setup.map((s) => (
          <img key={s.image} src={s.image} alt="" loading="lazy" />
        ))}
      </div>
    </div>
  );
}

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="mz-faq">
      {HOME_FAQS.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.question} className={`mz-faq__item ${isOpen ? 'is-open' : ''}`}>
            <button
              type="button"
              className="mz-faq__q"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : i)}
            >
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
  return (
    <div className="mz-home">
      <Navigation />
      <script
        type="application/ld+json"
        // FAQ answers on the page, as structured data for search engines.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(HOME_FAQS)) }}
      />
      <main id="main-content">
        {/* Hero */}
        <section className="mz-hero" aria-label="Mizan AI">
          <div className="mz-hero__glow" aria-hidden />
          <div className="container-custom mz-hero__grid">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="mz-hero__copy"
            >
              <p className="mz-eyebrow mz-eyebrow--dark">
                <span className="mz-dot" aria-hidden /> Meet Miya, your AI operations manager
              </p>
              <h1 className="mz-hero__title">
                Every shift, done right.
                <span> Run it all on WhatsApp.</span>
              </h1>
              <p className="mz-hero__lede">
                Mizan AI is the operations system for restaurants, cafés and hotels. Miya assigns
                the work, follows up with your team on WhatsApp, collects photo proof and only
                brings you what needs you.
              </p>
              <div className="mz-hero__ctas">
                <a href={APP_SIGNUP_URL} className="mz-btn mz-btn--primary">
                  Start free for 14 days <ArrowRight size={18} aria-hidden />
                </a>
                <a
                  href={CALENDLY_DEMO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mz-btn mz-btn--ghost"
                >
                  Book a demo
                </a>
              </div>
              <ul className="mz-hero__facts">
                <li>
                  <Check size={16} aria-hidden /> Set up in under 3 minutes
                </li>
                <li>
                  <Check size={16} aria-hidden /> No app for staff to install
                </li>
                <li>
                  <Check size={16} aria-hidden /> English · Français · العربية
                </li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="mz-hero__visual"
            >
              <MiyaPhone />
              <div className="mz-debrief" aria-label="Example end-of-day debrief for the manager">
                <p className="mz-debrief__title">Today at Café Atlas</p>
                <div className="mz-debrief__row">
                  <strong>94%</strong>
                  <span>of tasks up to date</span>
                </div>
                <div className="mz-debrief__row">
                  <strong>11/12</strong>
                  <span>on time for their shift</span>
                </div>
                <div className="mz-debrief__row">
                  <strong>1</strong>
                  <span>incident, solved</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Customers */}
        <section className="mz-customers" aria-label="Customers">
          <div className="container-custom mz-customers__inner">
            <p>Running service every day at</p>
            <ul>
              {customers.map((c) => (
                <li key={c.name}>
                  <strong>{c.name}</strong>
                  <span>{c.city}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Before / after */}
        <section className="mz-section">
          <div className="container-custom">
            <motion.div {...fadeUp} className="mz-section__head">
              <p className="mz-eyebrow">Why teams switch</p>
              <h2>Your team already runs on WhatsApp. Now the work does too.</h2>
              <p>
                Group chats, paper checklists and spreadsheets can't tell you what actually got
                done. Mizan AI turns the same chats into tasks, proof and follow-up.
              </p>
            </motion.div>
            <div className="mz-pains">
              {pains.map((p, i) => {
                const Icon = p.icon;
                return (
                  <motion.article
                    key={p.before}
                    {...fadeUp}
                    transition={{ duration: 0.5, delay: i * 0.08 }}
                    className="mz-pain"
                  >
                    <span className="mz-pain__icon">
                      <Icon size={22} aria-hidden />
                    </span>
                    <p className="mz-pain__before">{p.before}</p>
                    <p className="mz-pain__after">{p.after}</p>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        {/* The loop */}
        <section className="mz-section mz-section--ink">
          <div className="container-custom">
            <motion.div {...fadeUp} className="mz-section__head mz-section__head--light">
              <p className="mz-eyebrow mz-eyebrow--dark">How Miya follows through</p>
              <h2>Not reminders. Accountability.</h2>
              <p>
                Most tools stop once a task is assigned. Miya keeps going until the work is done,
                proven, or in front of the right manager.
              </p>
            </motion.div>
            <ol className="mz-loop">
              {loop.map((step, i) => {
                const Icon = step.icon;
                return (
                  <motion.li
                    key={step.title}
                    {...fadeUp}
                    transition={{ duration: 0.45, delay: i * 0.07 }}
                    className="mz-loop__step"
                  >
                    <span className="mz-loop__icon">
                      <Icon size={20} aria-hidden />
                    </span>
                    <span className="mz-loop__n">0{i + 1}</span>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </motion.li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* Setup in 3 minutes */}
        <section className="mz-section mz-section--sand" id="setup">
          <div className="container-custom">
            <motion.div {...fadeUp} className="mz-section__head">
              <p className="mz-eyebrow">Fully onboarded in under 3 minutes</p>
              <h2>Sign up before your coffee cools.</h2>
              <p>No consultants, no training day. These are the real setup screens.</p>
            </motion.div>
            <SetupViewer />
            <div className="mz-center">
              <a href={APP_SIGNUP_URL} className="mz-btn mz-btn--primary">
                Start your free trial <ArrowRight size={18} aria-hidden />
              </a>
            </div>
          </div>
        </section>

        {/* Modules */}
        <section className="mz-section">
          <div className="container-custom">
            <motion.div {...fadeUp} className="mz-section__head">
              <p className="mz-eyebrow">One system</p>
              <h2>Everything a hospitality team runs, in one place.</h2>
              <p>Start with the platform and add modules as you grow. Switch them on or off any time.</p>
            </motion.div>
            <div className="mz-modules">
              {modules.map((m, i) => (
                <motion.div
                  key={m.group}
                  {...fadeUp}
                  transition={{ duration: 0.45, delay: i * 0.06 }}
                  className={`mz-module ${i === 0 ? 'mz-module--core' : ''}`}
                >
                  <h3>{m.group}</h3>
                  <ul>
                    {m.items.map((item) => (
                      <li key={item}>
                        <Check size={15} aria-hidden /> {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
            <div className="mz-center mz-center--row">
              <a href="/features" className="mz-link">
                See every feature <ArrowRight size={16} aria-hidden />
              </a>
              <a href="/pricing" className="mz-link">
                See pricing <ArrowRight size={16} aria-hidden />
              </a>
            </div>
          </div>
        </section>

        {/* Strengths */}
        <section className="mz-section mz-section--mint">
          <div className="container-custom">
            <motion.div {...fadeUp} className="mz-section__head">
              <p className="mz-eyebrow">Built for how hospitality works</p>
              <h2>Made for the floor, not the back office.</h2>
            </motion.div>
            <div className="mz-strengths">
              {strengths.map((s, i) => {
                const Icon = s.icon;
                return (
                  <motion.div
                    key={s.title}
                    {...fadeUp}
                    transition={{ duration: 0.45, delay: (i % 3) * 0.07 }}
                    className="mz-strength"
                  >
                    <Icon size={22} aria-hidden />
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="mz-section">
          <div className="container-custom">
            <motion.div {...fadeUp} className="mz-section__head">
              <p className="mz-eyebrow">Customers</p>
              <h2>Operators who stopped chasing their team.</h2>
            </motion.div>
            <div className="mz-quotes">
              {testimonials.map((t, i) => (
                <motion.figure
                  key={t.author}
                  {...fadeUp}
                  transition={{ duration: 0.45, delay: i * 0.08 }}
                  className="mz-quote"
                >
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
            <motion.div {...fadeUp} className="mz-section__head mz-section__head--left">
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
        <section className="mz-cta">
          <div className="container-custom mz-cta__inner">
            <h2>Give Miya tomorrow's shift.</h2>
            <p>
              14 days free, unlimited staff, set up in under 3 minutes. If it doesn't save you time
              in the first week, you'll know.
            </p>
            <div className="mz-hero__ctas mz-hero__ctas--center">
              <a href={APP_SIGNUP_URL} className="mz-btn mz-btn--primary">
                Start free <ArrowRight size={18} aria-hidden />
              </a>
              <a
                href={CALENDLY_DEMO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mz-btn mz-btn--ghost"
              >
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
