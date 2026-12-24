import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ArrowLeft, Quote, MapPin } from 'lucide-react';
import { Navigation } from '../components/Navigation';
import { Footer } from '../components/Footer';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { PageHero } from '../components/PageHero';
import { LogoMarquee } from '../components/LogoMarquee';
import { APP_SIGNUP_URL, CALENDLY_DEMO_URL } from '../lib/links';
import { getRouteFromLocation, navigate } from '../lib/routing';
import { CASE_STUDY_NAMES, type CaseStudyId } from '../lib/seo';
import { STORIES } from '../lib/stories';
import { locale, lp, useT } from '../i18n';

function getStudyIdFromLocation() {
  const { page, subpath } = getRouteFromLocation();
  if (page === 'case-studies' && subpath) {
    const match = STORIES.find((study) => study.id === subpath);
    return match?.id ?? STORIES[0].id;
  }
  return STORIES[0].id;
}

export default function CaseStudiesIndex() {
  const { customers: t, common } = useT();
  const [activeId, setActiveId] = useState<CaseStudyId>(getStudyIdFromLocation);

  useEffect(() => {
    const sync = () => setActiveId(getStudyIdFromLocation());
    window.addEventListener('popstate', sync);
    return () => window.removeEventListener('popstate', sync);
  }, []);

  const activeStudy = STORIES.find((study) => study.id === activeId) ?? STORIES[0];
  const story = t.stories[activeStudy.id];

  const activeIndex = STORIES.findIndex((study) => study.id === activeStudy.id);
  const prevStudy = STORIES[(activeIndex - 1 + STORIES.length) % STORIES.length];
  const nextStudy = STORIES[(activeIndex + 1) % STORIES.length];

  const selectStudy = (id: CaseStudyId) => {
    setActiveId(id);
    navigate(lp(`/case-studies/${id}`));
  };

  return (
    <div className="mz-home">
      <Navigation />
      <main id="main-content">
        <PageHero
          eyebrow={t.eyebrow}
          title={
            <>
              {t.title} <span className="hx-accent">{t.titleAccent}</span>
            </>
          }
          lede={t.lede}
        />

        <LogoMarquee />

        <section className="mz-section cs">
          <div className="container-custom">
            <div className="cs-tabs" role="tablist" aria-label={t.tabs}>
              {STORIES.map((study) => {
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
                      <strong>{CASE_STUDY_NAMES[study.id]}</strong>
                      <em>{t.stories[study.id].city}</em>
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
                    <MapPin size={14} aria-hidden /> {story.location} · {t.industry}
                  </p>
                  <h2>{story.title}</h2>
                  <p className="cs-story__summary">{story.summary}</p>
                  <div className="cs-story__body">
                    {story.paragraphs.map((paragraph, i) => (
                      <div key={paragraph.slice(0, 32)} className="cs-step">
                        <span>{t.parts[i]}</span>
                        <p>{paragraph}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <aside className="cs-story__side">
                  <figure className="cs-quote">
                    <Quote size={28} aria-hidden />
                    <blockquote>{story.quote}</blockquote>
                    <figcaption>
                      <ImageWithFallback src={activeStudy.image} alt={activeStudy.author} className="cs-quote__img" />
                      <span>
                        <strong>{activeStudy.author}</strong>
                        <em>
                          {story.role}{locale === 'ar' ? '، ' : ', '}{CASE_STUDY_NAMES[activeStudy.id]}
                        </em>
                      </span>
                    </figcaption>
                  </figure>
                  <div className="cs-outcomes">
                    {story.outcomes.map((item) => (
                      <div key={item.label}>
                        <strong>{item.value}</strong>
                        <span>{item.label}</span>
                      </div>
                    ))}
                  </div>
                  <div className="cs-pager">
                    <button type="button" onClick={() => selectStudy(prevStudy.id)}>
                      <ArrowLeft size={15} aria-hidden /> {CASE_STUDY_NAMES[prevStudy.id]}
                    </button>
                    <button type="button" onClick={() => selectStudy(nextStudy.id)}>
                      {CASE_STUDY_NAMES[nextStudy.id]} <ArrowRight size={15} aria-hidden />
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
