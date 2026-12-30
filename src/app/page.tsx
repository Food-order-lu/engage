import Link from 'next/link';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import Places from '@/components/Places';
import Proofs from '@/components/Proofs';
import Quality from '@/components/Quality';
import { Arrow, Closing, Method } from '@/components/Sections';
import Street from '@/components/Street';
import { audiences, steps } from '@/lib/site';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <section className="hero" data-dark data-hero>
          <div className="wrap">
            <h1 data-title="now">Nous portons votre message, porte après porte</h1>
            <p>Porte-à-porte, événements et rue : Engage rencontre le public pour les associations, les entreprises et les institutions, au Luxembourg et dans la Grande Région.</p>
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
            <h2 data-title>Pour qui nous travaillons</h2>
            <div className="rows">
              {audiences.map((a) => <Link key={a.title} href="/services" data-in><span><h3>{a.title}</h3><p>{a.text}</p></span><Arrow /></Link>)}
            </div>
          </div>
        </section>

        <section className="band">
          <div className="wrap refusal">
            <h2 className="display" data-title>Un refus respecté protège votre image autant qu’une signature</h2>
            <p data-in>Nous formons nos équipes autant à recevoir un « non » qu’à expliquer clairement ce qu’implique un « oui ».</p>
            <dl>
              <div data-in><dt>Non</dt><dd>Nous remercions la personne et l’échange s’arrête là. Elle garde une bonne image de vous.</dd></div>
              <div data-in><dt>Oui</dt><dd>Nous expliquons le montant, la durée et la façon d’arrêter. La personne sait exactement ce qu’elle signe.</dd></div>
            </dl>
          </div>
        </section>

        <Quality />
        <Proofs />

        <Method items={steps} />
        <Closing />
      </main>
      <Footer />
    </>
  );
}
