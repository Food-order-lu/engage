import { Closing, Page } from '@/components/Sections';
import { audiences, complaints, report } from '@/lib/site';

export const metadata = {
  title: 'Services | Engage',
  description: 'Porte-à-porte, événements, rue et prospection terrain pour les associations, les entreprises et les institutions au Luxembourg.',
};

export default function ServicesPage() {
  return (
    <Page current="/services" title="Des équipes formées à votre message" intro="Porte-à-porte, événements, rue ou visite de commerces : nous choisissons l’approche selon le public que vous voulez rencontrer.">
      <section className="band">
        <div className="wrap offers">
          {audiences.map((a) => (
            <article key={a.title} data-in>
              <div><h2>{a.title}</h2><p>{a.text}</p></div>
              <ul>{a.offers.map((o) => <li key={o}>{o}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>
      <section className="band soft">
        <div className="wrap">
          <h2 data-title>Votre rapport, chaque lundi</h2>
          <ul className="trio">{report.map((r) => <li key={r.title} className="card" data-spot data-in><h3>{r.title}</h3><p>{r.text}</p></li>)}</ul>
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <div className="lead">
            <h2 data-title>Le traitement d’une plainte</h2>
            <p data-in>Aucune équipe n’est à l’abri d’un malentendu. La différence se fait dans la réponse, et chaque heure compte.</p>
          </div>
          <ol className="relay">{complaints.map((c) => <li key={c.title} data-in><b>{c.when}</b><h3>{c.title}</h3><p>{c.text}</p></li>)}</ol>
        </div>
      </section>
      <Closing />
    </Page>
  );
}
