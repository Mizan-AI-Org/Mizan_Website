import type { ReactNode } from 'react';
import { dir } from '../../i18n';
import { Lock } from 'lucide-react';

type Props = {
  children: ReactNode;
  url?: string;
  className?: string;
  label?: string;
};

/** A photoreal aluminium laptop with a browser window, drawn in CSS. */
export function Laptop({ children, url = 'app.heymizan.ai', className = '', label }: Props) {
  return (
    <div dir="ltr" className={`lap ${className}`} role={label ? 'img' : undefined} aria-label={label}>
      <div className="lap__lid">
        <div className="lap__bezel">
          <span className="lap__cam" aria-hidden />
          <div className="lap__screen">
            <div className="lap__chrome" aria-hidden>
              <span className="lap__dots">
                <i />
                <i />
                <i />
              </span>
              <span className="lap__url">
                <Lock size={9} /> {url}
              </span>
              <span className="lap__spacer" />
            </div>
            <div className="lap__content" dir={dir}>{children}</div>
            <div className="lap__glare" aria-hidden />
          </div>
        </div>
      </div>
      <div className="lap__base" aria-hidden>
        <span className="lap__groove" />
      </div>
      <div className="lap__shadow" aria-hidden />
    </div>
  );
}
