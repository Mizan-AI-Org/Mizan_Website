import { useState } from 'react';
import { Camera, Check, CheckCheck, ChevronLeft, Mic, Phone, Plus, Video } from 'lucide-react';
import { IPhone } from '../devices/IPhone';
import { dirOf, useT } from '../../i18n';
import { useSteps } from './useSteps';

/** How each message is sent; its words, and Miya's, are in the translations. */
const ASKS: { id: string; kind?: 'voice' | 'photo'; time: string }[] = [
  { id: 'task', time: '09:32' },
  { id: 'clock', time: '09:10' },
  { id: 'sales', time: '08:15' },
  { id: 'invoice', kind: 'photo', time: '10:46' },
  { id: 'voice', kind: 'voice', time: '14:12' },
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
  const { ask: t, phone, loop } = useT();
  const asks = t.list.map((x, k) => ({ ...x, ...ASKS[k] }));
  const a = asks[i];
  const delays = a.button ? [250, 700, 1100, 1300, 500, 900] : [250, 700, 1100, 500];
  const { ref, n } = useSteps(a.id, delays);
  const typing = n === 2 || (a.button ? n === 5 : false);
  const filed = n >= delays.length;
  const said = dirOf(a.lang);

  return (
    <div className="ask" ref={ref}>
      <div className="ask__list" role="group" aria-label={t.group}>
        {asks.map((x, k) => (
          <button key={x.id} type="button" className="ask__item" aria-pressed={k === i} onClick={() => setI(k)}>
            <span className="ask__say" lang={x.lang} dir={dirOf(x.lang)}>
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
              <p>{loop.names.miya}</p>
              <span>{typing ? phone.typing : phone.online}</span>
            </div>
            <Video size={19} aria-hidden />
            <Phone size={17} aria-hidden />
          </div>
          <div className="wa__chat" key={a.id}>
            <p className="wa__day">{phone.today}</p>
            {n >= 1 && (
              <div className="wa-b wa-b--staff ask-in">
                {a.kind === 'photo' ? (
                  <span className="ask__invoice" dir="ltr" aria-label={t.invoiceLabel}>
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
                  <p className="wa-b__text" lang={a.lang} dir={said}>
                    {a.prompt}
                  </p>
                )}
                <Time t={a.time} mine />
              </div>
            )}
            {n >= 3 && (
              <div className="wa-b wa-b--miya ask-in">
                <p className="wa-b__text" lang={a.lang} dir={said}>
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
            {a.button && n >= 4 && (
              <div className="wa-b wa-b--staff ask-in">
                <p className="wa-b__text" lang={a.lang} dir={said}>
                  {a.button}
                </p>
                <Time t={a.time} mine />
              </div>
            )}
            {a.final && n >= 6 && (
              <div className="wa-b wa-b--miya ask-in">
                <p className="wa-b__text" lang={a.lang} dir={said}>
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
            <span className="wa__input">{phone.message}</span>
            <Camera size={18} />
            <span className="wa__mic">
              <Mic size={16} />
            </span>
          </div>
        </div>
      </IPhone>

      <div className={`ask__record${filed ? ' is-filed' : ''}`} aria-live="polite">
        <p className="ask__app">{a.app}</p>
        <h2>{a.title}</h2>
        <dl key={a.id}>
          {a.rows.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{filed ? v : <span className="ask__blank" />}</dd>
            </div>
          ))}
        </dl>
        <p className="ask__status">
          {filed ? (
            <>
              <Check size={16} aria-hidden /> {a.status}
            </>
          ) : (
            t.waiting
          )}
        </p>
      </div>
    </div>
  );
}
