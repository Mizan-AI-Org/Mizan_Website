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
import { dir, lp, useT } from '../i18n';
import { APP_SIGNUP_URL, CALENDLY_DEMO_URL } from '../lib/links';

const MODULES = ['tasks', 'shifts', 'incidents', 'stock', 'finance', 'team', 'all'] as const;

/** Marks the module the reader is in. */
function useActiveModule() {
  const [active, setActive] = useState('');
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-35% 0px -60% 0px' },
    );
    MODULES.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return active;
}

/** Distance from the bar's starting edge to the link's, along the reading direction. */
function linkStart(link: HTMLElement, bar: HTMLElement) {
  const a = link.getBoundingClientRect();
  const b = bar.getBoundingClientRect();
  return dir === 'rtl' ? a.right - b.right : a.left - b.left;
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
      <figcaption>{useT().features.clip}</figcaption>
    </figure>
  );
}

export default function Features() {
  const { features: t, common } = useT();
  const active = useActiveModule();
  const barRef = useRef<HTMLDivElement>(null);

  // Keep the current module visible in the bar on small screens.
  useEffect(() => {
    const bar = barRef.current;
    const link = bar?.querySelector<HTMLElement>('[aria-current]');
    if (bar && link) bar.scrollTo({ left: bar.scrollLeft + linkStart(link, bar) - 24 * (dir === 'rtl' ? -1 : 1), behavior: 'smooth' });
  }, [active]);

  return (
    <div className="mz-home fx">
      <Navigation />
      <main id="main-content">
        <section className="fx-hero">
          <div className="container-custom">
            <h1>{t.title}</h1>
            <p className="fx-hero__lede">{t.lede}</p>
            <AskMiya />
          </div>
        </section>

        <nav className="fx-bar" aria-label={t.barLabel}>
          <div className="container-custom" ref={barRef}>
            {MODULES.map((id) => (
              <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined}>
                {t.bar[id]}
              </a>
            ))}
          </div>
        </nav>

        <section id="tasks" className="fx-sec fx-tasks">
          <div className="container-custom fx-tasks__grid">
            <KitchenClip />
            <div>
              <h2>{t.tasks.title}</h2>
              <p className="fx-lead">{t.tasks.text}</p>
              <TaskLoop />
            </div>
          </div>
        </section>

        <section id="shifts" className="fx-geo">
          <GeoDemo />
          <div className="container-custom fx-geo__copy">
            <h2>{t.shifts.title}</h2>
            <p className="fx-lead">{t.shifts.text}</p>
          </div>
        </section>
        <div className="fx-facts">
          <div className="container-custom">
            {t.shifts.facts.map((f) => (
              <p key={f.b}>
                <strong>{f.b}</strong> {f.t}
              </p>
            ))}
          </div>
        </div>

        <section id="incidents" className="fx-sec fx-voice">
          <div className="container-custom">
            <h2>{t.incidents.title}</h2>
            <p className="fx-lead">{t.incidents.text}</p>
            <VoiceTicket />
          </div>
        </section>

        <section id="stock" className="fx-sec fx-stock">
          <div className="container-custom">
            <div className="fx-split">
              <h2>{t.stock.title}</h2>
              <p className="fx-lead">{t.stock.text}</p>
            </div>
            <StockDemo />
          </div>
        </section>

        <section id="finance" className="fx-sec fx-finance">
          <div className="container-custom fx-finance__grid">
            <div className="fx-finance__head">
              <h2>{t.finance.title}</h2>
              <p className="fx-lead">{t.finance.text}</p>
            </div>
            <HundredDirhams />
          </div>
        </section>

        <section id="team" className="fx-sec fx-team">
          <div className="container-custom fx-team__grid">
            <div>
              <h2>{t.team.title}</h2>
              <p className="fx-lead">{t.team.text}</p>
            </div>
            <ApprovalsDemo />
          </div>
        </section>

        <section id="all" className="fx-sec fx-all">
          <div className="container-custom">
            <h2>{t.all.title}</h2>
            <div className="fx-all__grid">
              {t.all.groups.map((g) => (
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
            <p className="fx-all__price">{t.all.price} <a href={lp('/pricing')}>{common.seePricing}</a></p>
          </div>
        </section>

        <section className="mz-cta hx-cta">
          <div className="hx-hero__aurora" aria-hidden />
          <div className="container-custom mz-cta__inner">
            <h2>{t.cta.title}</h2>
            <p>{t.cta.text}</p>
            <div className="mz-hero__ctas mz-hero__ctas--center">
              <a href={APP_SIGNUP_URL} className="mz-btn mz-btn--primary mz-btn--lg">{common.startFree}</a>
              <a
                href={CALENDLY_DEMO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mz-btn mz-btn--ghost mz-btn--lg"
              >{common.bookDemo}</a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
