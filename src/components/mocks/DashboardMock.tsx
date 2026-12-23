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
import { useStoryStep } from '../../lib/useStoryClock';

type State = 'done' | 'progress' | 'late' | 'escalated' | 'todo';
type Row = { id: string; who: string; task: string; name: string; note: string; state: State; isNew?: boolean };

const STATE_LABEL: Record<State, string> = {
  done: 'Done',
  progress: 'In progress',
  late: 'Overdue',
  escalated: 'Escalated',
  todo: 'To do',
};

/**
 * What the manager sees at each step of the shared story (same steps as the phone):
 * 0 brief · 1 photo proof · 2 confirmed · 3 voice note · 4 routed · 5 delivery arrives · 6 hold.
 */
function frame(step: number) {
  const amina: Row =
    step >= 1
      ? { id: 'amina', who: 'AB', name: 'Amina B.', task: 'Opening checklist', note: 'Photo · 09:14', state: 'done' }
      : { id: 'amina', who: 'AB', name: 'Amina B.', task: 'Opening checklist', note: 'Started 08:58', state: 'progress' };
  const karim: Row =
    step >= 5
      ? { id: 'karim', who: 'KA', name: 'Karim A.', task: 'Receive vegetable delivery', note: 'Received 10:24', state: 'done' }
      : step >= 2
        ? { id: 'karim', who: 'KA', name: 'Karim A.', task: 'Receive vegetable delivery', note: 'Escalated to you', state: 'escalated' }
        : { id: 'karim', who: 'KA', name: 'Karim A.', task: 'Receive vegetable delivery', note: 'Late 20 min', state: 'late' };
  const nadia: Row = { id: 'nadia', who: 'NT', name: 'Nadia T.', task: 'Count bar stock', note: 'Due 15:00', state: 'todo' };
  const rows: Row[] = [amina, karim, nadia];
  if (step >= 4) {
    rows.unshift({
      id: 'leak',
      who: 'YE',
      name: 'Youssef E.',
      task: 'Dishwasher leak · from a voice note',
      note: 'Assigned 10:02',
      state: 'progress',
      isNew: step === 4,
    });
  }

  const notes = [
    "2 things need you. Karim's delivery is 20 min late and the bar stock count is due at 15:00.",
    'Photo received from Amina: fridge 2 at 3°C. Opening checklist done.',
    "Karim's delivery is still late, so I've escalated it to you.",
    'Amina sent a voice note. Listening…',
    'Dishwasher leaking: Youssef (maintenance) is on it. I told the kitchen.',
    'Delivery received at 10:24. You are all caught up.',
    'All caught up. Next: bar stock count at 15:00.',
  ];
  const clock = ['09:00', '09:14', '09:20', '10:02', '10:02', '10:24', '10:24'][step];
  const toast =
    step === 1
      ? { icon: 'camera' as const, text: 'Proof received · Amina' }
      : step === 2
        ? { icon: 'up' as const, text: 'Escalated · Karim, delivery' }
        : step === 3 || step === 4
          ? { icon: 'mic' as const, text: 'Voice note → ticket' }
          : null;

  return {
    rows,
    note: notes[step],
    clock,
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
  const f = frame(step);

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
            <p className="dash__hello">Good morning, Hamza</p>
            <p className="dash__sub">
              Café Atlas · Tuesday · <span className="dash__clock">{f.clock}</span>
            </p>
          </div>
          <span className="dash__live">
            <i /> Live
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
            <strong>Miya:</strong> {f.note}
          </p>
        </div>

        <div className="dash__kpis">
          <div className="dash__kpi">
            <span>
              <ListChecks size={13} /> Open tasks
            </span>
            <strong>
              <Count value={f.open} />
            </strong>
            <em className="up">
              <Count value={f.done - 34} /> done today
            </em>
          </div>
          <div className="dash__kpi">
            <span>
              <AlertTriangle size={13} /> Incidents
            </span>
            <strong>
              <Count value={f.incidents} />
            </strong>
            <em>{step >= 2 && step < 5 ? '3 escalated' : '2 escalated'}</em>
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
              <span>Today's execution</span>
            </div>
          </div>
        </div>

        <div className="dash__list">
          <div className="dash__list-head">
            <span>Live work</span>
            <span>
              <Count value={f.done} /> / {f.total} completed
            </span>
          </div>
          {f.rows.map((t) => (
            <div
              key={t.id}
              className={`dash__row${t.isNew ? ' is-new' : ''}`}
              data-state={t.state}
            >
              <span className="dash__av">{t.who}</span>
              <div className="dash__row-main">
                <strong>{t.task}</strong>
                <span>
                  {t.name} · {t.note}
                </span>
              </div>
              <span key={t.state} className={`dash__chip dash__chip--${t.state}`}>
                {t.state === 'done' ? (
                  <CheckCircle2 size={11} />
                ) : t.state === 'late' || t.state === 'escalated' ? (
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
