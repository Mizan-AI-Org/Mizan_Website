import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ArrowLeft, Quote, MapPin } from 'lucide-react';
import { Navigation } from '../components/Navigation';
import { Footer } from '../components/Footer';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { PageHero } from '../components/PageHero';
import { LogoMarquee } from '../components/LogoMarquee';
import { APP_SIGNUP_URL, CALENDLY_DEMO_URL } from '../lib/links';
import { getRouteFromLocation, navigate } from '../lib/routing';

type CaseStudy = {
  id: string;
  business: string;
  location: string;
  industry: string;
  title: string;
  summary: string;
  author: string;
  role: string;
  image: string;
  paragraphs: string[];
  outcomes: { value: string; label: string }[];
  quote: string;
};

const caseStudies: CaseStudy[] = [
  {
    id: 'barometre',
    business: 'Barometre',
    location: 'Marrakesh, Morocco',
    industry: 'Hospitality',
    title: 'How Barometre runs operations with Mizan AI',
    summary:
      'A Marrakesh restaurant replaced spreadsheet chaos and scattered chats with one WhatsApp-connected execution hub.',
    author: 'Hamza Hadni',
    role: 'Owner',
    image: '/images/hamza.png',
    paragraphs: [
      'Before Mizan, building the week meant hours of back-and-forth. Shift changes lived in personal WhatsApp threads. Managers spent more time chasing confirmations than running service.',
      'With Mizan, Barometre moved scheduling, reminders, and team communication into one execution hub. Staff get shifts and updates where they already work, on WhatsApp, while ownership stays visible in one place.',
      'The result: less admin, fewer no-shows, and a team that stays aligned from open to close, without another app to learn.',
    ],
    outcomes: [
      { value: 'Hours → minutes', label: 'Scheduling time' },
      { value: 'WhatsApp-first', label: 'Staff adoption' },
      { value: 'One hub', label: 'Ops + communication' },
    ],
    quote:
      'Mizan completely transformed how we manage operations and staff scheduling. What used to take hours now takes minutes.',
  },
  {
    id: 'coastal-kitchen',
    business: 'Coastal Kitchen',
    location: 'Casablanca, Morocco',
    industry: 'Hospitality',
    title: 'How Coastal Kitchen cut turnover with WhatsApp-first ops',
    summary:
      'A growing hospitality team used Mizan to keep schedules clear, reduce no-shows, and improve retention.',
    author: 'Mohammed Al-Habib',
    role: 'General Manager',
    image: '/images/mohammed.png',
    paragraphs: [
      'Coastal Kitchen was losing time every week to last-minute shift changes and unclear ownership. Staff preferred WhatsApp, but critical updates disappeared into private chats.',
      'Mizan brought scheduling and staff communication into one system. Managers publish shifts once, reminders go out automatically, and the team stays aligned without chasing people down.',
      'Within months, the operation felt calmer: fewer no-shows, clearer handoffs, and a team that actually liked how work updates arrived.',
    ],
    outcomes: [
      { value: '40% lower', label: 'Staff turnover' },
      { value: 'Faster', label: 'Shift confirmations' },
      { value: 'Clearer', label: 'Day-of coordination' },
    ],
    quote:
      'Our staff turnover dropped by 40% since implementing Mizan. The team loves the WhatsApp integration.',
  },
  {
    id: 'ima-restaurant',
    business: 'Ima Restaurant',
    location: 'Benguerir, Morocco',
    industry: 'Hospitality',
    title: 'How Ima Restaurant found ROI in the first month',
    summary:
      'Performance visibility helped leadership spot issues early and turn operations data into action.',
    author: 'Imran Haidar',
    role: 'General Manager',
    image: '/images/imran.png',
    paragraphs: [
      'Ima Restaurant had the talent, but not the visibility. Managers knew something felt off in labor and performance, yet the signals were scattered across tools and conversations.',
      'With Mizan, schedules, attendance, and team performance landed in one place. Leaders could see patterns quickly and act before small issues became expensive ones.',
      'The payoff showed up fast: cleaner scheduling, better follow-through, and decisions based on what was actually happening on the floor.',
    ],
    outcomes: [
      { value: 'Month 1', label: 'ROI realized' },
      { value: 'Clearer', label: 'Performance signals' },
      { value: 'Faster', label: 'Manager decisions' },
    ],
    quote:
      "The performance insights helped us identify and fix issues we didn't even know existed. ROI in the first month.",
  },
];

