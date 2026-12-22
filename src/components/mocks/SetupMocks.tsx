import { Check, UtensilsCrossed, Store, Hotel, Coffee, CheckCheck, Upload } from 'lucide-react';

function Window({ step, children }: { step: string; children: React.ReactNode }) {
  return (
    <div className="sm-win">
      <div className="sm-win__bar" aria-hidden>
        <i />
        <i />
        <i />
        <span>Setup · step {step} of 3</span>
      </div>
      <div className="sm-win__body">{children}</div>
    </div>
  );
}

export function SetupBusiness() {
  const types = [
    { Icon: UtensilsCrossed, label: 'Restaurant', on: true },
    { Icon: Coffee, label: 'Café', on: false },
    { Icon: Hotel, label: 'Hotel', on: false },
    { Icon: Store, label: 'Retail', on: false },
  ];
  return (
    <Window step="1">
      <p className="sm-title">What kind of business is this?</p>
      <div className="sm-grid">
        {types.map(({ Icon, label, on }) => (
          <span key={label} className={`sm-type ${on ? 'is-on' : ''}`}>
            <Icon size={16} aria-hidden />
            {label}
            {on && <Check size={12} className="sm-type__check" aria-hidden />}
          </span>
        ))}
      </div>
      <div className="sm-auto">
        <span>Starter automations loaded</span>
        <p>
          <Check size={12} aria-hidden /> Late clock-in alert
        </p>
        <p>
          <Check size={12} aria-hidden /> Low stock → purchase request
        </p>
        <p>
          <Check size={12} aria-hidden /> Shift swap approval
        </p>
      </div>
    </Window>
  );
}

export function SetupModules() {
  const mods = [
    { name: 'Operations & Miya', price: 'Included', on: true, locked: true },
    { name: 'Geolocation clock-in', price: '190 MAD', on: true },
    { name: 'Processes & checklists', price: '190 MAD', on: true },
    { name: 'Scheduling & shifts', price: '190 MAD', on: false },
    { name: 'Procurement & stock', price: '290 MAD', on: false },
  ];
  return (
    <Window step="2">
      <p className="sm-title">What will you run with Mizan?</p>
      <div className="sm-mods">
        {mods.map((m) => (
          <div key={m.name} className={`sm-mod ${m.on ? 'is-on' : ''}`}>
            <span>{m.name}</span>
            <em>{m.price}</em>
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
  const people = [
    { n: 'Amina Berrada', r: 'Manager' },
    { n: 'Youssef El Hassani', r: 'Waiter' },
    { n: 'Karim Alaoui', r: 'Chef' },
    { n: 'Nadia Tazi', r: 'Cashier' },
  ];
  return (
    <Window step="3">
      <p className="sm-title">Invite your team</p>
      <div className="sm-drop">
        <Upload size={14} aria-hidden /> staff.csv · 4 people
      </div>
      <div className="sm-people">
        {people.map((p) => (
          <div key={p.n} className="sm-person">
            <span className="sm-person__av">{p.n.split(' ').map((s) => s[0]).join('').slice(0, 2)}</span>
            <span className="sm-person__name">
              {p.n}
              <em>{p.r}</em>
            </span>
            <span className="sm-person__sent">
              <CheckCheck size={13} aria-hidden /> WhatsApp sent
            </span>
          </div>
        ))}
      </div>
    </Window>
  );
}
