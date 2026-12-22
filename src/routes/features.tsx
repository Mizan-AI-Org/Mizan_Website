import type { ComponentType } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Check,
  ClipboardCheck,
  MapPin,
  Siren,
  Package,
  Wallet,
  Users,
  MessageCircle,
  Languages,
  Mic,
  Smartphone,
} from 'lucide-react';
import { Navigation } from '../components/Navigation';
import { Footer } from '../components/Footer';
import { PageHero } from '../components/PageHero';
import {
  ChecklistMock,
  ClockInMock,
  IncidentMock,
  StockMock,
  PnlMock,
  TeamMock,
} from '../components/mocks/ModuleMocks';
import { SetupBusiness, SetupModules, SetupTeam } from '../components/mocks/SetupMocks';
import { APP_SIGNUP_URL, CALENDLY_DEMO_URL } from '../lib/links';

type Module = {
  id: string;
  label: string;
  title: string;
  text: string;
  Icon: ComponentType<{ size?: number }>;
  Mock: ComponentType;
  points: { name: string; text: string }[];
};

const MODULES: Module[] = [
  {
    id: 'tasks',
    label: 'Tasks & checklists',
    title: 'Every task done, with proof.',
    text: 'Opening, closing, cleaning and safety routines run on WhatsApp. Staff tick them off with a live photo, and you see who did what, and when.',
    Icon: ClipboardCheck,
    Mock: ChecklistMock,
    points: [
      { name: 'Checklists that repeat', text: 'Set a routine once; Miya sends it every shift to the right people.' },
      { name: 'Photo proof in chat', text: 'Tasks close with a live photo, location or signature.' },
      { name: 'Reservations & orders', text: 'Bookings and customer orders in one list, with reminders for the team.' },
    ],
  },
  {
    id: 'shifts',
    label: 'Clock-in & shifts',
    title: 'Clock-in from WhatsApp. Shifts that run themselves.',
    text: 'Staff clock in with their live location and a selfie. No hardware, no app. Schedules, reminders and overtime alerts follow from there.',
    Icon: MapPin,
    Mock: ClockInMock,
    points: [
      { name: 'Geo clock-in', text: 'Live location plus selfie, checked against your venue.' },
      { name: 'AI scheduling', text: 'Schedules built around staff rules, availability and your labour budget.' },
      { name: 'Reminders & alerts', text: 'A reminder before each shift, and a warning before overtime or late starts.' },
    ],
  },
  {
    id: 'incidents',
    label: 'Incidents & maintenance',
    title: 'A voice note becomes a ticket.',
    text: 'Anyone can report a problem in a voice note, in Darija, French, Arabic or English. Miya logs it, assigns it and follows up until it is fixed.',
    Icon: Siren,
    Mock: IncidentMock,
    points: [
      { name: 'Voice-to-ticket', text: 'Miya transcribes, files and routes every report.' },
      { name: 'Escalation', text: 'Unresolved issues reach the right manager, with the reason.' },
      { name: 'Announcements', text: 'One message to everyone, a role or a branch, delivered on WhatsApp.' },
    ],
  },
  {
    id: 'stock',
    label: 'Stock & purchasing',
    title: 'Never run out mid-service.',
    text: 'Counts happen in chat. Miya spots what is running low and drafts the order with the right supplier, ready for you to approve.',
    Icon: Package,
    Mock: StockMock,
    points: [
      { name: 'Stock counts on WhatsApp', text: 'Staff count, Miya updates levels and value.' },
      { name: 'Reorders by supplier', text: 'Low stock becomes a drafted purchase request.' },
      { name: 'Approvals', text: 'Spending goes through your rules before anything is ordered.' },
    ],
  },
  {
    id: 'finance',
    label: 'Sales & finance',
    title: 'Know your numbers every day.',
    text: 'Daily sales, food cost and labour cost in one view, fed by your POS, your invoices and your team’s hours.',
    Icon: Wallet,
    Mock: PnlMock,
    points: [
      { name: 'Profit & loss', text: 'A real P&L with food, labour and prime cost.' },
      { name: 'Invoices & categories', text: 'Supplier invoices sorted by category automatically.' },
      { name: 'POS connectors', text: 'Square, Clover, Lightspeed and Toast, or push sales through the API.' },
    ],
  },
  {
    id: 'team',
    label: 'Team & HR',
    title: 'A team that sees its own progress.',
    text: 'Scorecards, swaps, time off and HR requests handled in chat, so managers approve in one tap and staff always know where they stand.',
    Icon: Users,
    Mock: TeamMock,
    points: [
      { name: 'Daily scorecards', text: 'Each person sees their done-on-time rate; managers see the whole team.' },
      { name: 'Swaps & cover', text: 'Staff request a swap on WhatsApp; you approve in one tap.' },
      { name: 'Time off & payslips', text: 'Leave requests, absences and documents, without the paperwork.' },
    ],
  },
];

