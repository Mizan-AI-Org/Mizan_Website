import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { CheckCheck, Camera, MapPin } from 'lucide-react';

type Bubble =
  | { id: string; from: 'miya' | 'staff'; text: string; time: string; buttons?: string[] }
  | { id: string; from: 'staff'; photo: true; caption: string; time: string };

/** The conversation mirrors real Mizan flows: morning brief, proof photo, follow-up. */
const CONVERSATION: Bubble[] = [
  {
    id: 'brief',
    from: 'miya',
    time: '08:58',
    text: 'Good morning Amina ☀️ Your shift starts at 9:00. Today:\n1. Opening checklist\n2. Fridge temperatures\n3. Vegetable delivery',
    buttons: ['Start checklist', 'Pending tasks'],
  },
  { id: 'proof', from: 'staff', photo: true, caption: 'Fridge 2: 3°C', time: '09:14' },
  {
    id: 'thanks',
    from: 'miya',
    time: '09:14',
    text: '✅ Fridge temperatures marked done at 09:14 with your photo. 2 tasks left.',
  },
  {
    id: 'delivery',
    from: 'miya',
    time: '10:30',
    text: 'The vegetable delivery is due now. Did it arrive complete?',
    buttons: ['Yes, complete', 'Something is missing'],
  },
];

const STEP_MS = 1900;

export function MiyaPhone() {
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
    <div className="mz-phone" role="img" aria-label="Miya sending a staff member their morning brief on WhatsApp, receiving a photo as proof and following up on a delivery">
      <div className="mz-phone__frame">
        <div className="mz-phone__notch" aria-hidden />
        <div className="mz-phone__header">
          <img src="/logo.png" alt="" className="mz-phone__avatar" width={34} height={34} />
          <div>
            <p className="mz-phone__name">Miya · Café Atlas</p>
            <p className="mz-phone__status">online</p>
          </div>
        </div>
        <div className="mz-phone__chat" aria-hidden>
          <p className="mz-phone__day">Today</p>
          <AnimatePresence initial={false}>
            {visible.map((b) => (
              <motion.div
                key={b.id}
                layout
                initial={{ opacity: 0, y: 14, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className={`mz-bubble mz-bubble--${b.from}`}
              >
                {'photo' in b ? (
                  <>
                    <div className="mz-bubble__photo">
                      <Camera size={18} aria-hidden />
                      <span>
                        <MapPin size={11} aria-hidden /> Café Atlas · live photo
                      </span>
                    </div>
                    <p className="mz-bubble__text">{b.caption}</p>
                  </>
                ) : (
                  <p className="mz-bubble__text">{b.text}</p>
                )}
                <span className="mz-bubble__time">
                  {b.time}
                  {b.from === 'staff' && <CheckCheck size={13} aria-hidden />}
                </span>
                {'buttons' in b && b.buttons && (
                  <div className="mz-bubble__buttons">
                    {b.buttons.map((label) => (
                      <span key={label}>{label}</span>
                    ))}
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        <div className="mz-phone__composer" aria-hidden>
          <span>Message</span>
        </div>
      </div>
    </div>
  );
}
