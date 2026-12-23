import { useEffect, useRef, useState } from 'react';
import { Navigation } from '../components/Navigation';
import { Footer } from '../components/Footer';
import { AskMiya } from '../components/features/AskMiya';
import { TaskLoop } from '../components/features/TaskLoop';
import { GeoDemo } from '../components/features/GeoDemo';
import { VoiceTicket } from '../components/features/VoiceTicket';
import { StockDemo } from '../components/features/StockDemo';
import { HundredDirhams } from '../components/features/HundredDirhams';
import { ApprovalsDemo } from '../components/features/ApprovalsDemo';
import { APP_SIGNUP_URL, CALENDLY_DEMO_URL } from '../lib/links';

const MODULES = [
  { id: 'tasks', label: 'Tasks' },
  { id: 'shifts', label: 'Clock-in and shifts' },
  { id: 'incidents', label: 'Incidents' },
  { id: 'stock', label: 'Stock' },
  { id: 'finance', label: 'Finance' },
  { id: 'team', label: 'Team' },
  { id: 'all', label: 'Full list' },
];

const ALL: { group: string; items: string[] }[] = [
  {
    group: 'Daily work',
    items: [
      'Tasks for a person, a role, a department or everyone on shift',
      'Recurring tasks',
      'Checklists sent step by step',
      'Photo proof',
      'Reservations and customer orders',
      'Announcements to a role or a branch',
    ],
  },
  {
    group: 'People',
    items: [
      'Clock-in with location and selfie',
      'Weekly schedules sent on WhatsApp',
      'Shift swaps',
      'Time off and absences',
      'Overtime at Moroccan rates',
      'Timesheet export for payroll',
      'Staff files and documents',
    ],
  },
  {
    group: 'Stock and buying',
    items: [
      'Stock counts on WhatsApp',
      'Waste tracking',
      'Orders grouped by supplier',
      'Deliveries checked in',
      'Buying list from expected sales',
      'Transfers between branches',
    ],
  },
  {
    group: 'Money',
    items: [
      'Daily sales',
      'Profit and loss',
      'Supplier invoices read from a photo',
      'Bills to pay, with reminders',
      'Sales from your POS through our API',
      'CSV export',
    ],
  },
  {
    group: 'Control',
    items: [
      'Approval chains, up to three people',
      'Signatures on WhatsApp, with a sealed PDF',
      'Scorecards for each person',
      'Several locations, compared side by side',
      'Morning brief for managers',
      'English, French, Arabic and Darija',
    ],
  },
];

/** Marks the module the reader is in. */
function useActiveModule() {
  const [active, setActive] = useState('');
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-35% 0px -60% 0px' },
    );
    MODULES.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return active;
}

function KitchenClip() {
  const ref = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const v = ref.current;
    if (!v || typeof IntersectionObserver === 'undefined') return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setNear(true);
          if (!still) v.play().catch(() => {});
        } else v.pause();
      },
      { rootMargin: '100px' },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <figure className="fx-clip">
      <video ref={ref} muted loop playsInline preload="none" poster={near ? '/videos/scene-kitchen.jpg' : undefined} aria-hidden>
        <source src="/videos/scene-kitchen.webm" type="video/webm" />
        <source src="/videos/scene-kitchen.mp4" type="video/mp4" />
      </video>
      <figcaption>Illustrative scene</figcaption>
    </figure>
  );
}

