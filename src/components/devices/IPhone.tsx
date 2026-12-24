import type { ReactNode } from 'react';
import { dir } from '../../i18n';

type Props = {
  children: ReactNode;
  /** Status-bar colour scheme over the top of the screen. */
  statusBar?: 'light' | 'dark';
  className?: string;
  label?: string;
};

function StatusIcons() {
  return (
    <span className="iph__icons" aria-hidden>
      <svg width="18" height="11" viewBox="0 0 18 11">
        <rect x="0" y="7" width="3" height="4" rx="0.8" />
        <rect x="5" y="5" width="3" height="6" rx="0.8" />
        <rect x="10" y="2.5" width="3" height="8.5" rx="0.8" />
        <rect x="15" y="0" width="3" height="11" rx="0.8" />
      </svg>
      <svg width="16" height="11" viewBox="0 0 16 11">
        <path d="M8 2.2c2.3 0 4.4.9 6 2.4l1.2-1.3A10.3 10.3 0 0 0 8 .4C5.2.4 2.7 1.5.8 3.3L2 4.6a8.6 8.6 0 0 1 6-2.4Z" />
        <path d="M8 5.6c1.4 0 2.6.5 3.6 1.4l1.2-1.3A7 7 0 0 0 8 3.8 7 7 0 0 0 3.2 5.7L4.4 7c1-.9 2.2-1.4 3.6-1.4Z" />
        <path d="M8 9.2c.5 0 .9.2 1.2.5L8 11 6.8 9.7c.3-.3.7-.5 1.2-.5Z" />
      </svg>
      <span className="iph__battery">
        <span />
      </span>
    </span>
  );
}

/** A photoreal iPhone drawn in CSS: titanium band, buttons, Dynamic Island, glass. */
export function IPhone({ children, statusBar = 'light', className = '', label }: Props) {
  return (
    <div dir="ltr" className={`iph ${className}`} role={label ? 'img' : undefined} aria-label={label}>
      <span className="iph__btn iph__btn--action" aria-hidden />
      <span className="iph__btn iph__btn--volup" aria-hidden />
      <span className="iph__btn iph__btn--voldown" aria-hidden />
      <span className="iph__btn iph__btn--power" aria-hidden />
      <div className="iph__band">
        <div className="iph__bezel">
          <div className={`iph__screen iph__screen--${statusBar}`}>
            <div className="iph__status" aria-hidden>
              <span className="iph__time">9:41</span>
              <StatusIcons />
            </div>
            <div className="iph__island" aria-hidden>
              <span />
            </div>
            <div className="iph__content" dir={dir}>{children}</div>
            <div className="iph__home" aria-hidden />
            <div className="iph__glass" aria-hidden />
          </div>
        </div>
      </div>
    </div>
  );
}