function getStudyIdFromLocation() {
  const { page, subpath } = getRouteFromLocation();
  if (page === 'case-studies' && subpath) {
    const match = caseStudies.find((study) => study.id === subpath);
    return match?.id ?? caseStudies[0].id;
  }
  return caseStudies[0].id;
}

export default function CaseStudiesIndex() {
  const [activeId, setActiveId] = useState(caseStudies[0].id);

  useEffect(() => {
    const sync = () => setActiveId(getStudyIdFromLocation());
    sync();
    window.addEventListener('popstate', sync);
    return () => window.removeEventListener('popstate', sync);
  }, []);

  const activeStudy = useMemo(
    () => caseStudies.find((study) => study.id === activeId) ?? caseStudies[0],
    [activeId]
  );

  const activeIndex = caseStudies.findIndex((study) => study.id === activeStudy.id);
  const prevStudy = caseStudies[(activeIndex - 1 + caseStudies.length) % caseStudies.length];
  const nextStudy = caseStudies[(activeIndex + 1) % caseStudies.length];

  const selectStudy = (id: string) => {
    setActiveId(id);
    navigate(`/case-studies/${id}`);
  };

  return (
    <div className="mz-home">
      <Navigation />
      <main id="main-content">
        <PageHero
          eyebrow="Customers"
          title={
            <>
              Operators who stopped <span className="hx-accent">chasing their team.</span>
            </>
          }
          lede="Restaurants and hospitality teams across Morocco run their shifts, checklists and follow-up on WhatsApp with Mizan."
        />

        <LogoMarquee />

        <section className="mz-section cs">
          <div className="container-custom">
            <div className="cs-tabs" role="tablist" aria-label="Customer stories">
              {caseStudies.map((study) => {
                const isActive = study.id === activeStudy.id;
                return (
                  <button
                    key={study.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => selectStudy(study.id)}
                    className={`cs-tab ${isActive ? 'is-active' : ''}`}
                  >
                    <ImageWithFallback src={study.image} alt="" className="cs-tab__img" />
                    <span>
                      <strong>{study.business}</strong>
                      <em>{study.location.split(',')[0]}</em>
                    </span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.article
                key={activeStudy.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28 }}
                className="cs-story"
                id="case-study-detail"
              >
                <div className="cs-story__main">
                  <p className="cs-story__meta">
                    <MapPin size={14} aria-hidden /> {activeStudy.location} · {activeStudy.industry}
                  </p>
                  <h2>{activeStudy.title}</h2>
                  <p className="cs-story__summary">{activeStudy.summary}</p>
                  <div className="cs-story__body">
                    {activeStudy.paragraphs.map((paragraph, i) => (
                      <div key={paragraph.slice(0, 32)} className="cs-step">
                        <span>{['Before', 'With Mizan', 'Result'][i] ?? ''}</span>
                        <p>{paragraph}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <aside className="cs-story__side">
                  <figure className="cs-quote">
                    <Quote size={28} aria-hidden />
                    <blockquote>{activeStudy.quote}</blockquote>
                    <figcaption>
                      <ImageWithFallback src={activeStudy.image} alt={activeStudy.author} className="cs-quote__img" />
                      <span>
                        <strong>{activeStudy.author}</strong>
                        <em>
                          {activeStudy.role}, {activeStudy.business}
                        </em>
                      </span>
                    </figcaption>
                  </figure>
                  <div className="cs-outcomes">
                    {activeStudy.outcomes.map((item) => (
                      <div key={item.label}>
                        <strong>{item.value}</strong>
                        <span>{item.label}</span>
                      </div>
                    ))}
                  </div>
                  <div className="cs-pager">
                    <button type="button" onClick={() => selectStudy(prevStudy.id)}>
                      <ArrowLeft size={15} aria-hidden /> {prevStudy.business}
                    </button>
                    <button type="button" onClick={() => selectStudy(nextStudy.id)}>
                      {nextStudy.business} <ArrowRight size={15} aria-hidden />
                    </button>
                  </div>
                </aside>
              </motion.article>
            </AnimatePresence>
          </div>
        </section>

        <section className="mz-cta hx-cta">
          <div className="hx-hero__aurora" aria-hidden />
          <div className="container-custom mz-cta__inner">
            <h2>Be the next story.</h2>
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
