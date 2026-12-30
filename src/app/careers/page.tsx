import Form from '@/components/Form';
import { Page } from '@/components/Sections';
import { day } from '@/lib/site';

export const metadata = {
  title: 'Carrières | Engage',
  description: 'Engage recrute des ambassadeurs de terrain au Luxembourg. Formation assurée, sans expérience exigée.',
};

const offer = ['Un salaire fixe et des primes', 'Des jours de travail à choisir, compatibles avec des études', 'Une formation complète avant la première mission', 'Un encadrant présent sur le terrain', 'Des possibilités d’évolution'];
const profile = ['Une aisance dans l’échange', 'Le respect de chaque réponse, y compris un refus', 'L’honnêteté dans la présentation d’une cause ou d’une offre', 'Le français et, idéalement, une autre langue'];

export default function CareersPage() {
  return (
    <Page current="/careers" title="Rejoignez une équipe de terrain" intro="Nous recrutons des ambassadeurs au Luxembourg. Aucune expérience n’est exigée : la formation est assurée.">
      <section className="band first">
        <div className="wrap duo">
          <div className="card" data-in><h2>Ce que nous proposons</h2><ul className="list">{offer.map((o) => <li key={o}>{o}</li>)}</ul></div>
          <div className="card" data-in><h2>Ce que nous attendons</h2><ul className="list">{profile.map((o) => <li key={o}>{o}</li>)}</ul></div>
        </div>
      </section>
      <section className="band soft">
        <div className="wrap split">
          <h2 data-in>Une journée sur le terrain</h2>
          <ol className="day">{day.map((d) => <li key={d.time} data-in><time>{d.time}</time><div><h3>{d.title}</h3><p>{d.text}</p></div></li>)}</ol>
        </div>
      </section>
      <section className="band">
        <div className="wrap split">
          <div data-in><h2>Postuler</h2><p>Présentez-vous en quelques lignes. Le CV est facultatif.</p></div>
          <Form kind="candidature" button="Envoyer ma candidature">
            <label htmlFor="job-first">Prénom<input id="job-first" name="Prénom" autoComplete="given-name" required maxLength={200} /></label>
            <label htmlFor="job-last">Nom<input id="job-last" name="Nom" autoComplete="family-name" required maxLength={200} /></label>
            <label htmlFor="job-mail">E-mail<input id="job-mail" name="E-mail" type="email" autoComplete="email" required maxLength={200} /></label>
            <label htmlFor="job-phone">Téléphone<input id="job-phone" name="Téléphone" type="tel" autoComplete="tel" required maxLength={200} /></label>
            <label className="full" htmlFor="job-langs">Langues parlées<input id="job-langs" name="Langues" maxLength={200} /></label>
            <label className="full" htmlFor="job-msg">Votre motivation<textarea id="job-msg" name="Message" rows={4} maxLength={5000} /></label>
            <label className="full file" htmlFor="job-cv">CV<span data-file>Choisir un fichier PDF (4 Mo maximum)</span><input id="job-cv" name="CV" type="file" accept="application/pdf,.pdf" /></label>
          </Form>
        </div>
      </section>
    </Page>
  );
}