const PILLARS = [
  { Icon: Smartphone, title: 'Nothing to install', text: 'Your team already has WhatsApp.' },
  { Icon: Languages, title: 'EN · FR · العربية', text: 'Miya answers in their language.' },
  { Icon: Mic, title: 'Voice notes welcome', text: 'Talk instead of typing.' },
  { Icon: MessageCircle, title: 'Managers too', text: 'Everything on the web is on WhatsApp.' },
];

export default function Features() {
  return (
    <div className="mz-home">
      <Navigation />
      <main id="main-content">
        <PageHero
          eyebrow="Every module, one system"
          title={
            <>
              Everything your business runs, <span className="hx-accent">run by Miya.</span>
            </>
          }
          lede="Tasks, shifts, clock-in, incidents, stock, finance and HR in one place. Your staff use WhatsApp; you use WhatsApp or the web."
        >
          <nav className="fx-chips" aria-label="Modules">
            {MODULES.map(({ id, label, Icon }) => (
              <a key={id} href={`#${id}`} className="fx-chip">
                <Icon size={15} /> {label}
              </a>
            ))}
          </nav>
        </PageHero>

        <section className="fx-pillars">
          <div className="container-custom fx-pillars__grid">
            {PILLARS.map(({ Icon, title, text }) => (
              <div key={title} className="fx-pillar">
                <Icon size={20} aria-hidden />
                <div>
                  <strong>{title}</strong>
                  <span>{text}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {MODULES.map((m, i) => (
          <section key={m.id} id={m.id} className={`fx-module ${i % 2 ? 'fx-module--alt' : ''}`}>
            <div className="container-custom fx-module__inner">
              <motion.div
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.6 }}
                className="fx-module__copy"
              >
                <p className="fx-module__label">
                  <m.Icon size={16} /> {m.label}
                </p>
                <h2>{m.title}</h2>
                <p className="fx-module__text">{m.text}</p>
                <ul className="fx-module__points">
                  {m.points.map((p) => (
                    <li key={p.name}>
                      <span className="fx-check">
                        <Check size={13} aria-hidden />
                      </span>
                      <div>
                        <strong>{p.name}</strong>
                        <span>{p.text}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 30, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="fx-module__visual"
                aria-hidden
              >
                <m.Mock />
              </motion.div>
            </div>
          </section>
        ))}

        <section className="mz-section mz-section--mint">
          <div className="container-custom">
            <div className="mz-section__head">
              <p className="mz-eyebrow">How it works</p>
              <h2>Live in under 3 minutes.</h2>
              <p>Create your account, choose your modules, invite your team on WhatsApp.</p>
            </div>
            <div className="hx-setup">
              {[
                { n: '1', t: 'Create your account', d: 'Pick your business type; Miya loads starter automations.', C: SetupBusiness },
                { n: '2', t: 'Choose your modules', d: 'Switch on only what you run.', C: SetupModules },
                { n: '3', t: 'Invite your team', d: 'Everyone gets a WhatsApp. No training.', C: SetupTeam },
              ].map(({ n, t, d, C }) => (
                <figure key={n} className="hx-setup__step">
                  <C />
                  <figcaption>
                    <span>{n}</span>
                    <div>
                      <strong>{t}</strong>
                      <p>{d}</p>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="mz-cta hx-cta">
          <div className="hx-hero__aurora" aria-hidden />
          <div className="container-custom mz-cta__inner">
            <h2>See it run your next shift.</h2>
            <p>14 days free. Unlimited staff. Pay only for the modules you switch on.</p>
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
