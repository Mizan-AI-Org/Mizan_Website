import {
  LayoutDashboard,
  ListChecks,
  Bell,
  Users,
  Package,
  Wallet,
  Settings,
  Sparkles,
  AlertTriangle,
  CheckCircle2,
  Clock3,
} from 'lucide-react';

const TASKS = [
  { who: 'AB', name: 'Amina B.', task: 'Opening checklist', state: 'done', note: 'Photo · 09:14' },
  { who: 'YE', name: 'Youssef E.', task: 'Fix dishwasher leak', state: 'progress', note: 'Due 11:00' },
  { who: 'KA', name: 'Karim A.', task: 'Receive vegetable delivery', state: 'late', note: 'Late 20 min' },
  { who: 'NT', name: 'Nadia T.', task: 'Count bar stock', state: 'todo', note: 'Due 15:00' },
] as const;

const STATE_LABEL = { done: 'Done', progress: 'In progress', late: 'Overdue', todo: 'To do' };

/** A designed manager dashboard, close to the real Command Center, for the hero laptop. */
export function DashboardMock() {
  return (
    <div className="dash">
      <aside className="dash__side">
        <img src="/logo-96.png" alt="" width={22} height={22} />
        <span className="is-on">
          <LayoutDashboard size={15} />
        </span>
        <span>
          <ListChecks size={15} />
        </span>
        <span>
          <Bell size={15} />
        </span>
        <span>
          <Users size={15} />
        </span>
        <span>
          <Package size={15} />
        </span>
        <span>
          <Wallet size={15} />
        </span>
        <span className="dash__side-end">
          <Settings size={15} />
        </span>
      </aside>
      <div className="dash__main">
        <div className="dash__top">
          <div>
            <p className="dash__hello">Good afternoon, Hamza</p>
            <p className="dash__sub">Café Atlas · Tuesday · Lunch service</p>
          </div>
          <span className="dash__live">
            <i /> Running smoothly
          </span>
        </div>

        <div className="dash__miya">
          <Sparkles size={14} />
          <p>
            <strong>Miya:</strong> 2 things need you. Karim's delivery is 20 min late and the bar
            stock count is due at 15:00. Everything else is on track.
          </p>
        </div>

        <div className="dash__kpis">
          <div className="dash__kpi">
            <span>
              <ListChecks size={13} /> Open tasks
            </span>
            <strong>24</strong>
            <em className="up">12 done today</em>
          </div>
          <div className="dash__kpi">
            <span>
              <AlertTriangle size={13} /> Incidents
            </span>
            <strong>7</strong>
            <em>2 escalated</em>
          </div>
          <div className="dash__kpi">
            <span>
              <Users size={13} /> On shift
            </span>
            <strong>18/20</strong>
            <em className="up">On time 94%</em>
          </div>
          <div className="dash__kpi dash__kpi--ring">
            <svg viewBox="0 0 44 44" aria-hidden>
              <circle cx="22" cy="22" r="18" className="track" />
              <circle cx="22" cy="22" r="18" className="fill" pathLength={100} strokeDasharray="78 100" />
            </svg>
            <div>
              <strong>78%</strong>
              <span>Today's execution</span>
            </div>
          </div>
        </div>

        <div className="dash__list">
          <div className="dash__list-head">
            <span>Live work</span>
            <span>46 / 59 completed</span>
          </div>
          {TASKS.map((t) => (
            <div key={t.task} className="dash__row">
              <span className="dash__av">{t.who}</span>
              <div className="dash__row-main">
                <strong>{t.task}</strong>
                <span>
                  {t.name} · {t.note}
                </span>
              </div>
              <span className={`dash__chip dash__chip--${t.state}`}>
                {t.state === 'done' ? (
                  <CheckCircle2 size={11} />
                ) : t.state === 'late' ? (
                  <AlertTriangle size={11} />
                ) : (
                  <Clock3 size={11} />
                )}
                {STATE_LABEL[t.state]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
