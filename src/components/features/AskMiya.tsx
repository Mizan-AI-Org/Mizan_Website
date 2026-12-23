import { useState } from 'react';
import { Camera, Check, CheckCheck, ChevronLeft, Mic, Phone, Plus, Video } from 'lucide-react';
import { IPhone } from '../devices/IPhone';
import { useSteps } from './useSteps';

type Ask = {
  id: string;
  /** What the visitor taps, in the language it is really sent in. */
  prompt: string;
  lang?: 'ar' | 'fr';
  kind?: 'voice' | 'photo';
  hint: string;
  time: string;
  reply: string;
  button?: string;
  confirm?: string;
  final?: string;
  record: { app: string; title: string; rows: [string, string][]; status: string };
};

const ASKS: Ask[] = [
  {
    id: 'task',
    prompt: 'Ask Karim to clean the terrace before 11',
    hint: 'Give someone a task',
    time: '09:32',
    reply: 'Karim cleans the terrace by 11:00, with a photo. Send it?',
    button: 'Send it',
    confirm: 'Send it',
    final: 'Karim has it. I’ll tell you if it slips.',
    record: {
      app: 'Tasks',
      title: 'Clean the terrace',
      rows: [
        ['Who', 'Karim A.'],
        ['Due', 'Today, 11:00'],
        ['Proof', 'Photo'],
        ['If late', 'Hamza is told'],
      ],
      status: 'Sent to Karim on WhatsApp',
    },
  },
  {
    id: 'clock',
    prompt: 'شكون باقي ما دارش بوانتاج؟',
    lang: 'ar',
    hint: 'Ask in Darija who hasn’t clocked in',
    time: '09:10',
    reply: 'جوج ناس: ياسين (الصالة، 09:00) ونادية (البار، 09:00). بغيتي نسيفط ليهم تذكير؟',
    button: 'صيفط التذكير',
    confirm: 'صيفط التذكير',
    final: 'صافي، وصلهم التذكير.',
    record: {
      app: 'Attendance',
      title: 'Morning shift',
      rows: [
        ['Expected', '8 people'],
        ['Clocked in', '6'],
        ['Missing', 'Yassine, Nadia'],
        ['Late by', '10 min'],
      ],
      status: 'Reminder sent to both',
    },
  },
  {
    id: 'sales',
    prompt: 'On a vendu combien hier ?',
    lang: 'fr',
    hint: 'Ask in French for yesterday’s sales',
    time: '08:15',
    reply: 'Hier : 9 840 MAD, 6 % de plus que mardi dernier. Le coût matière est à 29 %.',
    record: {
      app: 'Sales',
      title: 'Tuesday',
      rows: [
        ['Sales', '9,840 MAD'],
        ['Against last Tuesday', '+6%'],
        ['Food cost', '29%'],
        ['Labour cost', '24%'],
      ],
      status: 'Read from your own numbers',
    },
  },
  {
    id: 'invoice',
    prompt: 'Supplier invoice',
    kind: 'photo',
    hint: 'Send a photo of an invoice',
    time: '10:46',
    reply: 'Atlas Frais, 1,240 MAD for vegetables, due in 30 days. File it?',
    button: 'File it',
    confirm: 'File it',
    final: 'Filed. I’ll remind you before it’s due.',
    record: {
      app: 'Invoices',
      title: 'Atlas Frais',
      rows: [
        ['Amount', '1,240 MAD'],
        ['Category', 'Food'],
        ['Due', 'In 30 days'],
        ['Original', 'Photo attached'],
      ],
      status: 'Added to this month’s costs',
    },
  },
  {
    id: 'voice',
    prompt: '0:09',
    kind: 'voice',
    hint: 'Report a problem by voice',
    time: '14:12',
    reply: 'Dishwasher leaking in the kitchen. I’ve logged it as high priority and sent it to Youssef.',
    record: {
      app: 'Incidents',
      title: 'Dishwasher leaking',
      rows: [
        ['Where', 'Kitchen'],
        ['Priority', 'High'],
        ['Owner', 'Youssef E.'],
        ['Fix within', '24 hours'],
      ],
      status: 'Youssef and the manager know',
    },
  },
];

const WAVE = [4, 9, 14, 7, 12, 16, 10, 6, 13, 8, 15, 11, 5, 9, 12, 7, 4, 10];

function Time({ t, mine }: { t: string; mine?: boolean }) {
  return (
    <span className="wa-b__time">
      {t}
      {mine && <CheckCheck aria-hidden />}
    </span>
  );
}

