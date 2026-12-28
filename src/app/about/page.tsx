import { Closing, Page, Quality } from '@/components/Sections';
import { greetings } from '@/lib/site';

export const metadata = {
  title: 'À propos | Engage',
  description: 'Une équipe de terrain au Luxembourg, qui parle cinq langues et suit chaque recruteur individuellement.',
};

export default function AboutPage() {
  return (
    <Page current="/about" title="Une équipe de terrain, au Luxembourg" intro="Nous représentons des associations, des entreprises et des institutions auprès du public, avec leurs mots et leurs valeurs.">
      <section className="band">
        <div className="wrap why">
          <h2>Pourquoi le <span className="keep">face-à-face</span> marche encore</h2>
          <div>
            <p>Les boîtes mail débordent, les publicités défilent sans qu’on les voie et les appels inconnus restent sans réponse.</p>
            <p>Une vraie conversation reste rare. Quelqu’un prend le temps d’expliquer, écoute une objection et répond honnêtement. C’est ce qui crée la confiance, et la confiance crée l’engagement.</p>
          </div>
          <dl>
            <div><dt>10</dt><dd>recruteurs sur le terrain</dd></div>
            <div><dt>4</dt><dd>encadrants à leurs côtés</dd></div>
            <div><dt>5</dt><dd>langues parlées dans l’équipe</dd></div>
          </dl>
        </div>
      </section>
      <section className="band langs">
        <div className="wrap">
          <div className="lead">
            <h2>Une même rue peut parler cinq langues</h2>
            <p>Quand on s’adresse à quelqu’un dans sa langue, la méfiance baisse et l’explication devient plus précise. La personne décide en ayant bien compris.</p>
          </div>
          <ul>{greetings.map((g) => <li key={g.code}><b lang={g.code}>{g.hello}</b><span>{g.lang}</span></li>)}</ul>
        </div>
      </section>
      <Quality />
      <Closing />
    </Page>
  );
}
