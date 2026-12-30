import { Page } from '@/components/Sections';
import { site } from '@/lib/site';

export const metadata = { title: 'Mentions légales | Engage', robots: { index: false } };

const Todo = () => <mark>À compléter</mark>;

export default function LegalPage() {
  return (
    <Page title="Mentions légales">
      <section className="band first">
        <div className="wrap text">
          <h2>Éditeur du site</h2>
          <dl>
            <div><dt>Nom commercial</dt><dd>Engage</dd></div>
            <div><dt>Dénomination et forme juridique</dt><dd><Todo /></dd></div>
            <div><dt>Siège social</dt><dd><Todo /></dd></div>
            <div><dt>Numéro RCS</dt><dd><Todo /></dd></div>
            <div><dt>Numéro de TVA</dt><dd><Todo /></dd></div>
            <div><dt>Autorisation d’établissement</dt><dd><Todo /></dd></div>
            <div><dt>Contact</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a><br />{site.phone}</dd></div>
          </dl>
          <h2>Hébergement</h2>
          <p>Le site est hébergé par Vercel Inc., États-Unis (vercel.com).</p>
          <h2>Contenus</h2>
          <p>Les textes, les dessins et le logo de ce site appartiennent à Engage. Leur reproduction demande un accord écrit. Les contours de la carte proviennent de Statbel et de Natural Earth.</p>
        </div>
      </section>
    </Page>
  );
}