/** Pick a message, watch Miya answer it on the phone and file the work beside it. */
export function AskMiya() {
  const [i, setI] = useState(0);
  const a = ASKS[i];
  const delays = a.confirm ? [250, 700, 1100, 1300, 500, 900] : [250, 700, 1100, 500];
  const { ref, n } = useSteps(a.id, delays);
  const typing = n === 2 || (a.confirm ? n === 5 : false);
  const filed = n >= delays.length;
  const rtl = a.lang === 'ar' ? 'rtl' : undefined;

  return (
    <div className="ask" ref={ref}>
      <div className="ask__list" role="group" aria-label="Messages to try">
        {ASKS.map((x, k) => (
          <button key={x.id} type="button" className="ask__item" aria-pressed={k === i} onClick={() => setI(k)}>
            <span className="ask__say" lang={x.lang} dir={x.lang === 'ar' ? 'rtl' : undefined}>
              {x.kind === 'voice' && (
                <span className="ask__wave" aria-hidden>
                  <Mic size={16} />
                  {WAVE.map((h, w) => (
                    <i key={w} style={{ height: h }} />
                  ))}
                </span>
              )}
              {x.kind === 'photo' && <Camera size={17} aria-hidden />}
              {x.prompt}
            </span>
            <span className="ask__hint">{x.hint}</span>
          </button>
        ))}
      </div>

      <IPhone className="ask__phone" statusBar="dark">
        <div className="wa">
          <div className="wa__head">
            <ChevronLeft size={22} aria-hidden />
            <img src="/logo-96.png" alt="" className="wa__avatar" width={34} height={34} />
            <div className="wa__who">
              <p>Miya</p>
              <span>{typing ? 'typing…' : 'online'}</span>
            </div>
            <Video size={19} aria-hidden />
            <Phone size={17} aria-hidden />
          </div>
          <div className="wa__chat" key={a.id}>
            <p className="wa__day">Today</p>
            {n >= 1 && (
              <div className="wa-b wa-b--staff ask-in">
                {a.kind === 'photo' ? (
                  <span className="ask__invoice" aria-label="Photo of a supplier invoice">
                    <b>Atlas Frais</b>
                    <i />
                    <i />
                    <i />
                    <em>1 240,00 DH</em>
                  </span>
                ) : a.kind === 'voice' ? (
                  <span className="wa-b__voice">
                    <span className="wa-b__play" />
                    <span className="wa-b__wave">
                      {WAVE.map((h, w) => (
                        <i key={w} style={{ height: `${h / 10}em` }} />
                      ))}
                    </span>
                    <span className="wa-b__len">{a.prompt}</span>
                  </span>
                ) : (
                  <p className="wa-b__text" lang={a.lang} dir={rtl}>
                    {a.prompt}
                  </p>
                )}
                <Time t={a.time} mine />
              </div>
            )}
            {n >= 3 && (
              <div className="wa-b wa-b--miya ask-in">
                <p className="wa-b__text" lang={a.lang} dir={rtl}>
                  {a.reply}
                </p>
                <Time t={a.time} />
                {a.button && (
                  <div className="wa-b__buttons">
                    <span lang={a.lang}>{a.button}</span>
                  </div>
                )}
              </div>
            )}
            {a.confirm && n >= 4 && (
              <div className="wa-b wa-b--staff ask-in">
                <p className="wa-b__text" lang={a.lang} dir={rtl}>
                  {a.confirm}
                </p>
                <Time t={a.time} mine />
              </div>
            )}
            {a.final && n >= 6 && (
              <div className="wa-b wa-b--miya ask-in">
                <p className="wa-b__text" lang={a.lang} dir={rtl}>
                  {a.final}
                </p>
                <Time t={a.time} />
              </div>
            )}
            {typing && (
              <div className="wa-b wa-b--miya ask__typing ask-in" aria-hidden>
                <i />
                <i />
                <i />
              </div>
            )}
          </div>
          <div className="wa__bar" aria-hidden>
            <Plus size={20} />
            <span className="wa__input">Message</span>
            <Camera size={18} />
            <span className="wa__mic">
              <Mic size={16} />
            </span>
          </div>
        </div>
      </IPhone>

      <div className={`ask__record${filed ? ' is-filed' : ''}`} aria-live="polite">
        <p className="ask__app">{a.record.app}</p>
        <h2>{a.record.title}</h2>
        <dl key={a.id}>
          {a.record.rows.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{filed ? v : <span className="ask__blank" />}</dd>
            </div>
          ))}
        </dl>
        <p className="ask__status">
          {filed ? (
            <>
              <Check size={16} aria-hidden /> {a.record.status}
            </>
          ) : (
            'Waiting for the message'
          )}
        </p>
      </div>
    </div>
  );
}
