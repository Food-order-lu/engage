import Form, { Field } from '@/components/Form';
import { Page } from '@/components/Sections';
import { site } from '@/lib/site';

export const metadata = {
  title: 'Contact | Engage',
  description: 'Parlez-nous de votre projet de campagne en face à face au Luxembourg.',
};

export default function ContactPage() {
  return (
    <Page current="/contact" title="Parlons de votre projet" intro="Dites-nous qui vous voulez rencontrer et ce que vous voulez leur dire.">
      <section className="band">
        <div className="wrap split">
          <dl className="coords">
            <div><dt>E-mail</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div>
            <div><dt>Téléphone</dt><dd><a href={site.phoneHref}>{site.phone}</a></dd></div>
            <div><dt>Adresse</dt><dd>{site.street}<br />{site.city}</dd></div>
          </dl>
          <Form kind="contact" button="Envoyer le message">
            <Field id="c-name" label="Nom" name="Nom" autoComplete="name" required />
            <Field id="c-org" label="Organisation" name="Organisation" autoComplete="organization" />
            <Field id="c-mail" label="E-mail" name="E-mail" type="email" autoComplete="email" required />
            <Field id="c-phone" label="Téléphone" name="Téléphone" type="tel" autoComplete="tel" />
            <fieldset className="full"><legend>Vous êtes</legend><div className="pills">
              {['Association ou ONG', 'Entreprise', 'Institution', 'Autre'].map((v, i) => <label key={v}><input type="radio" name="Profil" value={v} defaultChecked={i === 0} /><span>{v}</span></label>)}
            </div></fieldset>
            <Field id="c-msg" label="Votre projet" name="Message" rows={5} wide required />
          </Form>
        </div>
      </section>
    </Page>
  );
}
