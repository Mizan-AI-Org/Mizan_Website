const LOGOS = [
  { file: 'barometre', name: 'Barometre' },
  { file: 'zama-zama', name: 'Zama Zama' },
  { file: 'terra-mia', name: 'Terra Mia Café, Marrakech' },
  { file: 'catanzaro', name: 'Catanzaro Pizza & Grill' },
  { file: 'maison-japy', name: 'Maison Japy' },
  { file: 'rotisserie-de-la-paix', name: 'Rôtisserie de la Paix' },
  { file: 'comptoir-darna', name: 'Comptoir Darna' },
  { file: 'musee-art-culinaire', name: "Musée de l'Art Culinaire Marocain" },
  { file: 'um6p-shbm', name: 'UM6P School of Hospitality Business & Management' },
];

/** Customer logos, scrolling. The list is doubled so the loop is seamless. */
export function LogoMarquee() {
  return (
    <section className="lm" aria-label="Teams using Mizan AI">
      <p className="lm__label">Trusted by restaurants, cafés and hospitality schools across Morocco</p>
      <div className="lm__viewport">
        <ul className="lm__track">
          {[...LOGOS, ...LOGOS].map((l, i) => (
            <li key={`${l.file}-${i}`} aria-hidden={i >= LOGOS.length}>
              <img src={`/images/customers/${l.file}.webp`} alt={i < LOGOS.length ? l.name : ''} loading="lazy" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
