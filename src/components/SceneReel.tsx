import { useCallback, useEffect, useRef, useState } from 'react';
import { useT, type Dict } from '../i18n';
import { CheckCheck, Mic, Camera, MapPin, CheckCircle2, Play } from 'lucide-react';

type Bubble =
  | { from: 'staff' | 'miya'; text: string; buttons?: string[] }
  | { from: 'staff'; kind: 'photo'; caption: string }
  | { from: 'staff'; kind: 'voice'; length: string }
  | { from: 'staff'; kind: 'location'; caption: string };

type SceneId = keyof Dict['scenes']['list'];
/** `focus` is the horizontal focal point, so the person stays in frame when cropped on phones. */
type Scene = { id: SceneId; focus: string; time: string; kind: 'text' | 'photo' | 'voice' | 'location'; miyaFirst?: boolean };

/** A day with Mizan, from opening to the manager's last approval. Illustrative scenes. */
const SCENES: Scene[] = [
  { id: 'opening', focus: '64%', time: '07:58', kind: 'location' },
  { id: 'kitchen', focus: '38%', time: '08:41', kind: 'photo' },
  { id: 'frontdesk', focus: '50%', time: '11:20', kind: 'text' },
  { id: 'housekeeping', focus: '62%', time: '13:05', kind: 'photo' },
  { id: 'bar', focus: '42%', time: '19:30', kind: 'voice' },
  { id: 'manager', focus: '58%', time: '21:10', kind: 'text', miyaFirst: true },
];

/** The two messages of a scene, in the order they were sent. */
function bubbles(s: Scene, t: Dict['scenes']['list'][SceneId]): Bubble[] {
  const staff: Bubble =
    s.kind === 'text'
      ? { from: 'staff', text: t.staff }
      : s.kind === 'voice'
        ? { from: 'staff', kind: 'voice', length: t.staff }
        : { from: 'staff', kind: s.kind, caption: t.staff };
  const miya: Bubble = { from: 'miya', text: t.miya, buttons: t.button ? [t.button] : undefined };
  return s.miyaFirst ? [miya, staff] : [staff, miya];
}

/** Bar timing; scenes actually advance when their clip ends (with a fallback if it can't play). */
const SCENE_MS = 4900;
const FALLBACK_MS = 7000;

function BubbleView({ b }: { b: Bubble }) {
  const miya = useT().loop.names.miya;
  const mine = b.from === 'staff';
  return (
    <div className={`sr-bubble ${mine ? 'sr-bubble--out' : 'sr-bubble--in'}`}>
      {!mine && <span className="sr-bubble__who">{miya}</span>}
      {'kind' in b && b.kind === 'photo' && (
        <span className="sr-bubble__media">
          <Camera size={14} /> {b.caption}
        </span>
      )}
      {'kind' in b && b.kind === 'location' && (
        <span className="sr-bubble__media">
          <MapPin size={14} /> {b.caption}
        </span>
      )}
      {'kind' in b && b.kind === 'voice' && (
        <span className="sr-bubble__voice">
          <Mic size={14} />
          <i aria-hidden>
            {[5, 9, 13, 7, 11, 15, 9, 6, 12, 8, 14, 10, 6, 9].map((h, k) => (
              <b key={k} style={{ height: h }} />
            ))}
          </i>
          {b.length}
        </span>
      )}
      {'text' in b && <span>{b.text}</span>}
      {'buttons' in b && b.buttons && (
        <span className="sr-bubble__btns">
          {b.buttons.map((x) => (
            <em key={x}>{x}</em>
          ))}
        </span>
      )}
      {mine && <CheckCheck size={13} className="sr-bubble__tick" aria-hidden />}
    </div>
  );
}

