import { Mic, Package, Wrench, FileText, CalendarCheck, ArrowRight, CheckCheck } from 'lucide-react';

type Route = {
  who: string;
  role: string;
  lang: string;
  message?: string;
  voice?: string;
  rtl?: boolean;
  dest: string;
  result: string;
  color: string;
  Icon: typeof Package;
};

const ROUTES: Route[] = [
  {
    who: 'Karim',
    role: 'Chef',
    lang: 'Voice · Darija',
    voice: '0:12',
    dest: 'Inventory & orders',
    result: 'Fries running low. Reorder drafted for approval.',
    color: '#0ea5a4',
    Icon: Package,
  },
  {
    who: 'Sarah',
    role: 'Server',
    lang: 'French',
    message: 'Le système de réservation est bloqué',
    dest: 'Maintenance & IT',
    result: 'Reservation system down. Youssef assigned, due in 30 min.',
    color: '#ef4444',
    Icon: Wrench,
  },
  {
    who: 'Amine',
    role: 'Host',
    lang: 'English',
    message: 'Need my last 3 payslips please',
    dest: 'HR & payroll',
    result: '3 payslips sent to Amine on WhatsApp.',
    color: '#7c3aed',
    Icon: FileText,
  },
  {
    who: 'Salma',
    role: 'Runner',
    lang: 'Arabic',
    message: 'أحتاج إجازة يومين الأسبوع المقبل',
    rtl: true,
    dest: 'Time off & approvals',
    result: '2 days off requested. Sent to her manager to approve.',
    color: '#f59e0b',
    Icon: CalendarCheck,
  },
];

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
      <div className={`rf-msg__bubble ${r.rtl ? 'is-rtl' : ''}`} dir={r.rtl ? 'rtl' : undefined}>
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
      <em className="rf-dest__tag">Routed by Miya</em>
    </div>
  );
}

/** Staff messages in any language or voice, routed by Miya to the right team and system. */
export function RoutingFlow() {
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
          {ROUTES.map((r, i) => (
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
        {ROUTES.map((r, i) => (
          <div key={`m${r.who}`} className="rf-slot rf-slot--left" style={{ top: `${(ROW_Y[i] / H) * 100}%` }}>
            <Message r={r} />
          </div>
        ))}
        <div className="rf-hub" style={{ left: `${(HUB.x / W) * 100}%`, top: `${(HUB.y / H) * 100}%` }}>
          <img src="/logo-96.png" alt="" width={46} height={46} />
          <strong>Miya</strong>
          <span>Understands, routes, follows up</span>
          <em>EN · FR · AR · Darija · Voice</em>
        </div>
        {ROUTES.map((r, i) => (
          <div key={`d${r.who}`} className="rf-slot rf-slot--right" style={{ top: `${(ROW_Y[i] / H) * 100}%` }}>
            <Dest r={r} i={i} />
          </div>
        ))}
      </div>

      {/* Mobile: message → destination pairs */}
      <ol className="rf-list">
        {ROUTES.map((r, i) => (
          <li key={r.who}>
            <Message r={r} />
            <span className="rf-list__arrow" aria-hidden>
              <ArrowRight size={16} /> Miya
            </span>
            <Dest r={r} i={i} />
          </li>
        ))}
      </ol>
    </div>
  );
}
