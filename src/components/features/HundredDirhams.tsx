import { useState } from 'react';
import { useT } from '../../i18n';

const PERIODS = [
  { id: 'last', parts: [34, 27, 21] },
  { id: 'this', parts: [29, 24, 20] },
] as const;
const NAMES = ['food', 'labour', 'bills', 'left'] as const;

/** The P&L as 100 coins: where every 100 MAD of sales goes. */
export function HundredDirhams() {
  const t = useT().coins;
  const [i, setI] = useState(1);
  const parts: number[] = [...PERIODS[i].parts];
  parts.push(100 - parts.reduce((a, b) => a + b, 0));
  const coins = parts.flatMap((n, k) => Array.from({ length: n }, () => NAMES[k]));

  return (
    <div className="coins">
      <div className="coins__grid" aria-hidden>
        {coins.map((c, k) => (
          <i key={k} data-c={c} style={{ transitionDelay: `${(k % 10) * 18}ms` }} />
        ))}
      </div>
      <div className="coins__key">
        <div className="fx-switch" role="group" aria-label={t.group}>
          {PERIODS.map((p, k) => (
            <button key={p.id} type="button" aria-pressed={k === i} onClick={() => setI(k)}>
              {t[p.id]}
            </button>
          ))}
        </div>
        <dl aria-live="polite">
          {NAMES.map((x, k) => (
            <div key={x} data-c={x}>
              <dt>
                {t.names[x].name}
                {t.names[x].from && <small>{t.names[x].from}</small>}
              </dt>
              <dd>{parts[k]}</dd>
            </div>
          ))}
        </dl>
        <p className="coins__note">{t.note}</p>
      </div>
    </div>
  );
}
