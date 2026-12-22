import {
  Camera,
  CheckCircle2,
  Circle,
  MapPin,
  Mic,
  Wrench,
  Package,
  ArrowRight,
  CalendarDays,
  Repeat2,
  TrendingUp,
  Trophy,
  CheckCheck,
} from 'lucide-react';

/** Small product UI cards drawn in code, one per Features module. */

function Card({ title, meta, children }: { title: string; meta?: string; children: React.ReactNode }) {
  return (
    <div className="mm-card">
      <div className="mm-card__head">
        <strong>{title}</strong>
        {meta && <span>{meta}</span>}
      </div>
      {children}
    </div>
  );
}

export function ChecklistMock() {
  const items = [
    { t: 'Unlock and lights on', done: true, who: 'Amina · 08:52' },
    { t: 'Fridge temperatures', done: true, who: 'Amina · 09:14', photo: true },
    { t: 'Clean coffee machine', done: true, who: 'Karim · 09:20' },
    { t: 'Check the delivery', done: false, who: 'Due 10:00' },
  ];
  return (
    <Card title="Opening checklist" meta="3 / 4 · Café Atlas">
      <div className="mm-progress">
        <i style={{ width: '75%' }} />
      </div>
      <ul className="mm-list">
        {items.map((it) => (
          <li key={it.t} className={it.done ? 'is-done' : ''}>
            {it.done ? <CheckCircle2 size={16} aria-hidden /> : <Circle size={16} aria-hidden />}
            <span>
              {it.t}
              <em>{it.who}</em>
            </span>
            {it.photo && (
              <span className="mm-thumb">
                <Camera size={11} aria-hidden />
              </span>
            )}
          </li>
        ))}
      </ul>
    </Card>
  );
}

export function ClockInMock() {
  return (
    <div className="mm-stack">
      <div className="mm-chat">
        <div className="mm-bubble mm-bubble--staff">
          <span className="mm-map">
            <MapPin size={14} aria-hidden />
            <i />
          </span>
          <p>📍 Live location · selfie</p>
          <time>
            08:57 <CheckCheck size={12} aria-hidden />
          </time>
        </div>
        <div className="mm-bubble mm-bubble--miya">
          <p>✅ Clocked in at 08:57, 40 m from Café Atlas. Have a great shift, Youssef!</p>
          <time>08:57</time>
        </div>
      </div>
      <Card title="Today's shifts" meta="Tuesday">
        <div className="mm-shifts">
          {[
            ['Youssef', 'Floor', '09:00–17:00', 'on'],
            ['Nadia', 'Bar', '12:00–20:00', 'soon'],
            ['Karim', 'Kitchen', '08:00–16:00', 'on'],
          ].map(([n, r, h, s]) => (
            <div key={n} className="mm-shift">
              <span className={`mm-dot mm-dot--${s}`} />
              <strong>{n}</strong>
              <em>{r}</em>
              <span>{h}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

export function IncidentMock() {
  return (
    <div className="mm-stack">
      <div className="mm-chat">
        <div className="mm-bubble mm-bubble--staff">
          <span className="mm-voice">
            <Mic size={13} aria-hidden />
            {[5, 9, 13, 7, 11, 15, 8, 12, 6, 10, 14, 7, 5, 9].map((h, i) => (
              <i key={i} style={{ height: h }} />
            ))}
            0:09
          </span>
          <time>
            14:12 <CheckCheck size={12} aria-hidden />
          </time>
        </div>
      </div>
      <Card title="Incident #214" meta="Logged from a voice note">
        <div className="mm-ticket">
          <span className="mm-ticket__icon">
            <Wrench size={16} aria-hidden />
          </span>
          <div>
            <strong>Freezer making a loud noise</strong>
            <span>Kitchen · reported by Karim · Darija</span>
          </div>
        </div>
        <div className="mm-tags">
          <span className="mm-tag mm-tag--red">High</span>
          <span className="mm-tag">Assigned: Youssef (maintenance)</span>
          <span className="mm-tag">Manager informed</span>
        </div>
      </Card>
    </div>
  );
}

export function StockMock() {
  const rows = [
    ['Frites 2.5 kg', 4, 20, 'low'],
    ['Tomatoes', 12, 15, 'warn'],
    ['Olive oil 5 L', 9, 6, 'ok'],
  ] as const;
  return (
    <Card title="Stock" meta="Updated 10:05">
      <div className="mm-stock">
        {rows.map(([n, q, par, s]) => (
          <div key={n} className="mm-stock__row">
            <span>{n}</span>
            <span className="mm-bar">
              <i className={`is-${s}`} style={{ width: `${Math.min(100, (q / par) * 100)}%` }} />
            </span>
            <em>
              {q}/{par}
            </em>
          </div>
        ))}
      </div>
      <div className="mm-reorder">
        <Package size={15} aria-hidden />
        <span>
          <strong>Reorder drafted</strong> 16 × Frites from Marjane Pro
        </span>
        <span className="mm-btn">
          Approve <ArrowRight size={12} aria-hidden />
        </span>
      </div>
    </Card>
  );
}

export function PnlMock() {
  const bars = [52, 61, 48, 70, 66, 82, 75];
  return (
    <Card title="This week" meta="Sales vs costs">
      <div className="mm-kpis">
        <div>
          <span>Sales</span>
          <strong>68,400 MAD</strong>
          <em className="up">
            <TrendingUp size={11} aria-hidden /> 9%
          </em>
        </div>
        <div>
          <span>Food cost</span>
          <strong>29%</strong>
          <em>target 30%</em>
        </div>
        <div>
          <span>Labour</span>
          <strong>24%</strong>
          <em>target 26%</em>
        </div>
      </div>
      <div className="mm-chart" aria-hidden>
        {bars.map((h, i) => (
          <span key={i}>
            <i style={{ height: `${h}%` }} />
            <b>{'MTWTFSS'[i]}</b>
          </span>
        ))}
      </div>
    </Card>
  );
}

export function TeamMock() {
  const people = [
    ['Amina B.', 98, '🥇'],
    ['Karim A.', 95, '🥈'],
    ['Youssef E.', 91, '🥉'],
    ['Nadia T.', 86, ''],
  ] as const;
  return (
    <div className="mm-stack">
      <Card title="Scorecard" meta="Done on time · this week">
        <div className="mm-board">
          {people.map(([n, s, m]) => (
            <div key={n} className="mm-board__row">
              <span className="mm-board__medal">{m || <Trophy size={12} aria-hidden />}</span>
              <strong>{n}</strong>
              <span className="mm-bar">
                <i className="is-ok" style={{ width: `${s}%` }} />
              </span>
              <em>{s}%</em>
            </div>
          ))}
        </div>
      </Card>
      <div className="mm-approve">
        <Repeat2 size={15} aria-hidden />
        <span>
          <strong>Swap request</strong> Nadia ↔ Salma, Friday evening
        </span>
        <span className="mm-btn">Approve</span>
      </div>
      <div className="mm-approve">
        <CalendarDays size={15} aria-hidden />
        <span>
          <strong>Time off</strong> Salma · 2 days next week
        </span>
        <span className="mm-btn mm-btn--ghost">Review</span>
      </div>
    </div>
  );
}
