import { useState } from 'react';

const PERIODS = [
  { id: 'last', label: 'Last month', parts: [34, 27, 21] },
  { id: 'this', label: 'This month', parts: [29, 24, 20] },
];
const NAMES = [
  { id: 'food', name: 'Food and drinks', from: 'from supplier invoices' },
  { id: 'labour', name: 'Your team', from: 'from clocked hours' },
  { id: 'bills', name: 'Rent and bills', from: 'from your other invoices' },
  { id: 'left', name: 'Left for you', from: '' },
];

/** The P&L as 100 coins: where every 100 MAD of sales goes. */
export function HundredDirhams() {
  const [i, setI] = useState(1);
  const parts = [...PERIODS[i].parts];
  parts.push(100 - parts.reduce((a, b) => a + b, 0));
  const coins = parts.flatMap((n, k) => Array.from({ length: n }, () => NAMES[k].id));

  return (
    <div className="coins">
      <div className="coins__grid" aria-hidden>
        {coins.map((c, k) => (
          <i key={k} data-c={c} style={{ transitionDelay: `${(k % 10) * 18}ms` }} />
        ))}
      </div>
      <div className="coins__key">
        <div className="fx-switch" role="group" aria-label="Period">
          {PERIODS.map((p, k) => (
            <button key={p.id} type="button" aria-pressed={k === i} onClick={() => setI(k)}>
              {p.label}
            </button>
          ))}
        </div>
        <dl aria-live="polite">
          {NAMES.map((x, k) => (
            <div key={x.id} data-c={x.id}>
              <dt>
                {x.name}
                {x.from && <small>{x.from}</small>}
              </dt>
              <dd>{parts[k]}</dd>
            </div>
          ))}
        </dl>
        <p className="coins__note">Example figures, in MAD per 100 MAD of sales.</p>
      </div>
    </div>
  );
}
