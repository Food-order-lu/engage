import { Arrow, Page } from '@/components/Sections';
import { site } from '@/lib/site';

export const metadata = {
  title: 'Contact | Engage',
  description: 'Parlez-nous de votre projet de campagne en face à face au Luxembourg.',
};

export default function ContactPage() {
  return (
    <Page current="/contact" title="Parlons de votre projet" intro="Dites-nous qui vous voulez rencontrer et ce que vous voulez leur dire.">
      <section className="band">
        <div className="wrap contact">
          <dl>
            <div><dt>E-mail</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div>
            <div><dt>Téléphone</dt><dd><a href={site.phoneHref}>{site.phone}</a></dd></div>
            <div><dt>Adresse</dt><dd>{site.street}<br />{site.city}</dd></div>
            <div><dt>Réseau</dt><dd><a href={site.linkedin}>Engage sur LinkedIn</a></dd></div>
          </dl>
          <form data-mail={site.email} data-subject="Projet de campagne">
            <label htmlFor="c-name">Nom<input id="c-name" name="Nom" autoComplete="name" required /></label>
            <label htmlFor="c-org">Organisation<input id="c-org" name="Organisation" autoComplete="organization" /></label>
            <label htmlFor="c-phone">Téléphone<input id="c-phone" name="Téléphone" type="tel" autoComplete="tel" /></label>
            <label htmlFor="c-kind">Vous êtes
              <select id="c-kind" name="Profil"><option>Une association ou une ONG</option><option>Une entreprise</option><option>Une institution</option><option>Autre</option></select>
            </label>
            <label className="full" htmlFor="c-msg">Votre projet<textarea id="c-msg" name="Message" rows={6} required /></label>
            <button className="btn" type="submit">Préparer mon message <Arrow /></button>
            <p className="full" role="status" hidden>Votre messagerie s’ouvre avec le message prêt à envoyer. Si rien ne s’ouvre, écrivez à {site.email}.</p>
          </form>
        </div>
      </section>
    </Page>
  );
}
