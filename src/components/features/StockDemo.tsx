import { useState } from 'react';
import { num, useT } from '../../i18n';
import { Check, Minus, Plus } from 'lucide-react';

const ITEMS = [
  { id: 'fries', par: 20, price: 38, start: 14 },
  { id: 'tomato', par: 12, price: 65, start: 12 },
  { id: 'oil', par: 6, price: 290, start: 6 },
  { id: 'milk', par: 15, price: 54, start: 11 },
] as const;

/** Change a count; the order rewrites itself. */
export function StockDemo() {
  const { stock: t, common } = useT();
  const [qty, setQty] = useState<Record<string, number>>(() =>
    Object.fromEntries(ITEMS.map((x) => [x.id, x.start])),
  );
  const [sent, setSent] = useState(false);
  const set = (id: string, v: number, par: number) => {
    setSent(false);
    setQty((q) => ({ ...q, [id]: Math.max(0, Math.min(par + 4, v)) }));
  };
  const lines = ITEMS.map((x) => ({ ...x, need: Math.max(0, x.par - qty[x.id]) })).filter((x) => x.need > 0);
  const total = lines.reduce((sum, l) => sum + l.need * l.price, 0);

  return (
    <div className="stock">
      <div className="stock__count">
        <h3>{t.count}</h3>
        <ul>
          {ITEMS.map((x) => {
            const q = qty[x.id];
            const low = q < x.par;
            return (
              <li key={x.id} data-low={low || undefined}>
                <span className="stock__name">{t.items[x.id]}</span>
                <span className="stock__step">
                  <button type="button" aria-label={t.less(t.items[x.id])} onClick={() => set(x.id, q - 1, x.par)}>
                    <Minus size={16} aria-hidden />
                  </button>
                  <output>{q}</output>
                  <button type="button" aria-label={t.more(t.items[x.id])} onClick={() => set(x.id, q + 1, x.par)}>
                    <Plus size={16} aria-hidden />
                  </button>
                </span>
                <span className="stock__bar" aria-hidden>
                  <i style={{ width: `${Math.min(100, (q / x.par) * 100)}%` }} />
                </span>
                <span className="stock__par">{t.keep(x.par)}</span>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="stock__order" aria-live="polite">
        <h3>{lines.length ? t.order : t.none}</h3>
        {lines.length ? (
          <>
            <ul>
              {lines.map((l) => (
                <li key={l.id}>
                  <b>{l.need}</b>
                  <span>{t.items[l.id]}</span>
                  <em>{num(l.need * l.price)}</em>
                </li>
              ))}
            </ul>
            <p className="stock__total">
              <span>{t.total}</span>
              <strong>{num(total)} {common.currency}</strong>
            </p>
            <button type="button" className="stock__ok" disabled={sent} onClick={() => setSent(true)}>
              {sent ? (
                <>
                  <Check size={17} aria-hidden /> {t.approved}
                </>
              ) : (
                t.approve
              )}
            </button>
          </>
        ) : (
          <p className="stock__none">{t.noneText}</p>
        )}
      </div>
    </div>
  );
}
