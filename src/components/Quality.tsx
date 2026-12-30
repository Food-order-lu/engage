import type { CSSProperties } from 'react';

/* Exemple fictif : la moyenne (90) dépasse le seuil alors qu'une personne est très en dessous. */
const LIMIT = 85;
const team = [
  { score: 94, ok: 17, calls: 18 }, { score: 92, ok: 15, calls: 16 }, { score: 96, ok: 20, calls: 21 }, { score: 91, ok: 14, calls: 15 }, { score: 95, ok: 18, calls: 19 },
  { score: 93, ok: 16, calls: 17 }, { score: 61, ok: 11, calls: 18 }, { score: 97, ok: 19, calls: 19 }, { score: 90, ok: 13, calls: 14 }, { score: 92, ok: 17, calls: 18 },
];
const average = Math.round(team.reduce((n, p) => n + p.score, 0) / team.length);
const first = team.findIndex((p) => p.score < LIMIT);

export default function Quality() {
  return (
    <section className="band soft">
      <div className="wrap">
        <div className="lead">
          <h2 data-title>Une bonne moyenne d’équipe peut cacher un vrai problème</h2>
          <p data-in>C’est pourquoi nous suivons chaque recruteur individuellement, avec des écoutes notées sur le terrain et un point chaque semaine.</p>
        </div>
        <div className="card board" data-tabs data-in>
          <div className="chart">
            <div className="sum"><p>Moyenne de l’équipe</p><strong>{average}<small>/100</small></strong><p>Au-dessus du seuil de {LIMIT}. Tout semble aller bien.</p></div>
            <div className="bars" style={{ '--limit': LIMIT } as CSSProperties}>
              {team.map((p, i) => (
                <button key={i} type="button" data-tab={i} aria-pressed={i === first} aria-label={`Recruteur ${i + 1}, note ${p.score} sur 100`} className={p.score < LIMIT ? 'low' : undefined} style={{ '--v': p.score } as CSSProperties}>
                  <b>{p.score}</b><i /><span>{i + 1}</span>
                </button>
              ))}
              <em>Seuil {LIMIT}</em>
            </div>
          </div>
          <div className="detail" aria-live="polite">
            {team.map((p, i) => {
              const low = p.score < LIMIT;
              return (
                <div key={i} data-panel={i} hidden={i !== first}>
                  <h3>Recruteur {i + 1}</h3>
                  <p className={low ? 'state low' : 'state'}>{low ? 'Écart détecté' : 'Dans l’objectif'}</p>
                  <dl>
                    <div><dt>Écoute sur le terrain</dt><dd>{p.score} / 100</dd></div>
                    <div><dt>Appels de bienvenue confirmés</dt><dd>{p.ok} sur {p.calls}</dd></div>
                  </dl>
                  <p>{low ? 'Accompagnement immédiat sur le terrain, puis nouvelle écoute sous 48 heures.' : 'Point individuel et prochaine écoute prévus la semaine suivante.'}</p>
                </div>
              );
            })}
          </div>
          <p className="note">Exemple fictif. Survolez ou touchez un recruteur pour voir son suivi.</p>
        </div>
      </div>
    </section>
  );
}
