import { useState } from 'react';
import { useSteps } from './useSteps';

type Tone = 'miya' | 'staff' | 'manager' | 'late' | 'done';
type Path = { id: string; choice: string; steps: { t: string; who: string; text: string; tone: Tone }[]; end: string };

const PATHS: Path[] = [
  {
    id: 'does',
    choice: 'She does it',
    steps: [
      { t: '08:30', who: 'Miya', text: 'sends Amina the fridge check on WhatsApp', tone: 'miya' },
      { t: '08:32', who: 'Amina', text: 'taps Start', tone: 'staff' },
      { t: '08:41', who: 'Amina', text: 'sends a photo of the fridge, 3°C', tone: 'staff' },
      { t: '08:42', who: 'Hamza', text: 'sees the photo and approves it', tone: 'done' },
    ],
    end: 'Done on time, with proof. It counts toward Amina’s scorecard.',
  },
  {
    id: 'cant',
    choice: 'She can’t',
    steps: [
      { t: '08:30', who: 'Miya', text: 'sends Amina the fridge check on WhatsApp', tone: 'miya' },
      { t: '08:33', who: 'Amina', text: 'taps I can’t: “The thermometer is broken”', tone: 'staff' },
      { t: '08:33', who: 'Miya', text: 'tells Hamza right away, with the reason', tone: 'late' },
      { t: '08:36', who: 'Hamza', text: 'passes it to Karim, who has a spare', tone: 'manager' },
      { t: '08:50', who: 'Karim', text: 'closes it with a photo', tone: 'done' },
    ],
    end: 'Still done, 20 minutes later. You know why, and nobody is blamed.',
  },
  {
    id: 'silent',
    choice: 'No answer',
    steps: [
      { t: '08:30', who: 'Miya', text: 'sends Amina the fridge check on WhatsApp', tone: 'miya' },
      { t: '08:45', who: 'Miya', text: 'reminds her', tone: 'miya' },
      { t: '09:00', who: 'Miya', text: 'sees it’s overdue and tells Hamza', tone: 'late' },
      { t: '09:20', who: 'Miya', text: 'takes it one level up, because it’s still open', tone: 'late' },
      { t: '09:26', who: 'Amina', text: 'sends the photo', tone: 'done' },
    ],
    end: 'Done, and marked late. Every step stays on the record.',
  },
];

/** The accountability loop, with the three things an employee can actually do. */
export function TaskLoop() {
  const [i, setI] = useState(0);
  const p = PATHS[i];
  const { ref, n } = useSteps(
    p.id,
    p.steps.map((_, k) => (k ? 650 : 200)),
  );

  return (
    <div className="loop" ref={ref}>
      <div className="fx-switch" role="group" aria-label="What does Amina do?">
        {PATHS.map((x, k) => (
          <button key={x.id} type="button" aria-pressed={k === i} onClick={() => setI(k)}>
            {x.choice}
          </button>
        ))}
      </div>
      <ol className="loop__steps" key={p.id}>
        {p.steps.map((s, k) => (
          <li key={s.t + s.text} data-tone={s.tone} className={k < n ? 'is-on' : ''}>
            <time>{s.t}</time>
            <p>
              <strong>{s.who}</strong> {s.text}
            </p>
          </li>
        ))}
      </ol>
      <p className={`loop__end${n >= p.steps.length ? ' is-on' : ''}`}>{p.end}</p>
    </div>
  );
}
