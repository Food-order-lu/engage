import { Closing, Page, Track } from '@/components/Sections';
import Places from '@/components/Places';
import { audiences, complaints, steps } from '@/lib/site';

export const metadata = {
  title: 'Services | Engage',
  description: 'Porte-à-porte, événements, rue et prospection terrain pour les associations, les entreprises et les institutions au Luxembourg.',
};

export default function ServicesPage() {
  return (
    <Page current="/services" title="Des équipes formées à votre message" intro="Porte-à-porte, événements, rue ou visite de commerces : nous choisissons l’approche selon le public que vous voulez rencontrer.">
      <section className="band">
        <div className="wrap offers">
          {audiences.map((a) => (
            <article key={a.title}>
              <div><h2>{a.title}</h2><p>{a.text}</p></div>
              <ul>{a.offers.map((o) => <li key={o}>{o}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>
      <Places />
      <section className="band steps">
        <div className="wrap"><h2>Comment se déroule une campagne</h2><Track items={steps} /></div>
      </section>
      <section className="band">
        <div className="wrap">
          <div className="lead">
            <h2>Et si quelqu’un se plaint ?</h2>
            <p>Aucune équipe n’est à l’abri d’un malentendu. La différence se fait dans la réponse, et chaque heure compte.</p>
          </div>
          <Track items={complaints} />
        </div>
      </section>
      <Closing />
    </Page>
  );
}
