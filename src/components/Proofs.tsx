import { mapHeight, mapPaths, towns } from '@/lib/map';
import { greetings, zones } from '@/lib/site';

export default function Proofs() {
  return (
    <section className="band">
      <div className="wrap">
        <h2 data-in>Un cadre clair, un terrain que nous connaissons</h2>
        <div className="bento">
          <article className="card map" data-tabs data-in>
            <div>
              <h3>Du Luxembourg à la Wallonie</h3>
              <div className="picks">
                {zones.map((z, i) => <button key={z.id} type="button" data-tab={z.id} aria-pressed={i === 0}>{z.name}</button>)}
              </div>
              <div aria-live="polite">
                {zones.map((z, i) => <p key={z.id} data-panel={z.id} hidden={i !== 0}><strong>{z.state}</strong>{z.text}</p>)}
              </div>
            </div>
            <svg viewBox={`-4 -4 612 ${mapHeight + 8}`} role="img" aria-label="Carte de la Belgique et du Luxembourg avec nos zones de terrain.">
              <path d={mapPaths.be} className="out" />
              {zones.map((z, i) => <path key={z.id} d={mapPaths[z.id]} data-tab={z.id} aria-pressed={i === 0} />)}
              {towns.map((t) => {
                const left = t.name === 'Arlon';
                return <g key={t.name} transform={`translate(${t.x} ${t.y})`}><circle r="3.5" /><text x={left ? -9 : 0} y={left ? 5 : -10} textAnchor={left ? 'end' : 'middle'}>{t.name}</text></g>;
              })}
            </svg>
          </article>
          <article className="card frame" data-in>
            <h3>Prévu pour chaque campagne de dons</h3>
            <dl>
              <div><dt>Données personnelles</dt><dd>Un contrat dédié fixe le rôle de chacun, selon le RGPD.</dd></div>
              <div><dt>Signature électronique</dt><dd>Le mandat est signé sur tablette, selon le règlement européen eIDAS.</dd></div>
              <div><dt>Éthique</dt><dd>La charte RE-EF est notre référence pour les dons en Belgique.</dd></div>
            </dl>
          </article>
          <article className="card reply" data-in>
            <strong>24 à 48 h</strong>
            <p>C’est le délai dans lequel vous recevez un compte rendu écrit après une plainte.</p>
          </article>
          <article className="card langs" data-in>
            <h3>Une équipe, cinq langues</h3>
            <ul>{greetings.map((g) => <li key={g.code}><b lang={g.code}>{g.hello}</b><span>{g.lang}</span></li>)}</ul>
          </article>
        </div>
      </div>
    </section>
  );
}
