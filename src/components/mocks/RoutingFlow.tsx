import { dirOf, useT, type Dict } from '../../i18n';
import { Mic, Package, Wrench, FileText, CalendarCheck, ArrowRight, CheckCheck } from 'lucide-react';

/** How each message arrives and which system it goes to; the words are in the translations. */
const LOOKS = [
  { voice: '0:12', color: '#0ea5a4', Icon: Package },
  { message: 'Le système de réservation est bloqué', of: 'fr', color: '#ef4444', Icon: Wrench },
  { message: 'Need my last 3 payslips please', of: 'en', color: '#7c3aed', Icon: FileText },
  { message: 'أحتاج إجازة يومين الأسبوع المقبل', of: 'ar', color: '#f59e0b', Icon: CalendarCheck },
];
type Look = { voice?: string; message?: string; of?: string; color: string; Icon: typeof Package };
type Route = Look & Dict['routing']['list'][number];

const W = 1200;
const H = 560;
const ROW_Y = [80, 213, 347, 480];
const LEFT_X = 330;
const RIGHT_X = 870;
const HUB = { x: 600, y: 280 };

function leftPath(y: number) {
  return `M ${LEFT_X} ${y} C ${LEFT_X + 140} ${y}, ${HUB.x - 190} ${HUB.y}, ${HUB.x - 78} ${HUB.y}`;
}
function rightPath(y: number) {
  return `M ${HUB.x + 78} ${HUB.y} C ${HUB.x + 190} ${HUB.y}, ${RIGHT_X - 140} ${y}, ${RIGHT_X} ${y}`;
}

function Message({ r }: { r: Route }) {
  return (
    <div className="rf-msg">
      <div className="rf-msg__head">
        <span className="rf-msg__av" style={{ background: r.color }}>
          {r.who[0]}
        </span>
        <span>
          <strong>{r.who}</strong> · {r.role}
        </span>
        <em>{r.lang}</em>
      </div>
      <div className={`rf-msg__bubble ${r.of === 'ar' ? 'is-rtl' : ''}`} lang={r.of} dir={r.of && dirOf(r.of)}>
        {r.voice ? (
          <span className="rf-msg__voice">
            <Mic size={13} aria-hidden />
            <span className="rf-msg__wave" aria-hidden>
              {[6, 10, 14, 8, 12, 16, 9, 13, 7, 11, 15, 8, 5].map((h, i) => (
                <i key={i} style={{ height: h }} />
              ))}
            </span>
            {r.voice}
          </span>
        ) : (
          r.message
        )}
        <CheckCheck size={12} className="rf-msg__tick" aria-hidden />
      </div>
    </div>
  );
}

function Dest({ r, i }: { r: Route; i: number }) {
  const t = useT().routing;
  const Icon = r.Icon;
  return (
    <div className="rf-dest" style={{ ['--rf-color' as string]: r.color, ['--rf-i' as string]: i }}>
      <span className="rf-dest__icon">
        <Icon size={17} aria-hidden />
      </span>
      <div>
        <strong>{r.dest}</strong>
        <span>{r.result}</span>
      </div>
      <em className="rf-dest__tag">{t.tag}</em>
    </div>
  );
}

/** Staff messages in any language or voice, routed by Miya to the right team and system. */
export function RoutingFlow() {
  const t = useT().routing;
  const miya = useT().loop.names.miya;
  const routes: Route[] = t.list.map((r, i) => ({ ...r, ...LOOKS[i] }));
  return (
    <div className="rf">
      {/* Desktop: one canvas with animated paths */}
      <div className="rf-canvas" aria-hidden>
        <svg viewBox={`0 0 ${W} ${H}`} className="rf-svg" preserveAspectRatio="none">
          <defs>
            <radialGradient id="rfHub" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#00d98f" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#00d98f" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx={HUB.x} cy={HUB.y} r="150" fill="url(#rfHub)" />
          {routes.map((r, i) => (
            <g key={r.who}>
              <path id={`rfl${i}`} d={leftPath(ROW_Y[i])} className="rf-line" />
              <path id={`rfr${i}`} d={rightPath(ROW_Y[i])} className="rf-line" style={{ stroke: r.color }} />
              <circle r="5" className="rf-dot" opacity="0" style={{ fill: r.color }}>
                <animateMotion dur="8s" begin={`${i * 2}s`} repeatCount="indefinite" keyPoints="0;1;1" keyTimes="0;0.12;1" calcMode="linear">
                  <mpath href={`#rfl${i}`} />
                </animateMotion>
                <animate attributeName="opacity" dur="8s" begin={`${i * 2}s`} repeatCount="indefinite" values="1;1;0;0" keyTimes="0;0.12;0.13;1" />
              </circle>
              <circle r="5" className="rf-dot" opacity="0" style={{ fill: r.color }}>
                <animateMotion dur="8s" begin={`${i * 2}s`} repeatCount="indefinite" keyPoints="0;0;1;1" keyTimes="0;0.14;0.26;1" calcMode="linear">
                  <mpath href={`#rfr${i}`} />
                </animateMotion>
                <animate attributeName="opacity" dur="8s" begin={`${i * 2}s`} repeatCount="indefinite" values="0;0;1;1;0;0" keyTimes="0;0.139;0.14;0.26;0.27;1" />
              </circle>
            </g>
          ))}
        </svg>
        {routes.map((r, i) => (
          <div key={`m${r.who}`} className="rf-slot rf-slot--left" style={{ top: `${(ROW_Y[i] / H) * 100}%` }}>
            <Message r={r} />
          </div>
        ))}
        <div className="rf-hub" style={{ left: `${(HUB.x / W) * 100}%`, top: `${(HUB.y / H) * 100}%` }}>
          <img src="/logo-96.png" alt="" width={46} height={46} />
          <strong>{miya}</strong>
          <span>{t.hub}</span>
          <em>{t.langs}</em>
        </div>
        {routes.map((r, i) => (
          <div key={`d${r.who}`} className="rf-slot rf-slot--right" style={{ top: `${(ROW_Y[i] / H) * 100}%` }}>
            <Dest r={r} i={i} />
          </div>
        ))}
      </div>

      {/* Mobile: message → destination pairs */}
      <ol className="rf-list">
        {routes.map((r, i) => (
          <li key={r.who}>
            <Message r={r} />
            <span className="rf-list__arrow" aria-hidden>
              <ArrowRight size={16} /> {miya}
            </span>
            <Dest r={r} i={i} />
          </li>
        ))}
      </ol>
    </div>
  );
}
