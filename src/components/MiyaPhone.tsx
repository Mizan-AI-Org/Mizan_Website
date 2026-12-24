import { motion, AnimatePresence } from 'motion/react';
import { useStoryStep } from '../lib/useStoryClock';
import { CheckCheck, Camera, MapPin, ChevronLeft, Video, Phone, Plus, Mic } from 'lucide-react';
import { IPhone } from './devices/IPhone';
import { useT, type Dict } from '../i18n';

type Bubble =
  | { id: string; from: 'miya' | 'staff'; text: string; time: string; buttons?: string[] }
  | { id: string; from: 'staff'; photo: true; caption: string; time: string }
  | { id: string; from: 'staff'; voice: true; length: string; time: string };

/** Mirrors real Mizan flows: morning brief, proof photo, voice incident, follow-up. */
const conversation = (t: Dict['phone']): Bubble[] => [
  { id: 'brief', from: 'miya', time: '08:58', text: t.brief, buttons: [t.start] },
  { id: 'proof', from: 'staff', photo: true, caption: t.fridge, time: '09:14' },
  { id: 'thanks', from: 'miya', time: '09:14', text: t.done },
  { id: 'voice', from: 'staff', voice: true, length: '0:07', time: '10:02' },
  { id: 'routed', from: 'miya', time: '10:02', text: t.routed },
];

const WAVE = [4, 9, 14, 7, 12, 16, 10, 6, 13, 8, 15, 11, 5, 9, 12, 7, 4, 10, 14, 6];

export function MiyaPhone({ className = '' }: { className?: string }) {
  // Shared with the laptop dashboard so both devices tell the same story.
  const shown = useStoryStep() + 1;

  const t = useT().phone;
  const lines = conversation(t);
  const end = Math.min(shown, lines.length);
  const visible = lines.slice(Math.max(0, end - 3), end);

  return (
    <IPhone
      className={className}
      statusBar="dark"
      label={t.label}
    >
      <div className="wa">
        <div className="wa__head">
          <ChevronLeft size={22} aria-hidden />
          <img src="/logo-96.png" alt="" className="wa__avatar" width={34} height={34} />
          <div className="wa__who">
            <p>{t.name}</p>
            <span>{t.online}</span>
          </div>
          <Video size={19} aria-hidden />
          <Phone size={17} aria-hidden />
        </div>
        <div className="wa__chat" aria-hidden>
          <p className="wa__day">{t.today}</p>
          <AnimatePresence initial={false} mode="popLayout">
            {visible.map((b) => (
              <motion.div
                key={b.id}
                layout
                initial={{ opacity: 0, y: 16, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className={`wa-b wa-b--${b.from}`}
              >
                {'photo' in b ? (
                  <>
                    <div className="wa-b__photo">
                      <Camera size={16} aria-hidden />
                      <span>
                        <MapPin size={10} aria-hidden /> {t.livePhoto}
                      </span>
                    </div>
                    <p className="wa-b__text">{b.caption}</p>
                  </>
                ) : 'voice' in b ? (
                  <div className="wa-b__voice">
                    <span className="wa-b__play" />
                    <span className="wa-b__wave">
                      {WAVE.map((h, i) => (
                        <i key={i} style={{ height: h }} />
                      ))}
                    </span>
                    <span className="wa-b__len">{b.length}</span>
                  </div>
                ) : (
                  <p className="wa-b__text">{b.text}</p>
                )}
                <span className="wa-b__time">
                  {b.time}
                  {b.from === 'staff' && <CheckCheck size={13} aria-hidden />}
                </span>
                {'buttons' in b && b.buttons && (
                  <div className="wa-b__buttons">
                    {b.buttons.map((label) => (
                      <span key={label}>{label}</span>
                    ))}
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        <div className="wa__bar" aria-hidden>
          <Plus size={20} />
          <span className="wa__input">{t.message}</span>
          <Camera size={19} />
          <span className="wa__mic">
            <Mic size={16} />
          </span>
        </div>
      </div>
    </IPhone>
  );
}
