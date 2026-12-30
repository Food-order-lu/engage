import Link from 'next/link';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import Places from '@/components/Places';
import Proofs from '@/components/Proofs';
import Quality from '@/components/Quality';
import { Arrow, Closing, Track } from '@/components/Sections';
import Street from '@/components/Street';
import { audiences, steps } from '@/lib/site';

export default function Home() {
  return (
    <>
      <Navbar dark />
      <main>
        <section className="hero">
          <div className="wrap">
            <h1>Nous portons votre message, porte après porte</h1>
            <p>Porte-à-porte, événements et rue : Engage rencontre le public pour les associations, les entreprises et les institutions, au Luxembourg et dans la Grande Région.</p>
            <div className="acts">
              <Link href="/contact" className="btn">Parler de votre projet <Arrow /></Link>
              <Link href="/careers" className="link">Rejoindre l’équipe</Link>
            </div>
          </div>
          <Street />
        </section>

        <Places />

        <section className="band soft">
          <div className="wrap split">
            <h2 data-in>Pour qui nous travaillons</h2>
            <div className="rows">
              {audiences.map((a) => <Link key={a.title} href="/services" data-in><span><h3>{a.title}</h3><p>{a.text}</p></span><Arrow /></Link>)}
            </div>
          </div>
        </section>

        <section className="band">
          <div className="wrap split">
            <div data-in>
              <h2>Un refus respecté protège votre image autant qu’une signature</h2>
              <p>Nous formons nos équipes autant à recevoir un « non » qu’à expliquer clairement ce qu’implique un « oui ».</p>
            </div>
            <div className="answers">
              <div className="card" data-in><h3>Si la personne dit non</h3><p>Nous la remercions et l’échange s’arrête là. Elle garde une bonne image de vous.</p></div>
              <div className="card" data-in><h3>Si la personne dit oui</h3><p>Nous expliquons le montant, la durée et la façon d’arrêter. Elle sait exactement ce qu’elle signe.</p></div>
            </div>
          </div>
        </section>

        <Quality />
        <Proofs />

        <section className="band soft">
          <div className="wrap"><h2 data-in>De votre brief aux premières portes</h2><Track items={steps} /></div>
        </section>
        <Closing />
      </main>
      <Footer />
    </>
  );
}
