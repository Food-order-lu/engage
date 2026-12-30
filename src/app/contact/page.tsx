import Form from '@/components/Form';
import { Page } from '@/components/Sections';
import { site } from '@/lib/site';

export const metadata = {
  title: 'Contact | Engage',
  description: 'Parlez-nous de votre projet de campagne en face à face au Luxembourg.',
};

export default function ContactPage() {
  return (
    <Page current="/contact" title="Parlons de votre projet" intro="Dites-nous qui vous voulez rencontrer et ce que vous voulez leur dire.">
      <section className="band first">
        <div className="wrap split">
          <dl className="coords">
            <div><dt>E-mail</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div>
            <div><dt>Téléphone</dt><dd><a href={site.phoneHref}>{site.phone}</a></dd></div>
            <div><dt>Adresse</dt><dd>{site.street}<br />{site.city}</dd></div>
          </dl>
          <Form kind="contact" button="Envoyer le message">
            <label htmlFor="c-name">Nom<input id="c-name" name="Nom" autoComplete="name" required maxLength={200} /></label>
            <label htmlFor="c-org">Organisation<input id="c-org" name="Organisation" autoComplete="organization" maxLength={200} /></label>
            <label htmlFor="c-mail">E-mail<input id="c-mail" name="E-mail" type="email" autoComplete="email" required maxLength={200} /></label>
            <label htmlFor="c-phone">Téléphone<input id="c-phone" name="Téléphone" type="tel" autoComplete="tel" maxLength={200} /></label>
            <label className="full" htmlFor="c-kind">Vous êtes
              <select id="c-kind" name="Profil"><option>Une association ou une ONG</option><option>Une entreprise</option><option>Une institution</option><option>Autre</option></select>
            </label>
            <label className="full" htmlFor="c-msg">Votre projet<textarea id="c-msg" name="Message" rows={5} required maxLength={5000} /></label>
          </Form>
        </div>
      </section>
    </Page>
  );
}
