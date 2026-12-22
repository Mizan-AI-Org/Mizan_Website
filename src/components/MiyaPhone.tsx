import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { CheckCheck, Camera, MapPin, ChevronLeft, Video, Phone, Plus, Mic } from 'lucide-react';
import { IPhone } from './devices/IPhone';

type Bubble =
  | { id: string; from: 'miya' | 'staff'; text: string; time: string; buttons?: string[] }
  | { id: string; from: 'staff'; photo: true; caption: string; time: string }
  | { id: string; from: 'staff'; voice: true; length: string; time: string };

/** Mirrors real Mizan flows: morning brief, proof photo, voice incident, follow-up. */
const CONVERSATION: Bubble[] = [
  {
    id: 'brief',
    from: 'miya',
    time: '08:58',
    text: 'Good morning Amina ☀️ Your shift starts at 9:00. Today:\n1. Opening checklist\n2. Fridge temperatures\n3. Vegetable delivery',
    buttons: ['Start checklist'],
  },
  { id: 'proof', from: 'staff', photo: true, caption: 'Fridge 2: 3°C', time: '09:14' },
  {
    id: 'thanks',
    from: 'miya',
    time: '09:14',
    text: '✅ Done at 09:14 with your photo. 2 tasks left.',
  },
  { id: 'voice', from: 'staff', voice: true, length: '0:07', time: '10:02' },
  {
    id: 'routed',
    from: 'miya',
    time: '10:02',
    text: '🔧 Got it: dishwasher leaking. Youssef (maintenance) is on it and your manager knows.',
  },
];

const STEP_MS = 2100;
const WAVE = [4, 9, 14, 7, 12, 16, 10, 6, 13, 8, 15, 11, 5, 9, 12, 7, 4, 10, 14, 6];

export function MiyaPhone({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(reduce ? CONVERSATION.length : 1);

  useEffect(() => {
    if (reduce) return;
    const timer = window.setInterval(() => {
      setShown((n) => (n >= CONVERSATION.length + 2 ? 1 : n + 1));
    }, STEP_MS);
    return () => window.clearInterval(timer);
  }, [reduce]);

  const end = Math.min(shown, CONVERSATION.length);
  const visible = CONVERSATION.slice(Math.max(0, end - 3), end);

  return (
    <IPhone
      className={className}
      statusBar="dark"
      label="Miya on WhatsApp: a morning brief, a photo as proof, and a voice note routed to maintenance"
    >
      <div className="wa">
        <div className="wa__head">
          <ChevronLeft size={22} aria-hidden />
          <img src="/logo-96.png" alt="" className="wa__avatar" width={34} height={34} />
          <div className="wa__who">
            <p>Miya · Café Atlas</p>
            <span>online</span>
          </div>
          <Video size={19} aria-hidden />
          <Phone size={17} aria-hidden />
        </div>
        <div className="wa__chat" aria-hidden>
          <p className="wa__day">Today</p>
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
                        <MapPin size={10} aria-hidden /> Café Atlas · live photo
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
          <span className="wa__input">Message</span>
          <Camera size={19} />
          <span className="wa__mic">
            <Mic size={16} />
          </span>
        </div>
      </div>
    </IPhone>
  );
}
