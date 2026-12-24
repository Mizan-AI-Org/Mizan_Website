import { useEffect, useRef, useState } from 'react';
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
  Camera,
  ArrowUpRight,
  Mic,
} from 'lucide-react';
import { useT, type Dict } from '../../i18n';
import { useStoryStep } from '../../lib/useStoryClock';

type State = 'done' | 'progress' | 'late' | 'escalated' | 'todo';
type Dash = Dict['dash'];
type Row = { id: string; who: keyof Dash['people']; task: string; note: string; state: State; isNew?: boolean };

/**
 * What the manager sees at each step of the shared story (same steps as the phone):
 * 0 brief · 1 photo proof · 2 confirmed · 3 voice note · 4 routed · 5 delivery arrives · 6 hold.
 */
function frame(step: number, t: Dash) {
  const n = t.rowNotes;
  const rows: Row[] = [
    { id: 'amina', who: 'amina', task: t.tasks.opening, ...(step >= 1 ? { note: n.photo, state: 'done' } : { note: n.started, state: 'progress' }) },
    {
      id: 'karim',
      who: 'karim',
      task: t.tasks.delivery,
      ...(step >= 5
        ? { note: n.received, state: 'done' }
        : step >= 2
          ? { note: n.escalated, state: 'escalated' }
          : { note: n.late, state: 'late' }),
    },
    { id: 'nadia', who: 'nadia', task: t.tasks.stock, note: n.due, state: 'todo' },
  ];
  if (step >= 4) {
    rows.unshift({ id: 'leak', who: 'youssef', task: t.tasks.leak, note: n.assigned, state: 'progress', isNew: step === 4 });
  }
  const toast =
    step === 1
      ? { icon: 'camera' as const, text: t.toasts.proof }
      : step === 2
        ? { icon: 'up' as const, text: t.toasts.escalated }
        : step === 3 || step === 4
          ? { icon: 'mic' as const, text: t.toasts.voice }
          : null;

  return {
    rows,
    note: t.notes[step],
    clock: ['09:00', '09:14', '09:20', '10:02', '10:02', '10:24', '10:24'][step],
    toast,
    open: [24, 23, 23, 23, 24, 22, 22][step],
    incidents: [7, 7, 7, 7, 8, 8, 8][step],
    ring: [78, 80, 80, 80, 79, 84, 84][step],
    done: [46, 47, 47, 47, 47, 48, 48][step],
    total: [59, 59, 59, 59, 60, 60, 60][step],
  };
}

/** Counts smoothly to a new value. */
function Count({ value }: { value: number }) {
  const [shown, setShown] = useState(value);
  const from = useRef(value);
  useEffect(() => {
    const start = performance.now();
    const a = from.current;
    let raf = 0;
    const tick = (t: number) => {
      const k = Math.min(1, (t - start) / 600);
      setShown(Math.round(a + (value - a) * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(tick);
      else from.current = value;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return <>{shown}</>;
}

/** The manager dashboard on the hero laptop, live: it reacts to what happens on the phone. */
export function DashboardMock() {
  const step = useStoryStep();
  const t = useT().dash;
  const miya = useT().loop.names.miya;
  const f = frame(step, t);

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
        <span className="dash__bell">
          <Bell size={15} />
          {f.toast && <i />}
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
            <p className="dash__hello">{t.hello}</p>
            <p className="dash__sub">
              {t.day} · <span className="dash__clock">{f.clock}</span>
            </p>
          </div>
          <span className="dash__live">
            <i /> {t.live}
          </span>
        </div>

        {f.toast && (
          <div key={f.toast.text} className="dash__toast">
            {f.toast.icon === 'camera' ? (
              <Camera size={12} />
            ) : f.toast.icon === 'mic' ? (
              <Mic size={12} />
            ) : (
              <ArrowUpRight size={12} />
            )}
            {f.toast.text}
          </div>
        )}

        <div className="dash__miya">
          <Sparkles size={14} />
          <p key={f.note} className="dash__note">
            <strong>{miya}:</strong> {f.note}
          </p>
        </div>

        <div className="dash__kpis">
          <div className="dash__kpi">
            <span>
              <ListChecks size={13} /> {t.open}
            </span>
            <strong>
              <Count value={f.open} />
            </strong>
            <em className="up">
              <Count value={f.done - 34} /> {t.doneToday}
            </em>
          </div>
          <div className="dash__kpi">
            <span>
              <AlertTriangle size={13} /> {t.incidents}
            </span>
            <strong>
              <Count value={f.incidents} />
            </strong>
            <em>{t.escalatedN(step >= 2 && step < 5 ? 3 : 2)}</em>
          </div>
          <div className="dash__kpi">
            <span>
              <Users size={13} /> {t.onShift}
            </span>
            <strong dir="ltr">18/20</strong>
            <em className="up">{t.onTime}</em>
          </div>
          <div className="dash__kpi dash__kpi--ring">
            <svg viewBox="0 0 44 44" aria-hidden>
              <circle cx="22" cy="22" r="18" className="track" />
              <circle
                cx="22"
                cy="22"
                r="18"
                className="fill"
                pathLength={100}
                strokeDasharray={`${f.ring} 100`}
              />
            </svg>
            <div>
              <strong>
                <Count value={f.ring} />%
              </strong>
              <span>{t.execution}</span>
            </div>
          </div>
        </div>

        <div className="dash__list">
          <div className="dash__list-head">
            <span>{t.liveWork}</span>
            <span>
              <Count value={f.done} /> / {f.total} {t.completed}
            </span>
          </div>
          {f.rows.map((r) => (
            <div
              key={r.id}
              className={`dash__row${r.isNew ? ' is-new' : ''}`}
              data-state={r.state}
            >
              <span className="dash__av">{t.people[r.who].av}</span>
              <div className="dash__row-main">
                <strong>{r.task}</strong>
                <span>
                  {t.people[r.who].name} · {r.note}
                </span>
              </div>
              <span key={r.state} className={`dash__chip dash__chip--${r.state}`}>
                {r.state === 'done' ? (
                  <CheckCircle2 size={11} />
                ) : r.state === 'late' || r.state === 'escalated' ? (
                  <AlertTriangle size={11} />
                ) : (
                  <Clock3 size={11} />
                )}
                {t.states[r.state]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
