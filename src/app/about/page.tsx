import { Closing, Page } from '@/components/Sections';

export const metadata = {
  title: 'À propos | Engage',
  description: 'Une équipe de terrain au Luxembourg : dix recruteurs, quatre encadrants et cinq langues.',
};

const roles = [
  { title: 'Direction de projet', text: 'Pilote la campagne et reste votre interlocuteur, du cadrage au rapport du lundi.' },
  { title: 'Terrain et formation', text: 'Forme les recruteurs, les accompagne et les écoute en situation réelle.' },
  { title: 'Coordination', text: 'Planifie les secteurs, organise la logistique et anime les briefings.' },
  { title: 'Qualité et administration', text: 'Vérifie que chaque dossier est complet et veille au respect des règles.' },
];

export default function AboutPage() {
  return (
    <Page current="/about" title="Une équipe de terrain, au Luxembourg" intro="Nous représentons des associations, des entreprises et des institutions auprès du public, avec leurs mots et leurs valeurs.">
      <section className="band">
        <div className="wrap split">
          <h2 data-title>Pourquoi le <span className="keep">face-à-face</span> reste efficace</h2>
          <div className="prose" data-in>
            <p>Les boîtes mail débordent, les publicités défilent sans être vues et les appels inconnus restent sans réponse.</p>
            <p>Une vraie conversation reste rare. Une personne prend le temps d’expliquer, écoute une objection et répond honnêtement. C’est ce qui crée la confiance, et la confiance crée l’engagement.</p>
          </div>
        </div>
      </section>
      <section className="band soft">
        <div className="wrap">
          <div className="lead">
            <h2 data-title>Dix recruteurs, quatre encadrants</h2>
            <p data-in>L’encadrement travaille sur le terrain, à côté des recruteurs. Chaque responsable a un rôle précis dans votre campagne.</p>
          </div>
          <ul className="quad">{roles.map((r) => <li key={r.title} className="card" data-spot data-in><h3>{r.title}</h3><p>{r.text}</p></li>)}</ul>
        </div>
      </section>
      <Closing />
    </Page>
  );
}
