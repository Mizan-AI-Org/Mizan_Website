import { useState } from 'react';
import { Check, Minus, Plus } from 'lucide-react';

const ITEMS = [
  { id: 'fries', name: 'Frozen fries, 2.5 kg', par: 20, price: 38, start: 14 },
  { id: 'tomato', name: 'Tomatoes, crate', par: 12, price: 65, start: 12 },
  { id: 'oil', name: 'Olive oil, 5 L', par: 6, price: 290, start: 6 },
  { id: 'milk', name: 'Milk, 6 × 1 L', par: 15, price: 54, start: 11 },
];

/** Change a count; the order rewrites itself. */
export function StockDemo() {
  const [qty, setQty] = useState<Record<string, number>>(() =>
    Object.fromEntries(ITEMS.map((x) => [x.id, x.start])),
  );
  const [sent, setSent] = useState(false);
  const set = (id: string, v: number, par: number) => {
    setSent(false);
    setQty((q) => ({ ...q, [id]: Math.max(0, Math.min(par + 4, v)) }));
  };
  const lines = ITEMS.map((x) => ({ ...x, need: Math.max(0, x.par - qty[x.id]) })).filter((x) => x.need > 0);
  const total = lines.reduce((t, l) => t + l.need * l.price, 0);

  return (
    <div className="stock">
      <div className="stock__count">
        <h3>Tonight’s count</h3>
        <ul>
          {ITEMS.map((x) => {
            const q = qty[x.id];
            const low = q < x.par;
            return (
              <li key={x.id} data-low={low || undefined}>
                <span className="stock__name">{x.name}</span>
                <span className="stock__step">
                  <button type="button" aria-label={`One less: ${x.name}`} onClick={() => set(x.id, q - 1, x.par)}>
                    <Minus size={16} aria-hidden />
                  </button>
                  <output>{q}</output>
                  <button type="button" aria-label={`One more: ${x.name}`} onClick={() => set(x.id, q + 1, x.par)}>
                    <Plus size={16} aria-hidden />
                  </button>
                </span>
                <span className="stock__bar" aria-hidden>
                  <i style={{ width: `${Math.min(100, (q / x.par) * 100)}%` }} />
                </span>
                <span className="stock__par">keep {x.par}</span>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="stock__order" aria-live="polite">
        <h3>{lines.length ? 'Order for Atlas Frais' : 'Nothing to order'}</h3>
        {lines.length ? (
          <>
            <ul>
              {lines.map((l) => (
                <li key={l.id}>
                  <b>{l.need}</b>
                  <span>{l.name}</span>
                  <em>{(l.need * l.price).toLocaleString('en-US')}</em>
                </li>
              ))}
            </ul>
            <p className="stock__total">
              <span>Total</span>
              <strong>{total.toLocaleString('en-US')} MAD</strong>
            </p>
            <button type="button" className="stock__ok" disabled={sent} onClick={() => setSent(true)}>
              {sent ? (
                <>
                  <Check size={17} aria-hidden /> Approved
                </>
              ) : (
                'Approve order'
              )}
            </button>
          </>
        ) : (
          <p className="stock__none">Every item is at the level you set. Lower a count to see Miya draft an order.</p>
        )}
      </div>
    </div>
  );
}
