import { useT } from '../i18n';

/** Shown while a page's code loads: the shape of a page hero and content cards, shimmering. */
export function PageSkeleton({ dark = true }: { dark?: boolean }) {
  return (
    <div className={`sk-page ${dark ? 'sk-page--dark' : ''}`} role="status" aria-label={useT().loading}>
      <div className="sk-nav container-custom">
        <span className="sk sk-logo" />
        <span className="sk sk-links" />
        <span className="sk sk-cta" />
      </div>
      <div className="sk-hero container-custom">
        <span className="sk sk-pill" />
        <span className="sk sk-title" />
        <span className="sk sk-title sk-title--short" />
        <span className="sk sk-line" />
        <span className="sk sk-line sk-line--short" />
      </div>
      <div className="sk-cards container-custom">
        {[0, 1, 2].map((i) => (
          <div key={i} className="sk-card">
            <span className="sk sk-card__icon" />
            <span className="sk sk-card__line" />
            <span className="sk sk-card__line sk-card__line--short" />
          </div>
        ))}
      </div>
    </div>
  );
}