export default function Features() {
  const active = useActiveModule();
  const barRef = useRef<HTMLDivElement>(null);

  // Keep the current module visible in the bar on small screens.
  useEffect(() => {
    const bar = barRef.current;
    const link = bar?.querySelector<HTMLElement>('[aria-current]');
    if (bar && link) bar.scrollTo({ left: link.offsetLeft - 24, behavior: 'smooth' });
  }, [active]);

  return (
    <div className="mz-home fx">
      <Navigation />
      <main id="main-content">
        <section className="fx-hero">
          <div className="container-custom">
            <h1>Send Miya a message. See the work get done.</h1>
            <p className="fx-hero__lede">
              Tasks, shifts, stock, money and people, all run from WhatsApp. Pick a message and try it.
            </p>
            <AskMiya />
          </div>
        </section>

        <nav className="fx-bar" aria-label="Features on this page">
          <div className="container-custom" ref={barRef}>
            {MODULES.map(({ id, label }) => (
              <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined}>
                {label}
              </a>
            ))}
          </div>
        </nav>

        <section id="tasks" className="fx-sec fx-tasks">
          <div className="container-custom fx-tasks__grid">
            <KitchenClip />
            <div>
              <h2>Every task ends with an answer</h2>
              <p className="fx-lead">
                Amina has to check the fridge at 08:30. Choose what happens next, and see what Miya does about it.
              </p>
              <TaskLoop />
            </div>
          </div>
        </section>

        <section id="shifts" className="fx-geo">
          <GeoDemo />
          <div className="container-custom fx-geo__copy">
            <h2>Nobody clocks in from the bus</h2>
            <p className="fx-lead">
              Staff send their live location and a selfie on WhatsApp. It only works inside the circle you set around
              your venue. Move Youssef and see.
            </p>
          </div>
        </section>
        <div className="fx-facts">
          <div className="container-custom">
            <p>
              <strong>Schedules</strong> go out on WhatsApp, and each person sees their own week.
            </p>
            <p>
              <strong>Late arrivals</strong> reach the manager during the shift, not at the end of the month.
            </p>
            <p>
              <strong>Overtime</strong> is worked out at Moroccan rates from the hours actually clocked.
            </p>
          </div>
        </div>

        <section id="incidents" className="fx-sec fx-voice">
          <div className="container-custom">
            <h2>Say it how you’d say it</h2>
            <p className="fx-lead">
              Something breaks and Karim holds the mic button. Whatever language he speaks, the same ticket reaches the
              right person.
            </p>
            <VoiceTicket />
          </div>
        </section>

        <section id="stock" className="fx-sec fx-stock">
          <div className="container-custom">
            <div className="fx-split">
              <h2>Count the shelf. The order writes itself.</h2>
              <p className="fx-lead">
                Your team sends the count on WhatsApp. Miya compares it with the level you want to keep and drafts the
                order. Nothing is bought until you approve it.
              </p>
            </div>
            <StockDemo />
          </div>
        </section>

        <section id="finance" className="fx-sec fx-finance">
          <div className="container-custom fx-finance__grid">
            <div className="fx-finance__head">
              <h2>Where do 100 dirhams go?</h2>
              <p className="fx-lead">
                Mizan puts your sales, invoices and clocked hours together, so you know what each 100 MAD leaves you
                before the month is over.
              </p>
            </div>
            <HundredDirhams />
          </div>
        </section>

        <section id="team" className="fx-sec fx-team">
          <div className="container-custom fx-team__grid">
            <div>
              <h2>Answer your team in one tap</h2>
              <p className="fx-lead">
                Swaps, days off, advances and purchases reach you on WhatsApp with what you need to decide. Go ahead,
                clear the list.
              </p>
            </div>
            <ApprovalsDemo />
          </div>
        </section>

        <section id="all" className="fx-sec fx-all">
          <div className="container-custom">
            <h2>Everything in Mizan</h2>
            <div className="fx-all__grid">
              {ALL.map((g) => (
                <div key={g.group}>
                  <h3>{g.group}</h3>
                  <ul>
                    {g.items.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="fx-all__price">
              From 490 MAD a month with unlimited staff. Add only the modules you use. <a href="/pricing">See pricing</a>
            </p>
          </div>
        </section>

        <section className="mz-cta hx-cta">
          <div className="hx-hero__aurora" aria-hidden />
          <div className="container-custom mz-cta__inner">
            <h2>Try it on your next shift</h2>
            <p>Free for 14 days, no card needed. Your team already has the app.</p>
            <div className="mz-hero__ctas mz-hero__ctas--center">
              <a href={APP_SIGNUP_URL} className="mz-btn mz-btn--primary mz-btn--lg">
                Start free
              </a>
              <a
                href={CALENDLY_DEMO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mz-btn mz-btn--ghost mz-btn--lg"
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
