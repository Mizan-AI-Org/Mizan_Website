import { useT } from '../../i18n';
import { Check, UtensilsCrossed, Store, Hotel, Coffee, CheckCheck, Upload } from 'lucide-react';

function Window({ step, children }: { step: string; children: React.ReactNode }) {
  const t = useT().setup;
  return (
    <div className="sm-win">
      <div className="sm-win__bar" aria-hidden>
        <i />
        <i />
        <i />
        <span>{t.step(step)}</span>
      </div>
      <div className="sm-win__body">{children}</div>
    </div>
  );
}

export function SetupBusiness() {
  const t = useT().setup;
  const icons = [UtensilsCrossed, Coffee, Hotel, Store];
  return (
    <Window step="1">
      <p className="sm-title">{t.q1}</p>
      <div className="sm-grid">
        {t.types.map((label, i) => {
          const Icon = icons[i];
          return (
            <span key={label} className={`sm-type ${i === 0 ? 'is-on' : ''}`}>
              <Icon size={16} aria-hidden />
              {label}
              {i === 0 && <Check size={12} className="sm-type__check" aria-hidden />}
            </span>
          );
        })}
      </div>
      <div className="sm-auto">
        <span>{t.loaded}</span>
        {t.autos.map((a) => (
          <p key={a}>
            <Check size={12} aria-hidden /> {a}
          </p>
        ))}
      </div>
    </Window>
  );
}

export function SetupModules() {
  const { setup: t, common } = useT();
  const mods = [
    { price: '', on: true },
    { price: 190, on: true },
    { price: 190, on: true },
    { price: 190, on: false },
    { price: 290, on: false },
  ];
  return (
    <Window step="2">
      <p className="sm-title">{t.q2}</p>
      <div className="sm-mods">
        {mods.map((m, i) => (
          <div key={t.modules[i]} className={`sm-mod ${m.on ? 'is-on' : ''}`}>
            <span>{t.modules[i]}</span>
            <em>{m.price ? `${m.price} ${common.currency}` : t.included}</em>
            <span className="sm-toggle" aria-hidden>
              <i />
            </span>
          </div>
        ))}
      </div>
    </Window>
  );
}

export function SetupTeam() {
  const t = useT().setup;
  return (
    <Window step="3">
      <p className="sm-title">{t.q3}</p>
      <div className="sm-drop">
        <Upload size={14} aria-hidden /> {t.file}
      </div>
      <div className="sm-people">
        {t.people.map((p) => (
          <div key={p.n} className="sm-person">
            <span className="sm-person__av">{p.av}</span>
            <span className="sm-person__name">
              {p.n}
              <em>{p.r}</em>
            </span>
            <span className="sm-person__sent">
              <CheckCheck size={13} aria-hidden /> {t.sent}
            </span>
          </div>
        ))}
      </div>
    </Window>
  );
}
