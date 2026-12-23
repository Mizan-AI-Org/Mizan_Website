import { useState } from 'react';

const SAID = [
  { id: 'ary', label: 'Darija', lang: 'ar', text: 'الفريزر ديال الكوزينة كيدير صوت عالي بزاف' },
  { id: 'fr', label: 'Français', lang: 'fr', text: 'Le congélateur de la cuisine fait un bruit énorme' },
  { id: 'ar', label: 'العربية', lang: 'ar', text: 'مجمّد المطبخ يصدر صوتًا عاليًا جدًا' },
  { id: 'en', label: 'English', lang: 'en', text: 'The kitchen freezer is making a really loud noise' },
];

const BARS = Array.from({ length: 64 }, (_, i) => 10 + Math.abs(Math.sin(i * 1.7) * 26 + Math.sin(i * 0.6) * 20));

/** One spoken report, any language, the same ticket. */
export function VoiceTicket() {
  const [i, setI] = useState(0);
  const s = SAID[i];
  return (
    <div className="voice">
      <div className="fx-switch fx-switch--dark" role="group" aria-label="Language of the voice note">
        {SAID.map((x, k) => (
          <button key={x.id} type="button" lang={x.lang} aria-pressed={k === i} onClick={() => setI(k)}>
            {x.label}
          </button>
        ))}
      </div>
      <div className="voice__said" key={s.id}>
        <span className="voice__wave" aria-hidden>
          {BARS.map((h, k) => (
            <i key={k} style={{ height: h, animationDelay: `${k * 14}ms` }} />
          ))}
        </span>
        <blockquote lang={s.lang} dir={s.lang === 'ar' ? 'rtl' : 'ltr'}>
          {s.text}
        </blockquote>
      </div>
      <dl className="voice__ticket">
        <div>
          <dt>Problem</dt>
          <dd>Freezer making a loud noise</dd>
        </div>
        <div>
          <dt>Where</dt>
          <dd>Kitchen, reported by Karim</dd>
        </div>
        <div>
          <dt>Goes to</dt>
          <dd>Youssef, maintenance</dd>
        </div>
        <div>
          <dt>Priority</dt>
          <dd>High, fix within 24 hours</dd>
        </div>
      </dl>
    </div>
  );
}
