import { Arrow, Day, Page } from '@/components/Sections';
import { site } from '@/lib/site';

export const metadata = {
  title: 'Carrières | Engage',
  description: 'Engage recrute des ambassadeurs de terrain au Luxembourg. Formation assurée, sans expérience demandée.',
};

export default function CareersPage() {
  return (
    <Page current="/careers" title="Vous aimez parler aux gens ?" intro="Nous cherchons des ambassadeurs de terrain. Pas besoin d’expérience ni de CV parfait : nous vous formons.">
      <section className="band">
        <div className="wrap offers">
          <article>
            <div><h2>Ce que vous trouvez chez nous</h2></div>
            <ul>
              <li>Un salaire fixe et des primes</li>
              <li>Des jours de travail à choisir, compatibles avec des études</li>
              <li>Une formation complète avant la première porte</li>
              <li>Un encadrant sur le terrain et un débrief chaque jour</li>
              <li>Une vraie progression pour ceux qui le souhaitent</li>
            </ul>
          </article>
          <article>
            <div><h2>Ce qui compte pour nous</h2></div>
            <ul>
              <li>Aimer parler aux gens, vraiment</li>
              <li>Garder le sourire après un « non »</li>
              <li>Défendre une cause ou une offre avec honnêteté</li>
              <li>Parler français et, idéalement, une autre langue</li>
            </ul>
          </article>
        </div>
      </section>
      <Day />
      <section className="band">
        <div className="wrap contact">
          <div>
            <h2>Postuler</h2>
            <p>Quelques lignes suffisent. Votre message s’ouvre dans votre messagerie : ajoutez-y votre CV si vous en avez un, puis envoyez.</p>
          </div>
          <form data-mail={site.email} data-subject="Candidature">
            <label htmlFor="job-first">Prénom<input id="job-first" name="Prénom" autoComplete="given-name" required /></label>
            <label htmlFor="job-last">Nom<input id="job-last" name="Nom" autoComplete="family-name" required /></label>
            <label htmlFor="job-phone">Téléphone<input id="job-phone" name="Téléphone" type="tel" autoComplete="tel" required /></label>
            <label htmlFor="job-langs">Langues parlées<input id="job-langs" name="Langues" /></label>
            <label className="full" htmlFor="job-msg">Pourquoi ce travail vous intéresse<textarea id="job-msg" name="Message" rows={5} /></label>
            <button className="btn" type="submit">Préparer ma candidature <Arrow /></button>
            <p className="full" role="status" hidden>Votre messagerie s’ouvre avec le message prêt à envoyer. Si rien ne s’ouvre, écrivez à {site.email}.</p>
          </form>
        </div>
      </section>
    </Page>
  );
}
