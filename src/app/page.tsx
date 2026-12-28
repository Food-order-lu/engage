import Link from 'next/link';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import { Arrow, Closing, Quality, Track } from '@/components/Sections';
import Places from '@/components/Places';
import Street from '@/components/Street';
import { audiences, steps } from '@/lib/site';

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flow">
        <section className="hero">
          <div className="wrap rise">
            <h1>Nous portons votre message, porte après porte</h1>
            <p>Porte-à-porte, événements et rue : Engage rencontre le public pour les associations, les entreprises et les institutions, au Luxembourg et dans la Grande Région.</p>
            <div className="acts">
              <Link href="/contact" className="btn">Parler de votre projet <Arrow /></Link>
              <Link href="/careers" className="btn ghost">Rejoindre l’équipe</Link>
            </div>
          </div>
          <Street />
          <button className="pause" type="button" data-pause aria-pressed="false" aria-label="Mettre l’animation en pause"><i /></button>
        </section>

        <Places />

        <section className="band">
          <div className="wrap">
            <h2>Pour qui nous travaillons</h2>
            <div className="rows">
              {audiences.map((a) => (
                <Link key={a.title} href="/services"><h3>{a.title}</h3><p>{a.text}</p><Arrow /></Link>
              ))}
            </div>
          </div>
        </section>

        <section className="band refusal">
          <div className="wrap" data-talk="non">
            <div>
              <h2>Un refus respecté protège votre image autant qu’une signature</h2>
              <p>Nous formons nos équipes autant à recevoir un « non » qu’à expliquer clairement ce qu’implique un « oui ». Que répond la personne à la porte ?</p>
              <div className="say">
                <button type="button" data-say="non" aria-pressed="true">« Non merci »</button>
                <button type="button" data-say="oui" aria-pressed="false">« Oui, dites-moi »</button>
              </div>
            </div>
            <div className="talk" aria-live="polite">
              <div className="non">
                <p className="them">Non merci, ça ne m’intéresse pas.</p>
                <p className="us">Je comprends, merci de m’avoir ouvert. Bonne soirée !</p>
                <p className="then">L’échange s’arrête là. Personne n’insiste, et la personne garde une bonne image de vous.</p>
              </div>
              <div className="oui">
                <p className="them">Oui, dites-moi. Ça m’engage à quoi ?</p>
                <p className="us">Je vous explique le montant, la durée et comment arrêter. Ensuite, c’est vous qui décidez.</p>
                <p className="then">La personne sait exactement ce qu’elle signe. C’est ce qui fait un engagement qui dure.</p>
              </div>
            </div>
          </div>
        </section>

        <Quality />

        <section className="band night">
          <div className="wrap"><h2>De votre brief aux premières portes</h2><Track items={steps} /></div>
        </section>
        <Closing />
      </main>
      <Footer />
    </>
  );
}
