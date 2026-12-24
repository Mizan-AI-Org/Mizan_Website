import { useState } from 'react';
import { useT } from '../../i18n';
import { useSteps } from './useSteps';

type Tone = 'miya' | 'staff' | 'manager' | 'late' | 'done';
type Who = 'miya' | 'amina' | 'hamza' | 'karim';
/** When each step happens, who does it and its colour; the words are in the translations. */
const PATHS: { id: 'does' | 'cant' | 'silent'; steps: [string, Who, Tone][] }[] = [
  {
    id: 'does',
    steps: [
      ['08:30', 'miya', 'miya'],
      ['08:32', 'amina', 'staff'],
      ['08:41', 'amina', 'staff'],
      ['08:42', 'hamza', 'done'],
    ],
  },
  {
    id: 'cant',
    steps: [
      ['08:30', 'miya', 'miya'],
      ['08:33', 'amina', 'staff'],
      ['08:33', 'miya', 'late'],
      ['08:36', 'hamza', 'manager'],
      ['08:50', 'karim', 'done'],
    ],
  },
  {
    id: 'silent',
    steps: [
      ['08:30', 'miya', 'miya'],
      ['08:45', 'miya', 'miya'],
      ['09:00', 'miya', 'late'],
      ['09:20', 'miya', 'late'],
      ['09:26', 'amina', 'done'],
    ],
  },
];

/** The accountability loop, with the three things an employee can actually do. */
export function TaskLoop() {
  const [i, setI] = useState(0);
  const t = useT().loop;
  const p = PATHS[i];
  const words = t.paths[p.id];
  const { ref, n } = useSteps(
    p.id,
    p.steps.map((_, k) => (k ? 650 : 200)),
  );

  return (
    <div className="loop" ref={ref}>
      <div className="fx-switch" role="group" aria-label={t.group}>
        {PATHS.map((x, k) => (
          <button key={x.id} type="button" aria-pressed={k === i} onClick={() => setI(k)}>
            {t.paths[x.id].choice}
          </button>
        ))}
      </div>
      <ol className="loop__steps" key={p.id}>
        {p.steps.map(([time, who, tone], k) => (
          <li key={k} data-tone={tone} className={k < n ? 'is-on' : ''}>
            <time>{time}</time>
            <p>
              <strong>{t.names[who]}</strong> {words.steps[k]}
            </p>
          </li>
        ))}
      </ol>
      <p className={`loop__end${n >= p.steps.length ? ' is-on' : ''}`}>{words.end}</p>
    </div>
  );
}
