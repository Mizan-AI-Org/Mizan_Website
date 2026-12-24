import { useState } from 'react';
import { locale, useT } from '../../i18n';

/** Four real request types, answered in one tap each. */
export function ApprovalsDemo() {
  const t = useT().approvals;
  const [answers, setAnswers] = useState<Record<string, 'yes' | 'no'>>({});
  const left = t.list.length - Object.keys(answers).length;
  return (
    <div className="appr">
      <div className="appr__top">
        <h3 aria-live="polite">
          {left ? t.waiting(left) : t.done}
        </h3>
        {left < t.list.length && (
          <button type="button" onClick={() => setAnswers({})}>
            {t.again}
          </button>
        )}
      </div>
      <ul>
        {t.list.map((r) => {
          const a = answers[r.who];
          return (
            <li key={r.who} data-answer={a}>
              <div>
                <strong>
                  {r.who}{locale === 'fr' ? '\u00a0: ' : ': '}
                  {r.what}
                </strong>
                <span>{a ? t.after(a === 'yes', r.who) : r.why}</span>
              </div>
              {!a && (
                <div className="appr__btns">
                  <button type="button" onClick={() => setAnswers((x) => ({ ...x, [r.who]: 'yes' }))}>
                    {t.approve}
                  </button>
                  <button type="button" onClick={() => setAnswers((x) => ({ ...x, [r.who]: 'no' }))}>
                    {t.decline}
                  </button>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
