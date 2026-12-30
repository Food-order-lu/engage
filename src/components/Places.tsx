import { greetings } from '@/lib/site';

/* Grille éditoriale : la typographie tient lieu d'image. */
export default function Places() {
  return (
    <section className="band">
      <div className="wrap">
        <h2 data-title>Nous rencontrons votre public là où il est</h2>
        <div className="mosaic">
          <article className="card doors" data-spot data-in>
            <div><h3>Porte-<br />à-porte</h3><p>Nous allons chez les habitants, quartier par quartier, et prenons le temps d’expliquer.</p></div>
            <div className="clock" data-clock>
              <p><i /><span data-clock-text>Créneau habituel : 14 h à 20 h</span></p>
              <div className="hours" aria-hidden="true"><b /><u data-clock-now hidden /></div>
              <div className="ticks" aria-hidden="true"><span>8 h</span><span>14 h</span><span>20 h</span></div>
            </div>
          </article>
          <article className="card" data-spot data-in>
            <h3>Événements</h3>
            <p>Nous tenons votre stand sur les marchés, les fêtes et les salons.</p>
          </article>
          <article className="card street-cell" data-spot data-in>
            <h3>Rue</h3>
            <p>Nous engageons la conversation dans les lieux de passage, une personne à la fois.</p>
            <div className="crowd" aria-hidden="true">{Array.from({ length: 36 }, (_, i) => <i key={i} />)}</div>
          </article>
          <article className="card hello" data-spot data-tabs data-in>
            <div className="word" aria-live="polite">{greetings.map((g, i) => <p key={g.code} data-panel={g.code} hidden={i !== 0} lang={g.code}><span>{g.hello}</span></p>)}</div>
            <div>
              <p>Une équipe, cinq langues. Chaque personne est abordée dans la sienne.</p>
              <div className="tongues">{greetings.map((g, i) => <button key={g.code} type="button" data-tab={g.code} aria-pressed={i === 0}>{g.lang}</button>)}</div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