export function SceneReel() {
  const [active, setActive] = useState(0);
  const [near, setNear] = useState(false);
  const [inView, setInView] = useState(false);
  const [reduce, setReduce] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    setReduce(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setNear(true);
      setInView(true);
      return;
    }
    const nearIo = new IntersectionObserver(
      ([e]) => e.isIntersecting && setNear(true),
      { rootMargin: '600px 0px' },
    );
    const viewIo = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    nearIo.observe(el);
    viewIo.observe(el);
    return () => {
      nearIo.disconnect();
      viewIo.disconnect();
    };
  }, []);

  // Play only the active scene, only while visible.
  useEffect(() => {
    videoRefs.current.forEach((v, i) => {
      if (!v) return;
      if (i === active && inView && !reduce) {
        v.currentTime = 0;
        v.play().catch(() => {});
      } else {
        v.pause();
      }
    });
  }, [active, inView, reduce]);

  // Advance through the day: when the clip ends, or after a fallback if it can't play.
  const next = useCallback(() => setActive((a) => (a + 1) % SCENES.length), []);
  useEffect(() => {
    if (!inView || reduce) return;
    const t = window.setTimeout(next, FALLBACK_MS);
    return () => window.clearTimeout(t);
  }, [active, inView, reduce, next]);

  const pick = useCallback((i: number) => setActive(i), []);
  const s = SCENES[active];
  const t = useT().scenes;
  const miya = useT().loop.names.miya;
  const words = t.list[s.id];
  const [first, second] = bubbles(s, words);

  return (
    <div className={`sr${reduce ? ' sr--still' : ''}${inView ? ' is-playing' : ''}`} ref={rootRef}>
      <div className="sr-frame">
      <div className="sr-stage">
        {SCENES.map((sc, i) => (
          <video
            key={sc.id}
            ref={(el) => {
              videoRefs.current[i] = el;
            }}
            className={`sr-video${i === active ? ' is-on' : ''}`}
            style={{ objectPosition: `${sc.focus} 50%` }}
            poster={near && Math.abs(i - active) <= 1 ? `/videos/scene-${sc.id}.jpg` : undefined}
            muted
            playsInline
            onEnded={i === active ? next : undefined}
            preload="none"
            aria-hidden
          >
            <source src={`/videos/scene-${sc.id}.webm`} type="video/webm" />
            <source src={`/videos/scene-${sc.id}.mp4`} type="video/mp4" />
          </video>
        ))}
        <div className="sr-shade" aria-hidden />

        <div className="sr-caption" key={`cap-${s.id}-${inView}`}>
          <span className="sr-caption__time">{s.time}</span>
          <strong>{words.role}</strong>
          <span>{words.place}</span>
        </div>

        <span className="sr-note">{t.note}</span>
      </div>
      <div className="sr-panel">
        <div className="sr-chat" key={`chat-${s.id}-${inView}`} aria-live="polite">
          <div className="sr-chat__head">
            <img src="/logo-96.png" alt="" width={22} height={22} />
            <span>
              {miya} <em>{t.on}</em>
            </span>
          </div>
          <div className="sr-chat__body">
            <BubbleView b={first} />
            <BubbleView b={second} />
          </div>
        </div>

        <div className="sr-outcome" key={`out-${s.id}-${inView}`}>
          <CheckCircle2 size={15} />
          <span>{words.outcome}</span>
        </div>

      </div>
      </div>

      <div className="sr-tabs" role="tablist" aria-label={t.tabs}>
        {SCENES.map((sc, i) => (
          <button
            key={sc.id}
            type="button"
            role="tab"
            aria-selected={i === active}
            className={`sr-tab${i === active ? ' is-on' : ''}${i < active ? ' is-past' : ''}`}
            onClick={() => pick(i)}
          >
            <span className="sr-tab__bar">
              <i style={{ animationDuration: `${SCENE_MS}ms` }} />
            </span>
            <span className="sr-tab__thumb" style={near ? { backgroundImage: `url(/videos/scene-${sc.id}-thumb.jpg)` } : undefined}>
              {i !== active && <Play size={12} />}
            </span>
            <span className="sr-tab__text">
              <em>{sc.time}</em>
              {t.list[sc.id].role}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
