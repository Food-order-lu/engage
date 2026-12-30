import Form, { Field } from '@/components/Form';
import { Page } from '@/components/Sections';
import { day, greetings } from '@/lib/site';

export const metadata = {
  title: 'Carrières | Engage',
  description: 'Engage recrute des ambassadeurs de terrain au Luxembourg. Formation assurée, sans expérience exigée.',
};

const offer = ['Un salaire fixe et des primes', 'Des jours de travail à choisir, compatibles avec des études', 'Une formation complète avant la première mission', 'Un encadrant présent sur le terrain', 'Des possibilités d’évolution'];
const profile = ['Une aisance dans l’échange', 'Le respect de chaque réponse, y compris un refus', 'L’honnêteté dans la présentation d’une cause ou d’une offre', 'Le français et, idéalement, une autre langue'];

export default function CareersPage() {
  return (
    <Page current="/careers" title="Rejoignez une équipe de terrain" intro="Nous recrutons des ambassadeurs au Luxembourg. Aucune expérience n’est exigée : la formation est assurée.">
      <section className="band">
        <div className="wrap duo">
          <div className="card" data-spot data-in><h2>Ce que nous proposons</h2><ul className="list">{offer.map((o) => <li key={o}>{o}</li>)}</ul></div>
          <div className="card" data-spot data-in><h2>Ce que nous attendons</h2><ul className="list">{profile.map((o) => <li key={o}>{o}</li>)}</ul></div>
        </div>
      </section>
      <section className="band soft">
        <div className="wrap split">
          <h2 data-title>Une journée sur le terrain</h2>
          <ol className="day">{day.map((d) => <li key={d.time} data-in><time>{d.time}</time><div><h3>{d.title}</h3><p>{d.text}</p></div></li>)}</ol>
        </div>
      </section>
      <section className="band">
        <div className="wrap split">
          <div data-in><h2 data-title>Postuler</h2><p>Présentez-vous en quelques lignes. Le CV est facultatif.</p></div>
          <Form kind="candidature" button="Envoyer ma candidature">
            <Field id="job-first" label="Prénom" name="Prénom" autoComplete="given-name" required />
            <Field id="job-last" label="Nom" name="Nom" autoComplete="family-name" required />
            <Field id="job-mail" label="E-mail" name="E-mail" type="email" autoComplete="email" required />
            <Field id="job-phone" label="Téléphone" name="Téléphone" type="tel" autoComplete="tel" required />
            <fieldset className="full"><legend>Langues parlées <small>(facultatif)</small></legend><div className="pills">
              {greetings.map((g) => <label key={g.code}><input type="checkbox" name="Langues" value={g.lang} /><span>{g.lang}</span></label>)}
            </div></fieldset>
            <Field id="job-msg" label="Votre motivation" name="Message" rows={4} wide />
            <div className="field full">
              <span className="name">CV <small>(facultatif)</small></span>
              <label className="drop" data-drop>
                <input id="job-cv" name="CV" type="file" accept="application/pdf,.pdf" aria-label="Ajouter un CV en PDF" aria-describedby="job-cv-error" />
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 16V5M7.5 9.5 12 5l4.5 4.5M5 19h14" /></svg>
                <span data-file>Déposez votre CV ici ou <u>choisissez un fichier</u></span>
                <small>PDF, 4 Mo maximum</small>
              </label>
              <button className="remove" type="button" data-remove hidden>Retirer le fichier</button>
              <p className="error" id="job-cv-error" data-error hidden />
            </div>
          </Form>
        </div>
      </section>
    </Page>
  );
}
